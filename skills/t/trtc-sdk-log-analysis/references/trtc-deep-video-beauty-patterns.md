# TRTC 深度模式 — 视频、美颜与系统资源细节

> `trtc-deep-log-patterns.md` §3 与 §10.4/§10.6/§10.11/§10.12 的完整日志特征、因果链、三模式鉴别表与处理建议。先在主文档按症状定位，再打开本文件核对细节。反压判读另见 `trtc-analysis-playbook.md`。

---

## 3. 视频模块

| 关键字/正则 | 含义 | 分析要点 |
|---|---|---|
| `startLocalPreview` | 开启本地预览 | 检查是否在进房前调用 |
| `setVideoEncoderParam` | 设置编码参数 | 分辨率、帧率、码率 |
| `setVideoEncodeParamEx` | 隐藏接口设置编码参数 | 通过 callExperimentalAPI 调用，可设自定义分辨率 |
| `SetVideoEncodeParams \[width=.* height=.* .*ResolutionValid:False\]` | **编码分辨率被判非法** | ⚠️ 设置的分辨率超过默认套餐上限（最高 1920x1080），被丢弃并回退默认分辨率；2K/4K 需开通旗舰版 Plus 套餐包 |
| `Input size changed: Size\{\d+x\d+\}` | 输入帧尺寸（自定义采集原始帧） | 与编码目标分辨率不同时会被缩放变换 |
| `Set transform params.*size=\d+x\d+` | 变换/缩放后的编码目标尺寸 | 与 `Input size changed` 对比可确认是否发生缩放 |
| `[CameraMediaType] video format:` | 摄像头采集格式 | **关键！** JPG/YUYV/NV12/I420，决定了后续处理链路 |
| `OnCameraStarted` | 摄像头启动成功 | 包含设备 ID 和名称 |
| `OnVideoCaptureFirstFrame` | 视频采集首帧 | 确认采集已开始工作 |
| `convert camera image: JPEG to I420 failed` | **JPEG 解码失败** | ⚠️ 摄像头输出的 JPEG 数据解码失败，导致无帧可编码 |
| `convert camera image: YUYV to I420 failed` | **YUYV 转换失败** | ⚠️ 摄像头输出的 YUYV 数据转换失败 |
| `Failed to set camera capability.*0x80040217` / `run media control failed, hr = 0x80040217` (`camera_device_directshow.cc`) | **DirectShow 摄像头启动失败（VFW_E_CANNOT_CONNECT / IDispatch error #23）** | ⚠️ `0x80040217` 本质是 pin/media type 协商失败。**只有"请求分辨率/帧率/格式不支持"和"USB 带宽不足"稳定复现该码，降分辨率即解**；权限被关一般是 `0x80070005`、被占用多为 `0x800705AA`/`0x80070020`。同一格式"时好时坏"→运行时占用/带宽争抢。详见 §10「DirectShow 摄像头启动失败」 |
| `OnCameraError.*code:1117` / `Video: Start camera failed` | **摄像头启动失败回调** | ⚠️ code:1117 = Start camera failed，常伴随 `kCameraStartFailed = 3`；结合前面的 hr 值定位根因（如 0x80040217） |
| `No frame sent for \d+ seconds` | **连续 N 秒无帧上行** | ⚠️ 摄像头卡死的确认标志，通常在设备异常后出现 |
| `Will update media state` | SDK 自动更新媒体状态 | 当无帧持续时，SDK 会自动降级（如去掉 Video） |
| `SetEncoderStrategy` | 编码器策略设置 | PreferHardware/PreferSoftware |
| `RequestKeyFrame` | 请求关键帧 | 在无帧时可能频繁出现，但没有数据可编码 |
| `NVENC` / `NvEnc` | NVIDIA 硬编码 | 硬编码器状态，低端显卡可能崩溃 |
| `D3D11` | Direct3D 11 | 渲染/采集设备创建 |
| `kExternalBeautyFilter` | **外部美颜滤镜耗时** | ⚠️ 耗时 >30ms 时会导致帧率下降和卡顿 |
| `custom_beauty_cost_ms:\d+` | 美颜单帧处理耗时 | 正常 <25ms，异常 >40ms 时帧率会显著下降；>100ms 时几乎必然触发不可逆熔断 |
| `Filters total cost time=\d+ms` | 预处理滤镜总耗时 | 包含美颜在内的所有滤镜总耗时 |
| `Change to low performance mode\. time_cost=\d+` | **前处理熔断进入低性能模式** | ⚠️ **不可逆！** 一旦触发，本次推流过程中 QoS 持续把帧率压到 8~12 fps，码率压到 100~250kbps，不会自动恢复，必须重启推流。10s 滑窗内 filter chain 平均耗时超阈值（约 50ms）即触发 |
| `Encoder output is unstable` | **编码器输出不稳定** | ⚠️ 编码器帧间隔超出预期，通常由上游供帧不均匀导致 |
| `Encoder input frame pts is unstable` | 编码器输入帧时间戳不稳定 | 采集/预处理管线帧间隔波动 |
| `Abnormal uplink cost:\d+ms.*capture cost:\d+ms.*preprocess cost:\d+ms` | **上行链路耗时异常** | ⚠️ 三段耗时拆解：capture（采集线程在 WriteFrame 里被反压的时间）+ preprocess（前处理 filter chain）+ encode（编码）。`capture cost > 100ms` 是反压的强证据 |
| `Drop frame because low performance, total:\d+ continue drop:\d+` | **采集→前处理 Track 覆盖式丢帧** | ⚠️ **不是采集卡死**！是 Track（容量=1）满了把旧帧覆盖。`total` 累计丢弃数；`continue drop:N` 连续被覆盖次数，N≥5 表示消费者完全跟不上。**进房前丢帧是正常行为**（不推流），关注进房后的增长速率 |
| `RunTask took\(ms\): \d+.*video_preprocessor_v3` | **前处理单次任务超时** | ⚠️ 一次 DoProcessFrame 的执行时间。>500ms 说明前处理被严重卡住 |
| `Load rate overload exception (occurs\|has been recovered)\. bizid=liteav_video_preprocess` | 前处理线程过载告警/恢复 | bizid=303 = 视频前处理。`occurs` = 进入过载，`has been recovered` = 恢复正常 |
| `Max task cost exception occurs\. bizid=liteav_video_preprocess, queue=\d+, value=\d+` | 前处理单任务耗时异常 | value 即 max_task_cost_ms，常配合 `RunTask took(ms):` 使用 |
| `Avg task cost exception occurs\. bizid=liteav_video_preprocess` | 前处理平均耗时异常 | 通常表示熔断前的早期预警 |
| `\{303:, \d+%, \d+ms, \d+ms, \d+, \d+, \d+ms, \d+ms\}` | **前处理线程统计行（bizid=303）** | 字段顺序：`{bizids, load_rate, avg_task_cost, avg_task_delay, task_count, reuse_count, max_task_cost, max_task_delay}`。load_rate=99~100% + avg_task_delay >80ms = 队列饱和 |
| `PREPROCESS,input_fps:\d+,output_fps:\d+,custom_beauty_cost_ms:\d+` | 预处理管线帧率+美颜耗时 | input_fps/output_fps 相差大说明 drop_frame_calculator 在主动降帧；两者都 <10 表示前处理跑不过来 |
| `VideoStatsInfo capture fps:\d+` (`camera_safe_wrapper.cc:620`) | **⚠️ SDK 在驱动回调线程里"每秒能跑完 OnPixelFrameAvailable 的次数"** | **不是摄像头硬件给帧速率**！它把 WriteFrame 同步调用耗时也算进去了。下游反压时这个值也会下降，但硬件可能仍在 24fps。详见 `trtc-analysis-playbook.md` 反压章节 |
| `StatusInfo:\[CAMERA,.*output_fps:\d+\]` (`camera_capture_impl.cc:489`) | CameraCapture 模块 StatusCenter 平滑统计 | 统计窗口比 `VideoStatsInfo capture fps` 长，故障时下降幅度通常更小（平滑掩盖了瞬时阻塞），**不要只看这个值** |

