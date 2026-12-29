# TRTC Native 深度日志模式库

TRTC Native SDK（LiteAV，Windows 为主）的模块级深度诊断模式与真实案例因果链，与 `native-log-patterns.md`（基础速查）互补。本文是定位层：先按模块或客户描述命中模式，再打开文末 Detail Files 中对应的细节文件核对完整日志特征、鉴别表与处理建议。

## 1. 房间管理

| 关键字 | 含义与分析要点 |
|---|---|
| `enterRoom` | 进房调用；核对 roomId、userId、sdkAppId、userSig |
| `OnJoinRoom` / `onEnterRoom(result)` | 进房回调；`code:0` 成功，`elapsed_time_ms` 或 result>0 为耗时(ms)，result<0 为错误码 |
| `exitRoom` / `OnExitRoom` | 退房调用/回调；code **0=主动、1=被踢、2=房间解散** |
| `OnKickOut` / `onReceiveKickOutPush` | 被踢回调/推送；**code:2 `kick out room by business` = 客户业务后台用 DismissRoom/RemoveUser 踢人或解散，非 SDK 问题**；err/msg 确认来源 |
| `UnkownCommand: 0x210a` | 服务端下发的踢人/解散指令 |
| `switchRoom` / `switchRole` / `connectOtherRoom` | 切房（核对前后 roomId）/ 切角色 anchor↔audience / 跨房连麦（目标 roomId、userId） |
| `onRemoteUserEnterRoom` / `onRemoteUserLeaveRoom` | 远端进/退房；leave reason 0=主动、1=超时掉线 |
| `HandleIncSyncRequest.*action:Exit.*exit_reason:2` | 远端因房间解散退出 |
| `Connection state changed` | INIT→CONNECTED 等，确认会话边界 |

- 进房耗时 >3000ms：网络或 userSig 校验慢；回调负值查 `data/api/error-code.json`；频繁进退房多为网络抖动断线重连。
- **多会话**：先搜全部 `OnJoinRoom` 与 `OnExitRoom`/`OnKickOut` 定会话数，逐笔算时长（退房−进房），按用户描述（如"大概 30 分钟"）定位出问题那笔；被踢后可能立即重进，两笔间隔极短。

## 2. 音频模块

完整关键字表与案例见 `trtc-deep-audio-patterns.md`。定位要点：