**常见问题组合（表外补充）：**
- 黑屏：检查 startLocalPreview 是否调用、视频编码器是否正常；花屏/卡顿：检查编码参数和网络丢包
- **外部美颜导致卡顿（单链路）**：`custom_beauty_cost_ms` >40ms 但 < 80ms → `Encoder output is unstable` → `Drop frame` → 帧率骤降（§10.6）
- **外部美颜引发反压级联（伪多链路异常）**：美颜单帧 >100ms + `Change to low performance mode` 熔断 + `capture cost > 300ms` + `Load rate overload (303)` + WASAPI/渲染同步抖动 → §10.12
- **摄像头卡死链**：JPEG 解码失败 → No frame sent → SDK 降级媒体状态 → 可能触发业务踢人（§10.7）

---

## §10.4 GeForce 940MX NVENC 硬件编码器不可用

- **平台**: Windows
- **关键字**: `Create video card encoder failed`, `NVIDIA GeForce 940MX`, `OnEncoderError`, `kHardware`, `kSoftware`
- **日志特征**:
  ```
  Create video card encoder failed, adapter: NVIDIA GeForce 940MX
  OnEncoderError [Error:InitFailed|originEncoderType:kHardware|targetEncoderType:kSoftware]
  ```
  - 硬件编码器创建尝试 3 次后失败，自动降级到 O264 软编