- **先标 3A 引擎**：`Enable Tap dsp: true`=自研 3A（TapDSP），`false`=天籁 3A，必须写进报告，它决定后续 AEC/ANS/AGC 行为。`windows (recorder|player|loopback recorder) hardware 3a: 0/1`（≥13.3；旧格式 `windows hardware 3a enable: true/false`）为硬件前处理开关。
- 无声：`startLocalAudio`（quality Speech/Default/Music）/`stopLocalAudio`/`muteLocalAudio` 时机；`setAudioCaptureVolume(0)` 作用于 3A 之后，**无声但仪表盘显示有音量**；`setAudioPlayoutVolume(0)` 听不到远端。`SetAudioQuality` 同为 Speech/Default/Music，`AudioVolume` 确认有无声音数据，`AGC/AEC/ANS`/`3A` 为回声消除/噪声抑制/自动增益，`Set aec level` 是麦克风路 AEC（非 loopback 路）。
- **系统混音回声（Windows/Linux）**：`StartSystemLoopback`（核对 DeviceId，`AudioSystemLoopbackStarted` 应带设备信息）后必须出现 `use dsp to cancel echo`，缺失则远端音频被回采推流（§10.5）。`enable include loopback` 0=不含、1=含。
- **采样率链**：`capture device:.*with sampleRate` 是 WASAPI 协商格式（sampleRate/channels/bits/block align/avg rate，`avg rate = sampleRate × block align` 须自洽）；`Reset audio track since sample rate or channels has changed: X:Y -> A:B` 应与协商值一致；`recording format changed from [X, Y] to [A, B]` 为 3A 内部重采样（一般 16kHz）；`audio encoder changed...sample rate` 一般 48kHz，为链路终点。
- **watchdog 铁律**：`Audio total data size is under threshold: 0.2 expect is X, real is Y` 中 `0.2` 是阈值常量（偏差 20% 报警），**不是比例**；看 `real/expect`：≈1 偶发小偏差，≈2 数据过载或驱动实际采样率是声明的 2 倍，≈0.5 数据饥饿。`timestamp by data length slow down count`（数据来得太快，把时间戳往回拖；count 数百 + offset 接近 100ms 上限 = 修正器触顶）与 `speed up`（数据太少/太慢）方向相反。
- `audio io abnormal, source type: (recorder|player|loopback recorder)` 后跟 `is abnormal, restart count: N`，三路独立计数；三路同时高频重启 = 链路级问题（驱动/蓝牙/底层），非 SDK 单路 bug。watchdog 链路为数据量检测→滑动窗口评分（Windows 窗口 2、每周期 2s）→通知 IO 异常→WASAPI Stop()+Start()，见 `trtc-audio-diagnostics.md`。
- `AbnormalRecord: type [CaptureDataSilence], duration_ms [N]`：采集全零静音，20s+ 可感知，通常伴随设备/链路重启。
- **Echo Delay 铁律**（`update echo delay`/`Echo Delay (ms)`，扬声器到麦克风重采延迟，桌面通常 100~400ms）：**不影响音质**，过大仅可能漏回声（超出 AEC 搜索窗口），不要与音质下降/失真关联。
- **回声第一搜索项**：`ringbuffer.*overrun|data overrun`（`state 0 -> 1`）= AEC 参考信号溢出，拿不到正确参考帧 = 回声消不掉，常见于播放设备 192kHz 灌入 32kHz 的 TapDSP（`use_32k_process: 1`，§10.10）。`Reset aec` 后需重新收敛、短暂漏回声，频繁 reset = AEC 不稳定（设备切换/采样率变化/BGM 启停触发）。回声问题另查 3A 是否开启，独立声卡场景可能需关 3A。
- 慢放/降八度 + 蓝牙：声明 8kHz 但 watchdog 稳定 `real≈2×expect` → §10.9。Windows 麦克风突然无声且 watchdog `real is 0`、重启报 `0x800706BE`/`0x80040154` = WASAPI RPC 故障（常见诱因 Intel Smart Sound 驱动冲突），见 `trtc-audio-diagnostics.md`。

## 3. 视频模块

完整关键字表与案例见 `trtc-deep-video-beauty-patterns.md`。定位要点：

- `startLocalPreview` 是否在进房前调用（黑屏先查此与编码器）；`setVideoEncoderParam` 分辨率/帧率/码率；`setVideoEncodeParamEx`（callExperimentalAPI 隐藏接口）可设自定义分辨率；`SetVideoEncodeParams [...ResolutionValid:False]` = 分辨率超默认套餐上限 1920x1080 被丢弃回退，2K/4K 需旗舰版 Plus。
- `Input size changed: Size{WxH}`（自定义采集原始帧）与 `Set transform params.*size=WxH`（缩放后编码目标）对比确认缩放。`[CameraMediaType] video format:`（JPG/YUYV/NV12/I420）决定后续链路；`OnCameraStarted` 含设备 ID/名称；`OnVideoCaptureFirstFrame` 确认采集工作。
- `convert camera image: JPEG/YUYV to I420 failed` = 解码/转换失败、无帧可编码（§10.7）。`No frame sent for N seconds` = 摄像头卡死确认标志；`Will update media state` = SDK 自动降级（如去掉 Video）；`RequestKeyFrame` 无数据时也会频繁出现。花屏/卡顿查编码参数与网络丢包。
- 摄像头启动失败 `hr = 0x80040217` / `OnCameraError code:1117`：归因见 §10.15，不要一律当占用/权限。
- `SetEncoderStrategy` PreferHardware/PreferSoftware；`NVENC`/`NvEnc` 硬编状态（低端显卡可崩，`NV_ENC_ERR_INVALID_PARAM`/`Lock bitstream failed`，§10.4）；`D3D11` 创建失败多为驱动。
- **美颜与前处理**：`kExternalBeautyFilter` 耗时 >30ms 掉帧；`custom_beauty_cost_ms` 正常 <25、>40 帧率显著降、>100 几乎必然熔断；`Filters total cost time` 为含美颜的滤镜总耗时。**`Change to low performance mode. time_cost=N` 是不可逆熔断**：本次推流 QoS 持续压帧率 8~12fps、码率 100~250kbps，不自恢复，须重启推流（10s 滑窗 filter chain 均值超约 50ms 触发，§10.12）。
- `Encoder output is unstable` / `Encoder input frame pts is unstable` 多由上游供帧不均匀。`Abnormal uplink cost:Xms capture cost:Yms preprocess cost:Zms` 三段拆解，`capture cost > 100ms` 是反压强证据。`Drop frame because low performance, total:N continue drop:M` 是 Track（容量 1）覆盖式丢帧、**不是采集卡死**，continue≥5 表示消费者完全跟不上，进房前丢帧正常、看进房后增长速率。
- 前处理线程（bizid=303）：`RunTask took(ms): N.*video_preprocessor_v3` >500ms 为严重卡住；`Load rate overload exception (occurs|has been recovered). bizid=liteav_video_preprocess`、`Max/Avg task cost exception` 同 bizid；统计行 `{303:, load%, avg_task, avg_delay, count, reuse, max_task, max_delay}`，load 99~100% + avg_delay >80ms = 队列饱和。`PREPROCESS,input_fps/output_fps/custom_beauty_cost_ms`：in/out 差大 = 主动降帧，两者都 <10 = 前处理跑不过来。
- **采集 fps 判读**：`VideoStatsInfo capture fps`（`camera_safe_wrapper.cc:620`）是驱动回调线程每秒跑完 `OnPixelFrameAvailable` 的次数（含 WriteFrame 同步耗时），**不是摄像头硬件给帧速率**，下游反压时也会跌（伴随 capture cost 飙升即反压）；`StatusInfo:[CAMERA,...output_fps]`（`camera_capture_impl.cc:489`）是更长窗口的平滑统计，会掩盖瞬时阻塞，不要只看它。