- **含义**: GeForce 940MX 是 Maxwell 架构低端型号，NVENC 功能受限或不可用。SDK 正确执行了从硬编到软编的降级策略
- **处理建议**: 非主因问题，SDK 降级逻辑正常。但在低端设备上软编会增加 CPU 负担，如果 App 可以预知设备能力，可通过 API 直接指定软编避免初始化开销

---
---

## §10.6 外部美颜插件（kExternalBeautyFilter）耗时突增导致画面卡顿（单链路）

- **平台**: Windows（全平台通用）
- **关键字**: `kExternalBeautyFilter`, `custom_beauty_cost_ms`, `Encoder output is unstable`, `Abnormal uplink cost`, `Drop frame because low performance`, `PREPROCESS,input_fps`
- **日志特征**:
  ```
  [video_preprocessor_v3.cc:195] StatusInfo:[PREPROCESS,input_fps:18,output_fps:18,custom_beauty_cost_ms:52]   ← ⚠️ 美颜 52ms/帧，帧率仅 18fps
  [video_encoder_monitor.cc:56] Encoder output is unstable, output frame interval:84,fps interval: 41          ← 编码器输出间隔翻倍
  [video_encoder_monitor.cc:122] Abnormal uplink cost:200ms, capture cost:132ms, preprocess cost:57ms          ← 上行总耗时 200ms（阈值 83ms）
  [pixel_frame_track_impl.cc:120] Drop frame because low performance, total:42177 continue drop:2             ← 累计丢帧 42177
  [filter_cost_time_stats.cc:87] Filters total cost time=26ms {kExternalBeautyFilter:25, }                     ← 美颜滤镜是主要耗时来源
  ```
- **含义**: 外部美颜插件单帧处理耗时从正常的 21~25ms 突增至 50~58ms（翻倍），导致视频预处理管线吞吐量骤降，输出帧率从 40fps 降至 17~19fps。摄像头采集层帧率（60fps）和编码器本身（encode cost 6~13ms）均正常，瓶颈完全在预处理阶段的外部美颜滤镜
- **因果链**: 外部美颜耗时突增 → 预处理管线堵塞 → 输出帧率降至 17~19fps → 编码器输入不均匀 → `Encoder output is unstable` + `Drop frame` → 观众端画面卡顿
- **鉴别要点**（⚠️ 落锤前**必须**全部满足，否则可能是「多链路同步劣化」模式，见 §10.11/§10.12）:
  1. **摄像头采集帧率（`camera_safe_wrapper.cc:620` 的 `capture fps`）保持正常** → 排除采集端被拖累
  2. **WASAPI 麦克风的 `bad wait duration` 保持在几毫秒级** → 排除系统级资源紧张
  3. **没有 `On render frame freeze: 1000ms+` 之类的渲染卡顿** → 排除渲染线程被拖累
  4. 编码器 encode cost 正常 → 排除编码器问题
  5. `custom_beauty_cost_ms` 与帧率强相关：美颜 50ms+ ↔ 18fps，美颜 23ms ↔ 40fps
  6. `Abnormal uplink cost` 中 preprocess cost 占大头 → 预处理管线是瓶颈
  7. 卡顿具有间歇性 → 可能与 GPU 资源竞争、美颜算法负载波动有关
- **⛔ 落锤陷阱（必读）**: 如果上面 1~3 条**有任何一条不满足**（采集 fps 也降了 / 麦克风 wait 也飙了 / 渲染也卡了），**绝不能下结论"美颜是根因"**，请改用 §10.11/§10.12 模式分析，否则会把"被牵连的结果链路"当成"根因链路"，给客户错误的整改方向（如换美颜厂商）
- **处理建议**（仅当上述鉴别全部满足时）:
  1. 告知客户美颜插件是卡顿根因，要求将单帧耗时控制在 25ms 以内
  2. 排查美颜插件进房后是否有预热开销或 GPU 资源竞争
  3. 如使用 GPU 美颜 + 软编码器（o264），CPU/GPU 资源分配可能不合理，建议启用硬件编码
  4. 可通过 `setVideoEncoderParam` 适当降低编码分辨率减轻预处理压力

---
---

## §10.11 多个独立子系统同步劣化（采集/麦克风/美颜同时变慢）= 系统级资源紧张 ⭐⭐

- **平台**: Windows（笔记本场景高发，与版本无关）
- **关键字**: `camera_safe_wrapper.*VideoStatsInfo capture fps`, `video_encoder_monitor.*capture cost`, `audio_recorder_wasapi.*bad wait duration`, `kExternalBeautyFilter`, `Load rate overload exception`, `Drop frame since too much cache`, `On render frame freeze`
- **典型客户描述**: "直播两三个小时后突然卡了，采集帧率从 24 跌到 14，码率掉一大半，再也回不去"
- **日志特征**（**关键：以下三~四条必须在同一秒~十几秒内同时出现，才命中本模式**）:
  ```
  # ① 摄像头回调完成 fps 腰斩（capture fps 含 WriteFrame 耗时，见 §3；本模式靠多链路同步+采集线程不忙定性）
  [camera_safe_wrapper.cc:620] StatusInfo:[CAMERA, ...] VideoStatsInfo capture fps: 14    ← 故障前 25
  [video_encoder_monitor.cc:122] Abnormal uplink cost:930ms, capture cost:388ms, preprocess cost:529ms
                                                       ↑ SDK 等一帧画面要 388ms（标称 41ms/帧）

  # ② WASAPI 麦克风同步抖动（独立硬件 + 独立线程！）
  [audio_recorder_wasapi.cc:657] bad wait duration: (17-191 ms)    ← 故障前 (1-11 ms)
  [local_audio_frame_track.cc] Drop frame since too much cache, current cache ms:220

  # ③ 美颜 / 前处理同步飙升（GPU/CPU 链路）
  [filter_cost_time_stats.cc:87] Filters total cost time=103ms {kExternalBeautyFilter:103, }   ← 故障前 8~12ms
  [thread_manager.cc:945] Load rate overload exception. bizid=liteav_video_preprocess, value=90
  [thread_manager.cc:945] Max task cost exception. bizid=liteav_video_preprocess, value=1047

  # ④ 渲染线程也被波及（强证据：完全独立的链路也卡了）
  [render] On render frame freeze: 1053ms, render_interval: 1053ms, immediate 1 fps

  # ⑤ SDK QoS 自动降级（结果，不是原因）
  [qos] SetEncodeBitrate: 102400  SetFps:8
  [qos] Audio set encode bitrate is 40960
  ```