## 4. 网络模块

`onNetworkQuality` quality 1=Excellent、2=Good、3=Poor、4=Bad、5=VBad、6=Down；`onConnectionLost`/`onTryToReconnect`/`onConnectionRecovery` 断连与自动重连；`PacketLoss` 上/下行丢包、`RTT`（>200ms 体验差）、`Bandwidth`、`Jitter`、`congestion`、`retransmit`。卡顿看高丢包（>10%）与高 RTT（>300ms）；断流恢复后推流未恢复是已知问题。

`ClientIP:`（服务端识别的客户端 IP）与 `Self IP:`（进房后本地出口 IP）、`EnterRoom successful.*Server:`（分配节点）配合判断 VPN/代理与节点是否匹配用户位置；**丢包高但 RTT 正常**可能是 VPN 分流，先查 ClientIP。

## 5. 设备管理

`onDeviceChanged` 插拔、`getDevicesList` 枚举（设备不可用先查目标在不在列表）、`setCurrentDevice` 切换、`startCameraDeviceTest`/`startMicDeviceTest` 设备测试。采集框架：`DirectShow`（部分 Win11 句柄泄露）、`MediaFoundation`（新框架）、`KS`（多次开关可能句柄泄露）。

`Camera worker thread stuck` + `RunTask took(ms):` 超大值（Stop/Start >5000ms 异常，对比 `Stop physical device` 与 `Camera stopped` 时间差）= DirectShow Stop/Start 阻塞，见 §10.8。`hr = 0x80040217` 启动失败归因见 §10.15。完整表见 `trtc-deep-camera-screen-patterns.md`。

## 6. 屏幕分享

`startScreenCapture`/`stopScreenCapture`/`pauseScreenCapture`（窗口最小化自动暂停）/`resumeScreenCapture`/`getScreenCaptureSources`；采集方式 `WGC`（Win10+）、`GDI`（传统）、`DXGI`（桌面复制）。

已知问题：Word 启用编辑后窗口 ID 变化致自动暂停；WGC 边框残留于虚拟桌面（Windows bug）；断流恢复后屏幕分享未恢复。Pause 后未 Stop 就再 Start 黑屏见 §10.13；MAG 失败降级 DXGI 致 `addExcludedShareWindow` 失效见 §10.14；Start/Stop 时序与 WGC 初始化慢见 §10.2/§10.3。完整诊断链路见 `trtc-screen-share-diagnostics.md`。

## 7. 推拉流状态

`startPublish`/`pushStream` 与 `stopPublish` 为 CDN 推流启停；`onUserAudioAvailable`/`onUserVideoAvailable` 远端音视频可用状态；`onFirstAudioFrame`/`onFirstVideoFrame` 首帧延迟；`muteRemoteAudio`/`muteRemoteVideo` 静音/关远端；`mixTranscoding` CDN 混流配置。

## 8. 错误码与异常

`onError` 查 errCode/errMsg，`ERR_` 为错误码前缀，`onWarning` 查 warningCode/warningMsg，`FATAL`/`fatal` 立即关注，`crash`/`exception` 需堆栈分析（`sdk-crash-analysis.md`）。完整错误码在 `data/api/error-code.json`（timeline 脚本 `errorCode` 过滤器自动引用，人工可直接 grep）。

## 9. SDK 初始化与版本

日志文件名 `LiteAV_X_YYYYMMDD-PID.clog`：`LiteAV_C_*.clog` 为压缩格式，需 zlib raw deflate 解压（大多数）；`LiteAV_R_*.clog` 为明文，**不要解压**，直接复制/重命名为 `.log` 读取。日期与 PID 含义两种前缀相同；**多进程必须按 PID 收集全部进程日志**。

`SDK Version`/`sdkVersion` 确认版本并对照 `trtc-sdk-versions.md` 匹配已知问题；`LiteAV` 为底层标识，`TUIRoom`/`TUILive` 为衍生 TUI 组件，`destroy`/`destroyTRTCShareInstance` 为销毁流程。

## 10. 经验模式（真实案例库）

每条给出定位结论；完整日志特征、因果链、鉴别表、处理建议见文末 Detail Files 对应文件。

| 客户描述 | 模式 | 平台 |
|---|---|---|
| "麦克风没声音"但 `capture first frame` 成功 | §10.1 采集能量极低 | Windows |
| "屏幕分享推流瞬间就停了" | §10.2 Start/Stop 时序异常 | Electron/Windows |
| "低端电脑屏幕分享等很久才出画面" | §10.3 WGC 初始化慢 | Windows |
| "推流报 -1303 / NVENC 编码失败" | §10.4 940MX 硬编不可用 | Windows |
| Linux"对端听到自己声音被回传" + `StartSystemLoopback` | §10.5 系统混音回声泄漏 | Linux UOS |
| "美颜后画面变卡 / 帧率掉" | §10.6 美颜单帧耗时突增（单链路） | 全平台 |
| "推流突然中断 → 被业务踢出" | §10.7 USB 摄像头 JPEG 解码失败 | Windows |
| "采集帧率突然降为 0 / 远端冻屏" | §10.8 DirectShow Stop/Start 阻塞 ANR | Windows |
| "对方听我说话像慢放 / 降八度" + 蓝牙耳机 | §10.9 蓝牙 HFP 采样率不匹配 | Windows |
| "回声消不掉" + USB 声卡 / 高采样率播放 | §10.10 192kHz AEC ringbuffer overrun | Windows |
| "长会几小时后帧率/码率腰斩再也回不去" | §10.11 多链路同步劣化 = 系统资源紧张 | Windows 笔记本高发 |
| "美颜慢 + CEF 卡 + 渲染 freeze（似多链路）" | §10.12 美颜单点反压级联 | Windows |
| "屏幕分享 Pause 后再 Start 黑屏" | §10.13 `is_started_` 状态残留 | Windows |
| "`addExcludedShareWindow` 不生效，某台必现" | §10.14 MAG 失败 → DXGI 降级 | Windows |
| "摄像头打开失败/预览黑屏，IDispatch error #23" | §10.15 DShow 启动失败 0x80040217 归因 | Windows |

### §10.1 麦克风采集无声但链路正常（能量极低）

12.5 Windows。`capture first frame`、`capture device start succeed` 正常，`get capture device boost info failed`（`0x80070490`）与 `Get hardware gain enable failed` 只是硬件增益接口不支持的警告、非根因。仪表盘采集能量极低（如 27，正常几千~几万）、3A 后为 0、本地播放正常 = 弱信号被 3A 降噪滤掉。**先查仪表盘采集能量**，再指导查 Windows 输入设备音量；不要见 Error 就定根因。

### §10.2 屏幕分享 Start/Stop 时序异常

12.6+ Windows/Electron。`StartScreenCapture` 后 <5s 出现 `StopScreenCapture`，WGC 异步初始化未完成即被停，可能伴随 `Capture has not started`；`OnScreenSharingStopped [reason:kUserBehavior = 0]` = App 主动停止。App 须等 `onScreenCaptureStarted` 回调，排查超时定时器自动 Stop。