- **含义**: 摄像头驱动（USB/MF/DirectShow）、WASAPI 麦克风、GPU 美颜、CPU 渲染**分属不同硬件、不同线程、不同回调路径**，三~四条独立链路在同一秒（±10s 内）一起劣化，**唯一能同时拖慢这些链路的是客户端进程级 / 操作系统级的全局资源争用**（CPU/GPU 降频、IO 阻塞、调度抢占、电源策略切换、热限制）。
- **因果链**:
  ```
  系统级突发资源紧张（CPU/GPU 降频 / IO 阻塞 / 后台进程 / 电源切换 / thermal throttling）
            ↓
   ┌────────────┬────────────┬────────────┬────────────┐
   ↓            ↓            ↓            ↓            ↓
  USB 摄像头     WASAPI 麦克风  GPU 美颜      CPU 渲染      其他独立链路
  拉帧 25→14fps  wait 191ms    10→103ms     freeze 1s
            ↓
       SDK 检测到 preprocess/uplink cost 超阈值
            ↓
       主动降到 100kbps / 8fps / kSlowest 编码（保护性降级，不是 bug）
            ↓
       仪表盘呈现：采集帧率减半、发送帧率减半、码率掉到 ¼
  ```
- **⭐ 鉴别要点**（极其重要，避免把美颜或单链路当根因）:
  1. **看 `camera_safe_wrapper.cc:620` 的 `VideoStatsInfo capture fps`**——这是驱动回调线程每秒跑完 `OnPixelFrameAvailable` 的次数（含 WriteFrame 同步耗时，见 §3），**不是硬件给帧速率，也不是 `camera_capture_impl.cc` 的平滑 `output_fps`**。它跌一半只说明回调完成变慢；是驱动给得少还是下游反压，要结合下面第 2~4 条（采集线程是否忙、音频/渲染是否同步异常）判断
  2. **看采集线程 `liteav_video_capture` 是否触发 `Load rate overload`**——如果**没**触发，说明采集线程**不忙**，只是**取不到帧**（驱动/硬件给得慢），这是"系统资源紧张拖慢驱动回调"的强证据
  3. **看音频是否同步异常**：`bad wait duration` 从几毫秒涨到上百毫秒、`local_audio_frame_track Drop frame` ——音频和视频是完全不同的硬件、不同的内核驱动栈，**不可能因为美颜慢就一起慢**，只能是系统级原因
  4. **看渲染线程是否被波及**：`On render frame freeze: 1000ms+` 出现在和上面同一秒
  5. **看美颜耗时变化的"形状"与熔断**：突变本身不定性——突变 + 命中 `Change to low performance mode` 熔断是 §10.12（美颜为根因）；渐变爬升 + 无熔断或熔断很晚 + 音频持续显著异常，才支持本模式（美颜被牵连）
  6. 时间窗：长会（>2 小时）+ 笔记本设备 + 故障一旦发生**长时间不恢复** → 高度怀疑 thermal throttling / 电源策略降频
- **⚠️ 关键鉴别点（与 §10.12 反压级联的判别公式）**：
  - 美颜耗时是**突变**（10ms 一秒内跳到 100ms+）+ 命中 `Change to low performance mode` 熔断 → 90% 是反压级联，根因仍在美颜
  - 美颜耗时是**渐变**（30 分钟从 10ms 慢慢爬到 50ms）+ 故障与笔记本拔电/温度升高时间吻合 + 没有熔断日志 → 真·系统级资源紧张
- **处理建议**（给客户）:
  1. **业务侧请客户在故障复现时同时确认**：
     - 笔记本是否插着电源？是否切换过电源模式（高性能 ↔ 平衡 ↔ 节能）？
     - 设备温度（CPU/GPU 是否触发 thermal throttling）？任务管理器中的 CPU/GPU 频率曲线
     - 同时段是否启动了其他高占用应用（系统更新 / 杀毒扫描 / 云盘同步 / 浏览器视频 / 录屏）
     - **环境光是否变化**（弱光会让 USB 摄像头自动延长曝光 → 自动降帧到 12~15fps，与"capture fps 25→14"高度吻合）
     - 摄像头驱动是否开启「自动曝光/动态帧率」，必要时设为「固定帧率」
  2. **数据补充**：让客户用 perfmon / HWiNFO 记录 CPU/GPU 温度、频率、占用，重现时对齐时间戳
  3. **SDK 行为说明**：当前 QoS 降到 100kbps/8fps 是**正常的保护性降级**，不是 bug
  4. **不要做的事**：不要建议客户换美颜厂商；不要建议客户改 SDK 编码参数（无法解决采集源头问题）；不要把案例当成 SDK bug 提单
- **与 §10.6（单链路美颜）区分**:
  | 特征 | 本模式（系统级资源紧张） | 单链路美颜性能问题 |
  |---|---|---|
  | `camera_safe_wrapper` capture fps（回调完成率） | ✅ 同步下降（25→14） | ❌ 正常 |
  | `audio_recorder_wasapi` bad wait duration | ✅ 同步抖动（>100ms） | ❌ 正常 |
  | `On render frame freeze` | ✅ 经常出现 | ❌ 极少出现 |
  | 美颜耗时变化形状 | 与多链路同步劣化，无熔断或熔断很晚 | 单链路突增，其他链路正常 |
  | 故障是否长时间不恢复 | ✅ 一旦发生持续偏低 | 取决于负载，可能恢复 |
  | 设备类型 | 笔记本（长会） / 共用 GPU 设备 | 台式机也可能 |
  | 整改方向 | 排查系统资源（电源/温度/抢占） | 优化美颜插件性能 |
- **关联仪表盘特征**:
  - "采集帧率"曲线（来自 `pixel_frame_track` 入口） = `camera_safe_wrapper` 的 `capture fps`，故障时跌一半
  - "发送帧率"被 QoS 限制到 4~8fps，"qos 下发码率"降到 100kbps
  - 故障后整段时间帧率/码率持续偏低、剧烈波动、不恢复 = 系统资源持续紧张的特征

---
---

## §10.12 美颜单点劣化引发的反压级联（伪多链路异常） ⭐⭐⭐

> **重要补充：§10.11"多链路 = 系统级"模式的反例**。美颜单点劣化通过 CPU 反压 + 调度抢占，能让"看起来像多链路同步异常"的现象出现。

- **平台**: Windows（DSHOW 采集 + 第三方美颜场景高发，与版本无关）
- **关键字**: `kExternalBeautyFilter:\d{3}`（三位数）, `Change to low performance mode`, `Load rate overload.*liteav_video_preprocess`, `RunTask took\(ms\): \d{3,}`, `Abnormal uplink cost.*capture cost:\d{3}`, `Drop frame because low performance.*continue drop`
- **典型客户描述**: "用了 7~30 分钟一切正常，突然画面卡了，仪表盘上采集帧率从 24 跌到 20 以下，前处理帧率掉到 4~10，CEF 界面也卡，但音频没事或只轻微抖动"
- **日志特征**（**判别公式：①+② 必须命中，③④⑤ 同时出现的概率极高**）:
  ```
  # ① 美颜耗时"断崖式突变"（关键特征，区别于真·系统级紧张）
  [filter_cost_time_stats.cc:87] Filters total cost time=9ms  {kExternalBeautyFilter:8, }   ← 故障前稳定 8ms 持续数分钟
  [filter_cost_time_stats.cc:87] Filters total cost time=14ms {kExternalBeautyFilter:12, }  ← 故障前 10s 开始爬升
  [filter_cost_time_stats.cc:87] Filters total cost time=117ms{kExternalBeautyFilter:103,}  ← ⚠️ 一秒内跳到 10x

  # ② 前处理熔断不可逆（强证据，一旦命中本次推流必走降级）
  [E] [video_filter_chain_v3.cc:365] Change to low performance mode. time_cost=117
  # 之后 QoS 持续把 fps 钳在 8~12，码率压到 100~250kbps，本次推流不再恢复

  # ③ 前处理线程被打满（与 ① 同步出现）
  [thread_manager.cc:945] Load rate overload exception. bizid=liteav_video_preprocess, value=90
  [thread_manager.cc:945] Max task cost exception. bizid=liteav_video_preprocess, value=1047
  {303:, 100%, 200ms, 181ms, 10, 1, 1047ms, 442ms}                     ← bizid=303 load_rate=100%

  # ④ 反压传播到采集线程（capture cost 飙升 = DSHOW 回调线程在 WriteFrame 里被阻塞）
  [video_encoder_monitor.cc:122] Abnormal uplink cost:254ms, capture cost:31ms,  preprocess cost:208ms  ← 刚开始
  [video_encoder_monitor.cc:122] Abnormal uplink cost:930ms, capture cost:388ms, preprocess cost:529ms  ← capture cost 飙到 388ms
  [camera_safe_wrapper.cc:620] VideoStatsInfo capture fps:14                                          ← 故障前 24
  [pixel_frame_track_impl.cc:120] Drop frame because low performance, total:11 continue drop:1        ← Track 覆盖丢帧（容量=1）
  [pixel_frame_track_impl.cc:120] Drop frame because low performance, total:4932 continue drop:1      ← 累计快速增长

  # ⑤ CEF / 渲染线程被波及（CPU 时间片被前处理线程吃满，OS 调度抢占）
  [video_renderer_controller.cc:723] Render slowly, external_present: max:197.7ms, avr:0.66ms
  [render] On render frame freeze: 1053ms, immediate 1 fps
  [task_annotator.cc:139] posted_from: video_preprocessor_v3.cc:158 RunTask took(ms): 1047

  # ⑥ 音频可能轻度抖动也可能正常（这是与"真·系统级紧张"的关键区别！）
  [audio_recorder_wasapi.cc:657] bad wait duration: (17-191 ms)   ← 可能偶发，但不会持续
  # 在大多数美颜反压案例中，音频 bad wait duration 仍然只是几毫秒级
  ```