### §10.3 WGC 低端设备初始化慢

12.6+ Windows。`SelectScreenCaptureTarget` 到 `[wgc] start capture success`：高端（12th Gen i7/RTX 3060）约 2 秒，低端（i5-7200U/940MX）约 7 秒，期间帧请求报 `Capture has not started`。App 超时至少 10 秒，或用 `onScreenCaptureStarted` 回调代替固定超时。

### §10.4 GeForce 940MX NVENC 不可用

Windows。`Create video card encoder failed, adapter: NVIDIA GeForce 940MX` + `OnEncoderError [InitFailed|kHardware->kSoftware]`，硬编尝试 3 次失败自动降级 O264 软编。Maxwell 低端型号 NVENC 受限，SDK 降级正常、非主因；软编增 CPU 负担，可预知设备能力时直接指定软编省初始化开销。

### §10.5 系统混音回声泄漏（Linux UOS）

Linux UOS 12.1 已知 Bug，Windows/iOS/Android/Mac 线上版无此问题。`StartSystemLoopback` 后搜 `use dsp to cancel echo`（audio_loopback_service_impl.cc:428）：有 = 系统混音 AEC 正常；**没有 = 远端音频未消除、随 loopback 推流，对端听回声**。等后续版本修复后升级。

### §10.6 外部美颜耗时突增卡顿（单链路）

全平台。美颜单帧 21~25ms 突增至 50~58ms，预处理吞吐骤降、输出 40fps→17~19fps，采集 60fps 与 encode 6~13ms 均正常，瓶颈只在预处理。落锤前须全部满足：采集 fps 正常、WASAPI `bad wait duration` 几毫秒、无渲染 freeze、encode 正常、美颜耗时与帧率强相关、`Abnormal uplink cost` 中 preprocess 占大头、卡顿间歇。**任一前三条不满足不得断言美颜根因**，改按 §10.11/§10.12。满足时要求美颜单帧 ≤25ms，查预热/GPU 竞争，GPU 美颜+软编建议硬编，可降编码分辨率。

### §10.7 USB 摄像头 JPEG 解码失败 → 被业务踢出

Windows。格式 JPG（如 1280x720）正常推流后 `convert camera image: JPEG to I420 failed` → 请求关键帧无数据 → `No frame sent for 5 seconds` → `Will update media state` 降级 → `UnkownCommand: 0x210a` → `kick out room by business`。根因依次考虑设备输出损坏 JPEG、SDK 解码失败后恢复 bug、内存/资源不足。建议换 USB 口/摄像头/驱动、升级 SDK、业务踢人加容错；同一日志两笔会话同因被踢 = 设备持续不稳定。

### §10.8 DirectShow Stop/Start 阻塞 ANR

Windows + DirectShow。重复 `startLocalPreview`（如 IM 信令触发布局）对同设备走 Stop→Start，`IMediaControl::Stop()/Run()` 在某些驱动组合偶发阻塞：Stop 60s+、`Camera worker thread stuck`、ANR 上报、后续 Start 排队阻塞 305s+、最终 `Start camera failed, err: 1117`、采集帧率 0、远端冻屏。业务避免同摄像头重复 Start（先判是否采集中），升级 SDK 关注 ANR 恢复，更新驱动或切 MediaFoundation。与 §10.7 区别在 API 阻塞而非解码失败。

### §10.9 蓝牙 HFP 采样率不匹配（声明 8kHz 实发 16kHz）

Windows，LC3/超宽带蓝牙耳机高发（如华为 FreeBuds），与 SDK 版本无关。协商面自洽（8000Hz、block align 4、avg rate 32000），数据面驱动按 16kHz 灌入且漏做 16→8 降采样，SDK 按 8kHz 处理使时长拉长 2 倍：慢放+降八度；watchdog 稳定 `expect≈2002, real≈4010`（real/expect≈2.0）、`slow down count` 数百、recorder/player/loopback 三路循环重启（14+/8+/N 次）、loopback 静音 20s+。鉴别：协商三值自洽、比例稳定 ≈2（忽大忽小是链路抖动）、听感慢放低沉、蓝牙 HFP 设备。验证与规避：切内置麦克风应同时消失；`setCurrentDevice` 指定内置麦、Windows 录制格式改 16000Hz 单声道、更新固件、开播前检测 `BluetoothHfp` 提示切换、loopback 显式指定非蓝牙扬声器。录制文件可用 ffmpeg 全长频谱（上限塌缩 ~5kHz 以下）与 `asetrate=88200,aresample=44100` 快放 2x 铁证。细节文件含 watchdog 数学反推例。