- **含义**:
  - 第三方美颜插件单帧耗时突变（如从 8ms 跳到 100~200ms），导致：
  - **直接后果**：`liteav_video_preprocess` 线程被打满（load_rate 100%），filter chain 10s 滑窗均值越过阈值（约 50ms）→ 触发 `Change to low performance mode` **不可逆熔断**
  - **反压后果 A（采集 fps 假象）**：DSHOW 回调线程在 `OnPixelFrameAvailable` 里同步调用 `WriteFrame`，因下游 PostTask 入队抢锁、引用计数操作变慢被阻塞数百毫秒，导致 `VideoStatsInfo capture fps` 从 24 跌到 14。**但摄像头硬件本身仍在以 24fps 出帧**
  - **反压后果 B（CEF/渲染卡顿）**：前处理线程吃满 CPU 核，OS 调度器让 CEF 主线程、SDK 渲染线程拿不到时间片，表现为 `external_present` 卡 200ms、`On render frame freeze: 1000ms+`
  - **反压后果 C（音频可能轻微）**：WASAPI 麦克风可能也被抢占而出现 `bad wait duration: 17-191ms`，但通常远比"真·系统级紧张"轻微
- **因果链**（精确版）:
  ```
  第三方美颜单帧耗时突变（8ms → 100~200ms）
        │
        ├──▶ liteav_video_preprocess load_rate 99~100%
        │       │
        │       ├──▶ filter chain 10s 均值 >50ms
        │       │       └──▶ ⚠️ Change to low performance mode【不可逆熔断】
        │       │               └──▶ QoS 持续压制 fps 8~12, 码率 100~250kbps（本次推流不恢复）
        │       └──▶ PixelFrameTrack 持续被覆盖
        │               └──▶ Drop frame because low performance（累计快速增长）
        ├──▶ DSHOW 回调线程在 WriteFrame 中被反压
        │       └──▶ capture cost 飙到 200~400ms
        │               └──▶ VideoStatsInfo capture fps 24→14（统计值，硬件仍是 24fps）
        └──▶ 前处理线程独占 CPU 核 → OS 调度抢占其他线程
                        ├──▶ CEF 主线程卡顿
                        ├──▶ 渲染线程 freeze 1000ms+
                        └──▶ WASAPI 偶发 bad wait（轻微）
  ```
- **⭐ 三模式鉴别表**（本模式 vs §10.11 真·系统级 vs §10.6 单纯美颜耗时高）:

  | 特征 | 本模式（美颜反压级联） | 真·系统级资源紧张（§10.11） | 单纯美颜耗时（§10.6） |
  |---|---|---|---|
  | 美颜耗时变化形状 | ⭐ **突变**（8ms→100ms+，秒级） | 与其他链路同步爬升 | 渐变或进房即偏高 |
  | 美颜单帧耗时绝对值 | >80ms（常达 100~200ms） | 60~100ms | 30~60ms |
  | `Change to low performance mode` | ✅ **必然命中**（强证据） | 可能命中 | ❌ 通常不命中 |
  | `VideoStatsInfo capture fps` | ✅ 下降（反压所致） | ✅ 下降（硬件慢） | ❌ 正常 |
  | `Abnormal capture cost` | ✅ 200~400ms（反压拖累） | 可能 100~200ms | < 50ms |
  | `Load rate overload (303)` | ✅ 必然命中, 99~100% | 可能命中 | < 80% |
  | `bad wait duration` 音频 | 轻微（10~50ms 偶发） | ⭐ 显著且持续（100~300ms） | ❌ 正常 |
  | `On render frame freeze` | ✅ 经常（数百 ms） | ✅ 经常 | ❌ 极少 |
  | 故障与笔记本电源/温度变化 | ❌ 无关 | ⭐ 强相关 | ❌ 无关 |
  | 故障持续时间 | 直到关闭推流（熔断不可逆） | 取决于系统状态，可能恢复 | 持续整段 |
  | 整改方向 | **优化美颜插件单帧耗时** | 排查系统资源/电源/温度 | 优化美颜参数/分辨率 |

- **快速判别公式（< 1 分钟）**：
  ```
  if Change to low performance mode 命中  &&  kExternalBeautyFilter:\d{3} (三位数耗时):
      → 本模式（美颜反压级联）  整改：让客户优化美颜单帧耗时
  elif bad wait duration 持续 >100ms  &&  美颜耗时也异常  &&  无熔断或熔断很晚:
      → 真·系统级资源紧张  整改：排查电源/温度/抢占
  elif 美颜耗时 30~60ms  &&  capture cost 正常  &&  WASAPI 正常:
      → 单纯美颜耗时高  整改：优化美颜参数
  ```
- **⛔ 落锤陷阱**:
  1. **不要看到 `VideoStatsInfo capture fps:14` 就说"摄像头硬件卡住了"**——这个统计点包含了下游反压。本模式中硬件可能仍是 24fps
  2. **不要看到"采集 + 音频 + 渲染都异常"就直接落锤"系统级资源紧张"**——必须用三模式鉴别表精确区分
  3. **不要建议客户重启推流就能恢复但不告诉他为什么**——明确告知 `Change to low performance mode` 熔断机制，让他理解"为什么卡过之后再也没恢复"
- **处理建议**（给客户）:
  1. **直接结论**：第三方美颜插件单帧耗时从正常的 8ms 突增到 100~200ms 是根因。SDK 检测到前处理 10 秒均值超阈值后触发了不可逆的低性能熔断保护，所以本次推流期间帧率/码率不会回到正常水平
  2. **临时缓解**：让客户重新进房（重启推流）以复位熔断状态，或在故障复现时立即关闭美颜插件验证
  3. **根因排查**（让美颜厂商查）:
     - 故障时间点美颜内部是否触发了人脸检测/AI 模型重加载、贴纸切换、特效启动
     - 美颜插件内部线程模型：是否独立线程？是否塞进 SDK 的前处理线程跑？是否走 GPU？
     - 故障时整机 CPU/GPU 占用曲线
  4. **SDK 侧无需修改**：当前 latest-wins 覆盖式 Track + 不可逆熔断都是有意设计（防止反压到摄像头硬件假死、防止抖动反复降级），不是 bug
  5. **客户长期方案**:
     - 让美颜厂商把单帧耗时控制在 25ms 以内
     - 若必须用重美颜，建议启用硬件编码、降低编码分辨率减轻总 CPU 压力
     - 应用层监听 `onWarning` 中的视频渲染相关警告事件，自动提示用户
- **关联仪表盘特征**:
  - 后台仪表盘"采集帧率"曲线 = `pixel_frame_track` 入口的有效帧率 = `VideoStatsInfo capture fps`
  - 一旦熔断，后续整段曲线钉在 8~12 fps，不会自行回升（与"真·系统级紧张"故障消失后能恢复不同）