### §10.10 播放 192kHz 致 AEC ringbuffer overrun

Windows。播放设备（如 USB 声卡 Headphones）192kHz、麦克风 48kHz、TapDSP 内部 32kHz，参考信号 ringbuffer 承受不了 6 倍数据量而 overrun，AEC 拿不到参考帧、回声消不掉，常伴 `Reset aec`。一搜 `ringbuffer.*overrun` 即中，再确认播放采样率与切换时间线、采集能量正常。临时解：Windows 播放格式改 48000Hz；业务切换设备时 >48kHz 提示用户；SDK 长期方向为参考通道重采样/动态扩容/overrun 主动降采样。细节文件含与系统混音泄漏、Echo Delay 过大、距离过近的区分表。

### §10.11 多子系统同步劣化 = 系统级资源紧张

Windows 笔记本长会高发。摄像头、WASAPI 麦克风、GPU 美颜、CPU 渲染分属不同硬件/线程/回调，**三~四条在同一秒~十几秒内（±10s）同时劣化**（capture fps 25→14、capture cost 388ms、WASAPI `bad wait duration` 涨到 191ms、美颜 10→103ms、render freeze 1053ms），唯一共同解释是进程/系统级资源争用（降频、IO 阻塞、调度抢占、电源策略、热限制）；QoS 降到 100kbps/8fps 是保护性降级、非 bug。鉴别：看 `camera_safe_wrapper.cc:620` 的 capture fps 而非平滑 output_fps；采集线程未触发 overload = 线程不忙只是取不到帧；音频同步异常与渲染被波及是强证据；长会 >2 小时 + 笔记本 + 长时间不恢复怀疑 thermal/电源降频。让客户确认电源/模式、温度与频率曲线、同时段高占用应用、环境光变化（弱光自动延长曝光降帧到 12~15fps）、摄像头自动曝光/动态帧率（必要时固定帧率），用 perfmon/HWiNFO 对齐时间戳。**不要建议换美颜厂商、改编码参数或当 SDK bug 提单。** 与 §10.12 的判别公式见 §10.12。

### §10.12 美颜单点劣化反压级联（伪多链路）

Windows DSHOW+第三方美颜高发，§10.11 的反例。美颜单帧秒级突变 8ms→100~200ms，前处理线程 load 99~100%（bizid 303）、10s 均值超约 50ms 触发不可逆熔断，QoS 钳 fps 8~12/码率 100~250kbps 至本次推流结束；DSHOW 回调在 WriteFrame 被反压使 capture cost 200~400ms、`VideoStatsInfo capture fps` 24→14（**硬件仍 24fps**）；Track 覆盖丢帧快速增长；CEF/渲染被调度抢占 freeze 1000ms+；音频至多轻微抖动。快速判别：

```text
if Change to low performance mode 命中 && kExternalBeautyFilter 三位数耗时:
    → 本模式，整改美颜单帧耗时
elif bad wait duration 持续 >100ms && 美颜异常 && 无熔断或熔断很晚:
    → 真·系统级资源紧张（§10.11），排查电源/温度/抢占
elif 美颜 30~60ms && capture cost 正常 && WASAPI 正常:
    → 单纯美颜耗时高（§10.6），优化美颜参数
```

陷阱：capture fps 跌不等于硬件卡住；多链路异常不等于系统级；须向客户讲清熔断为何不恢复。临时重启推流复位或关美颜验证；美颜厂商查人脸检测/AI 重加载/贴纸特效、线程模型与 GPU 路径、整机占用，要求单帧 ≤25ms；latest-wins Track 与不可逆熔断为有意设计、非 bug。细节文件含三模式鉴别表。

### §10.13 Pause 后 Start 被 `is_started_` 残留拦截黑屏

Windows。`OnScreenSharingPaused ... kWindowHidden` 后无 Stop，底层 `is_started_` 仍 true（Pause 不改它，只有 Start 设 true、Stop 设 false），同一 `TRTCCloud` 实例退房再进房不销毁 capturer，再次 `StartScreenCapture` 时上行与编码器正常启动，但缺 `Start new screen capture` 与首帧日志，采集器被 `Start failed, capture has already started` 拦截 return，7~11s 后业务放弃。鉴别：Pause 前置、其后无 Stop、Start 后缺启动日志、无帧进入、换窗口仍黑、Stop 后再 Start 恢复。临时规避：每次 Start 前先 `StopScreenCapture`；SDK 修复为复用旧 capturer 前先 Stop 或 Pause 时重置标志。详见 `trtc-screen-share-diagnostics.md` §6 Bug 1。

### §10.14 MAG 失败 → DXGI 降级 → 窗口排除失效

Windows。MAG（Magnification API）是唯一支持窗口排除的采集方案，DXGI 全桌面复制、WGC、GDI 均不支持。`[MAG] Before frist normal frame...blank frame` + `Failed to capture frame by MAG` → `Failed to select perfect matched capturer` → `Selected capturer is DXGI`，此后 `AddExcludedShareWindow` 全部无效（Intel Graphics + 特定系统版本高发）。首选更新显卡驱动恢复 MAG；次选窗口级 WGC + 业务裁剪；临时最小化要排除的窗口；不推荐强制 GDI。

### §10.15 DShow 启动失败 0x80040217 正确归因

Windows。`Failed to set camera capability: 0x80040217` / `run media control failed, hr = 0x80040217`（`VFW_E_CANNOT_CONNECT`，IDispatch error #23）本质是 pin 与下游 filter 的 media type 协商失败，常伴 `kCameraStartFailed = 3`、`OnCameraError code:1117`。归因按 HRESULT 分：格式/分辨率/帧率不支持与 USB 带宽/供电不足稳定报此码（降分辨率即解）；被独占常见 `0x800705AA`/`0x80070020`（部分 UVC 驱动退化为此码）；隐私/权限关是 `0x80070005`；驱动崩溃/掉线是 `E_FAIL`/`0x8007001F` 等。**同一格式时好时坏**（如 1280x720@15 当天 00:00 正常、19:01 失败）排除静态不支持，更像运行时占用/带宽争抢，降分辨率只是缓解。处理：降分辨率/帧率、查占用进程、配 `0x80070005` 才查隐私开关、更新驱动、USB 直插主板口、用系统相机/AMCap 验证系统级。

## Detail Files

- `~/workspace/custom-skills/trtc-sdk-log-analysis/references/trtc-deep-audio-patterns.md` — §2 音频完整关键字表与 §10.1/10.5/10.9/10.10 全文（日志特征、因果链、鉴别/区分表、watchdog 数学例）；命中音频症状后用 `muse.read` 打开。音频整体链路另见 `~/workspace/custom-skills/trtc-sdk-log-analysis/references/trtc-audio-diagnostics.md`。
- `~/workspace/custom-skills/trtc-sdk-log-analysis/references/trtc-deep-video-beauty-patterns.md` — §3 视频完整关键字表与 §10.4/10.6/10.11/10.12 全文（含三模式鉴别表与因果图）；命中美颜/帧率/多链路症状后用 `muse.read` 打开。反压判读另见 `~/workspace/custom-skills/trtc-sdk-log-analysis/references/trtc-analysis-playbook.md`。
- `~/workspace/custom-skills/trtc-sdk-log-analysis/references/trtc-deep-camera-screen-patterns.md` — §5 设备、§6 屏幕分享完整表与 §10.2/10.3/10.7/10.8/10.13/10.14/10.15 全文（含 HRESULT 归因表）；命中摄像头/屏幕分享症状后用 `muse.read` 打开。屏幕分享整体链路另见 `~/workspace/custom-skills/trtc-sdk-log-analysis/references/trtc-screen-share-diagnostics.md`。
- 关联文档：`~/workspace/custom-skills/trtc-sdk-log-analysis/references/trtc-analysis-playbook.md` 症状→搜索→根因决策树；`~/workspace/custom-skills/trtc-sdk-log-analysis/references/trtc-known-issues.md` 已知问题速查；`~/workspace/custom-skills/trtc-sdk-log-analysis/references/trtc-audio-diagnostics.md` 音频诊断链路；`~/workspace/custom-skills/trtc-sdk-log-analysis/references/trtc-screen-share-diagnostics.md` 屏幕分享诊断链路。
