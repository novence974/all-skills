# TRTC 深度模式 — 摄像头、设备与屏幕分享细节

> `trtc-deep-log-patterns.md` §5、§6 与 §10.2/§10.3/§10.7/§10.8/§10.13/§10.14/§10.15 的完整日志特征、因果链、鉴别表与处理建议。先在主文档按症状定位，再打开本文件核对细节。屏幕分享整体诊断链路见 `trtc-screen-share-diagnostics.md`。

---

## 5. 设备管理

| 关键字/正则 | 含义 | 分析要点 |
|---|---|---|
| `onDeviceChanged` | 设备变更通知 | 设备插拔事件 |
| `getDevicesList` | 获取设备列表 | 可用设备枚举 |
| `setCurrentDevice` | 设置当前设备 | 切换摄像头/麦克风/扬声器 |
| `startCameraDeviceTest` | 摄像头设备测试 | 测试摄像头是否正常 |
| `startMicDeviceTest` | 麦克风设备测试 | 测试麦克风是否正常 |
| `DirectShow` | DirectShow 采集框架 | Win11 可能有句柄泄露 |
| `MediaFoundation` | MF 采集框架 | 新的采集框架 |
| `KS` | Kernel Streaming | 多次开关可能句柄泄露 |
| `Camera worker thread stuck` | **摄像头工作线程 ANR** | ⚠️ DirectShow Stop/Start 阻塞，详见 §10 模式8 |
| `Stop physical device` | 摄像头停止操作 | 检查与 `Camera stopped` 的时间差 |
| `RunTask took\(ms\):` | 设备操作耗时 | Stop/Start 耗时超过 5000ms 为异常 |
| `hr = 0x80040217` / `Failed to set camera capability` | **DShow 摄像头启动失败（VFW_E_CANNOT_CONNECT）** | ⚠️ pin/media type 协商失败。优先怀疑格式/分辨率不支持或 USB 带宽不足（降分辨率即解）；权限问题应是 `0x80070005`、被占用多为 `0x800705AA`/`0x80070020`。详见 §10「DirectShow 摄像头启动失败」 |

**常见问题模式：** 设备不可用先查 `getDevicesList` 是否有目标设备；`Camera worker thread stuck` + `RunTask took(ms):` 超大值见 §10.8；`0x80040217` 且"同一格式时好时坏"见 §10.15。

---
---

## 6. 屏幕分享

| 关键字/正则 | 含义 | 分析要点 |
|---|---|---|
| `startScreenCapture` | 开始屏幕分享 | 采集源类型和参数 |
| `stopScreenCapture` | 停止屏幕分享 | |
| `pauseScreenCapture` | 暂停屏幕分享 | 窗口最小化时自动暂停 |
| `resumeScreenCapture` | 恢复屏幕分享 | |
| `getScreenCaptureSources` | 获取可分享窗口列表 | |
| `WGC` | Windows Graphics Capture | Win10+ 的采集方式 |
| `GDI` | GDI 采集 | 传统采集方式 |
| `DXGI` | DXGI 采集 | 桌面复制 API |

**已知问题：** Word 启用编辑模式后窗口 ID 变化致自动暂停；WGC 边框残留于虚拟桌面（Windows 系统 bug）；断流恢复后屏幕分享未恢复。Pause 后 Start 黑屏见 §10.13，MAG 失败降级 DXGI 致 `addExcludedShareWindow` 失效见 §10.14；完整诊断链路（模块架构/状态机/黑屏因果链）见 `trtc-screen-share-diagnostics.md`。

---
---

## §10.2 App 层屏幕分享 Start/Stop 时序异常

- **SDK 版本**: 12.6+（Windows/Electron）
- **关键字**: `StartScreenCapture`, `StopScreenCapture`, `OnScreenSharingStarted`, `OnScreenSharingStopped`, `Capture has not started`
- **日志特征**:
  - `StartScreenCapture` 后短时间内（<5s）出现 `StopScreenCapture`
  - WGC 异步初始化可能还未完成就被停止
  - 可能伴随 `Capture has not started` 警告（采集未就绪就尝试操作）
  - `OnScreenSharingStopped [reason:kUserBehavior = 0]` 表示 App 主动停止
- **含义**: App 端没有等待 `onScreenCaptureStarted` 回调确认采集就绪就提前停止屏幕分享，导致推流无画面或有效推流时间极短
- **处理建议**: 检查 Electron/App 层的屏幕分享调用逻辑，Start 后必须等待 `onScreenCaptureStarted` 回调；检查是否有超时定时器导致自动 Stop

---
---

## §10.3 WGC 采集器在低端设备上初始化耗时较长

- **SDK 版本**: 12.6+（Windows）
- **关键字**: `[wgc] start capture success`, `kWgc`, `Capture has not started`
- **日志特征**:
  - `SelectScreenCaptureTarget` 之后到 `[wgc] start capture success` 的间隔远超预期
  - 高端设备（如 12th Gen i7 / RTX 3060）：约 2 秒
  - 低端设备（如 i5-7200U / 940MX）：约 7 秒
  - 初始化期间如果发送帧请求，会收到 `Capture has not started` 警告
- **含义**: WGC 采集器是异步初始化的，低端设备初始化耗时显著更长。App 端超时阈值如果太短，可能在 WGC 准备好之前就放弃
- **处理建议**: App 端超时阈值至少设置 10 秒以兼容低端设备；建议使用 `onScreenCaptureStarted` 回调而非固定超时

---
---

## §10.7 USB 摄像头 JPEG 解码失败导致推流中断 → 被业务踢出

- **平台**: Windows（可能影响所有版本）
- **关键字**: `convert camera image: JPEG to I420 failed`, `No frame sent for`, `kick out room by business`, `CameraMediaType`, `video format:JPG`
- **日志特征**:
  ```
  [capture_pin.cc:90][CameraMediaType] video format:JPG, width:1280, height:720, fps:30   ← 摄像头采集格式为 JPEG
  ...（正常推流一段时间）...
  [E][directshow_capture.cc:619]convert camera image: JPEG to I420 failed.                 ← ⚠️ JPEG 解码突然失败
  [video_encoder_controller.cc:66]SetEncoderStrategy [BigStream]PreferHardware              ← 编码器策略重设
  [video_producing_context.cc:710]request key frame type: 0                                 ← 请求关键帧但无数据
  [W][local_channel_base.cc:136] BigStream No frame sent for 5 seconds                     ← ⚠️ 5秒无帧上行
  [local_channel_manager.cc:859] Will update media state from [Video:Big] [Audio:Has] to [Audio:Has]  ← SDK 降级
  [signal_manager.cc:1567] S2CRequest: {cmd:UnkownCommand: 0x210a}                         ← 服务端踢人指令
  [signal_manager.cc:1860] onReceiveKickOutPush. err:2 msg:kick out room by business        ← 业务踢人
  [trtc_pipeline.cc:2633] OnKickOut [code:2|msg:kick out room by business]                  ← 被踢
  ```
- **含义**: USB 摄像头输出 JPEG 格式数据，SDK 解码 JPEG → I420 失败。失败后采集链路中断，BigStream 连续 5 秒无帧上行。业务后台检测到主播视频流断开后，通过服务端 API 解散房间/踢出用户
- **因果链**: 摄像头 JPEG 解码失败 → 无帧可编码 → 5秒无上行 → SDK 降级媒体状态 → 业务检测到断流 → 业务踢人
- **根因分析**:
  1. **设备不稳定**：USB 摄像头输出了损坏的 JPEG 数据（最可能）
  2. **SDK 解码 bug**：某一帧解码失败后，采集流程可能未正确恢复（需确认新版本是否修复）
  3. **系统内存/资源不足**：导致 JPEG 解码分配内存失败
- **处理建议**:
  1. 告知客户摄像头卡死原因是 JPEG 解码失败，给出关键日志
  2. 建议排查设备稳定性（换 USB 端口/换摄像头/更新驱动）
  3. 建议升级 SDK 版本（老版本可能存在解码失败后恢复逻辑的 bug）
  4. 建议业务侧优化踢人策略（增加容错时间）
- **注意**: 同一日志文件出现两笔会话且都因相同原因被踢出 → 设备持续不稳定

---
---

## §10.8 DirectShow 摄像头 Stop/Start 操作偶发阻塞导致采集线程 ANR

- **触发条件**: Windows + DirectShow 采集框架 + 摄像头 Stop 或 Start 操作
- **日志特征**:
  ```
  [camera_safe_wrapper.cc] Stop physical device                          ← 主线程投递 Stop 任务
  [camera_safe_wrapper.cc] RunTask took(ms): 60000+                      ← Stop 耗时异常（正常 <500ms）
  [camera_safe_wrapper.cc] Camera worker thread stuck                    ← ANR 检测告警
  [thread_manager.cc] Anr exception. thread_name:camera_capture          ← ThreadManager ANR 上报
  [camera_safe_wrapper.cc] Camera stopped                                ← Stop 返回（阻塞结束）
  [camera_safe_wrapper.cc] RunTask took(ms): 305000+                     ← 后续 Start 又阻塞
  [camera_safe_wrapper.cc] Start camera failed, err: 1117                ← 最终 Start 失败
  ```
- **含义**: Windows DirectShow API（`IMediaControl::Stop()` 或 `::Run()`）在某些摄像头驱动/硬件组合下偶发性阻塞，导致 SDK 内部 `kCameraPlatformApi` 工作线程长时间无响应。工作线程被阻塞期间无法执行任何摄像头操作，视频帧输出中断
- **因果链**: IM 信令/业务操作 → 重复 startLocalPreview → SDK Switch camera（同设备 Stop→Start）→ DirectShow Stop 阻塞 60s+ → 工作线程 ANR → 无帧输出 → 后续 Start 排队又阻塞 → Start camera failed (1117) → 仪表盘采集帧率 0 → 远端冻屏
- **根因分析**:
  1. **DirectShow 驱动层阻塞**（根因）：操作系统/驱动层面问题，SDK 无法控制
  2. **同设备 Switch camera 触发 Stop**：业务层重复调用 startLocalPreview 且设备未变，SDK 走 Stop→Start 路径
  3. **ANR 检测无恢复机制**：暂无自动恢复
- **处理建议**:
  1. 确认业务层是否存在重复调用 startLocalPreview 的逻辑（如 IM 信令触发布局切换）
  2. 建议业务层优化：对同一摄像头避免重复 Start，先判断是否已在采集中
  3. 建议升级 SDK 版本，关注 ANR 超时恢复机制的改进
  4. 建议更新摄像头驱动或尝试切换到 MediaFoundation 采集框架
- **与 §10.7 区分**: 本模式根因是 DirectShow API 调用阻塞而非数据解码失败

---
---

## §10.13 屏幕分享 Pause 后 Start 被 `is_started_` 状态残留拦截 → 采集器未启动 → 黑屏 ⭐⭐

- **平台**: Windows（影响所有使用 ScreenSafeWrapper + ScreenCaptureSessionWin 的版本）
- **关键字**: `OnScreenSharingPaused`, `kWindowHidden`, `StartScreenCapture`, `SetCaptureParams`, `Start failed, capture has already started`
- **日志特征**:
  ```
  # ① 上一次屏幕分享被 Pause（窗口隐藏），之后没有 Stop
  [E][screen_safe_wrapper.cc:525] OnScreenSharingPaused: window_id = XXXXX, reason = kWindowHidden = 3
  # （之后无 OnScreenSharingStopped / StopScreenCapture 日志）

  # ② 跨 session（退房+进房）后再次 Start 屏幕分享
  [I][trtc_pipeline_video.cc:687] SetCaptureParams [stream_type:BigStream|source=kScreenShare|source_id=YYYYYY]
  [I][trtc_pipeline_video.cc:604] StartScreenCapture [stream_type:BigStream]
  [I][local_video_channel.cc:132] [BigStream]UpStream - start             ← 上行通道已开
  [I][video_encoder_wrapper.cc:381] Start encoder                          ← 编码器已启动

  # ③ 关键缺失：无以下任何日志！
  # - 无 "Start new screen capture: config = ..."（screen_safe_wrapper.cc）
  # - 无 "Start screen capture with type: config = ..."（screen_capture_session_win.cc）
  # - 无 OnScreenCaptureFirstFrame / OnVideoCaptureFirstFrame [type:BigStream|window_id:...]
  # - 无 "Received first input frame for preprocessor"
  # - 无 content type changed to kScreenCapture

  # ④ 编码器等待输入帧超时，业务层主动停止
  [I][trtc_pipeline_video.cc:664] StopScreenCapture [stream_type:BigStream]    ← 7~11s 后放弃
  ```
- **含义**:
  - `ScreenCaptureSessionWin::Pause()` **不修改** `is_started_` 标志（只有 `StartCapture()` 设 true、`Stop()` 设 false）
  - `ScreenSafeWrapper` 的 `status_` 被设为 `kPaused`，但底层 `is_started_` 仍为 `true`
  - 同一 `TRTCCloud` 实例退房+再进房时，`TRTCScreenCapturer` 和底层 `ScreenCaptureSessionWin` 不会被销毁
  - 再次 `StartScreenCapture` 时：`ScreenSafeWrapper` 检查 `status_ == kPaused`（≠ kStarted）不拦截 → `StartNewScreenCapture` 复用旧 capturer → `ScreenCaptureSessionWin::Start()` 检查 `is_started_ == true` → **打印 WARNING 并 return！采集器未实际启动**
  - 编码器/上行通道正常等待输入帧 → 永远等不到 → **黑屏**
- **鉴别要点**（< 3 分钟）:
  1. 搜索 `OnScreenSharingPaused.*kWindowHidden` → 确认上一次屏幕分享被窗口隐藏事件暂停
  2. 确认 `OnScreenSharingPaused` 之后到下一次 `StartScreenCapture` 之间**没有** `StopScreenCapture` / `OnScreenSharingStopped` / `DoStop`
  3. 确认下一次 `StartScreenCapture` 之后**缺失** `Start new screen capture` 日志
  4. 确认上行通道和编码器正常启动但无帧进入（无 `Received first input frame`、无 `content type changed`）
  5. 可选：如果日志级别够低能看到 `Start failed, capture has already started` 则是铁证
- **与其他屏幕分享黑屏问题区分**:
  | 特征 | 本模式（is_started_ 残留） | WGC 初始化超时 | 窗口最小化无帧 | 显卡不兼容 |
  |---|---|---|---|---|
  | 有 OnScreenSharingPaused 前置 | ✅ 必然 | ❌ 无 | ❌ 无 | ❌ 无 |
  | "Start new screen capture" 日志 | ❌ **缺失** | ✅ 有 | ✅ 有 | ✅ 有 |
  | OnScreenCaptureFirstFrame | ❌ 永远不会出现 | ✅ 最终会出现 | ❌ 不出现 | ❌ 不出现 |
  | 换窗口后是否仍黑屏 | ✅ **是**（is_started_ 未重置） | ❌ 可能好 | ❌ 换可见窗口好 | ⚠️ 取决于窗口 |
  | Stop 后再 Start 是否恢复 | ✅ **是**（Stop 重置 is_started_） | — | — | — |
- **处理建议**:
  1. **对客户（临时规避）**：在每次 `StartScreenCapture` 之前先调用 `StopScreenCapture`，确保底层状态被完全重置
  2. **对 SDK 研发（修复方案）**：StartNewScreenCapture 中复用旧 capturer 前先 Stop；或 Pause 时重置 is_started_
- **详细诊断链路**：见 `trtc-screen-share-diagnostics.md` §6 Bug 1

---
---

## §10.14 MAG 采集器失败 → DXGI 降级 → addExcludedShareWindow 失效 ⭐⭐

- **平台**: Windows（属于平台兼容性问题）
- **关键字**: `Failed to capture frame by MAG`, `Failed to select perfect matched capturer`, `Selected capturer is DXGI`, `Before frist normal frame,.*blank frame`, `magnifier_capturer.cc`
- **典型客户描述**: "屏幕分享时 addExcludedShareWindow 调用后窗口仍出现在分享画面中，某台电脑必现"
- **日志特征**:
  ```
  # ① MAG 采集器并行尝试，持续产出空白帧（核心证据）
  [W][magnifier_capturer.cc:1097] [MAG] Before frist normal frame,10 blank frame(s) captured, and 628ms passed.
  [W][capturer_controller_core.cc:171] Failed to capture frame by MAG

  # ② 系统降级到 DXGI（必然结果）
  [W][capturer_controller_core.cc:467] Failed to select perfect matched capturer.
  [I][capturer_controller_core.cc:480] Selected capturer is DXGI

  # ③ addExcludedShareWindow 调用（此时采集器已是 DXGI，调用无效）
  [I][trtc_cloud.cc:1270] Electron: AddExcludedShareWindow, window_id:XXXXXX
  ```
- **含义**:
  - MAG (Magnification API) 是唯一支持窗口排除的采集方案
  - DXGI (Desktop Duplication API) 是全屏级采集方案，获取整个桌面位图副本，**不支持按窗口裁剪**
  - WGC 和 GDI 也不支持窗口排除
  - 当 MAG 因显卡/驱动兼容性问题无法正常采集（仅产出空白帧）时，SDK 自动降级到 DXGI，此时所有 `addExcludedShareWindow` 调用均无效
- **因果链**: Intel Graphics GPU + 特定系统版本 → MAG 无法产出有效帧 → 降级 DXGI（全桌面复制，无窗口裁切能力）→ addExcludedShareWindow 无效
- **鉴别要点**:
  1. 搜索 `Failed to capture frame by MAG` → 确认 MAG 采集器失败
  2. 搜索 `Failed to select perfect matched capturer` → 确认发生了降级
  3. 检查降级后的采集器类型 → 如果是 DXGI，则窗口排除不可能生效
  4. 确认所有 `AddExcludedShareWindow` 调用之后，采集器未曾切换到 MAG 或 WGC
- **处理建议**:
  1. **首选方案**：更新显卡驱动到最新版本（Intel Graphics 驱动），看 MAG API 是否能恢复正常
  2. **次选方案**：改用窗口级 WGC 采集 + 业务层裁剪，手动判断要排除的区域
  3. **临时规避**：要求用户手动最小化不需要出现在分享中的窗口（最小化窗口系统不渲染其像素）
  4. **不推荐**：不建议客户强制使用 GDI 模式（性能最差，且也不支持窗口排除）

---
---

## §10.15 DirectShow 摄像头启动失败 hr=0x80040217（VFW_E_CANNOT_CONNECT / IDispatch error #23）的正确归因 ⭐⭐

- **平台**: Windows（DirectShow 采集通用问题，非特定版本 bug）
- **关键字**: `Failed to set camera capability`, `run media control failed`, `hr = 0x80040217`, `IDispatch error #23`, `kCameraStartFailed`, `OnCameraError`, `code:1117`, `Video: Start camera failed`, `camera_device_directshow.cc`
- **典型客户描述**: "摄像头打开失败/本地预览黑屏，日志报 IDispatch error #23"
- **日志特征**:
  ```
  [E][camera_device_directshow.cc:316][camera-capture] Failed to set camera capability: result = 0x80040217: IDispatch error #23
  [E][camera_device_directshow.cc:xxx] Start camera failed, run media control failed, hr = 0x80040217: IDispatch error #23
  [I][camera_safe_wrapper.cc:484] Camera start: result = kCameraStartFailed = 3
  [W][trtc_camera_capturer2.cc:262] OnCameraError [type:BigStream|code:1117|message:Video: Start camera failed.]
  [I][trtc_cloud_callback.cc:55] Electron: onWarning, errorCode:1117, errorMessage:Video: Start camera failed.
  ```
- **含义**: `0x80040217` = DirectShow 的 `VFW_E_CANNOT_CONNECT`（"无法在过滤器之间建立连接"），本质是**摄像头输出 pin 与下游 filter 的 media type 协商失败 / 图无法启动**，与"分辨率/帧率/格式"直接相关
- **⭐ 正确归因（避免误判）**：不同根因对应**不同 HRESULT**，不能把 0x80040217 一律当成"设备被占用"或"权限问题"：

  | 根因 | 典型 HRESULT | 是否报 0x80040217 |
  |---|---|---|
  | 请求分辨率/帧率/格式设备不支持 | `0x80040217` | ✅ 最直接、最常见，**换分辨率即解** |
  | USB 带宽/供电不足 | `0x80040217` 居多 | ✅ 本质是格式在当前总线交付不了，**降分辨率同样解** |
  | 被其他进程独占 | 常见 `0x800705AA` / `0x80070020`(SHARING_VIOLATION)，部分 UVC 驱动退化成 `0x80040217` | ⚠️ 有时会 |
  | 系统相机隐私/权限被关 | `0x80070005` E_ACCESSDENIED | ❌ 一般不是这个码 |
  | 驱动崩溃/设备错误/掉线 | `E_FAIL` / `0x8007001F` 等 | ❌ 一般是别的码 |

- **关键鉴别点**：
  1. **"同一格式时好时坏"**（如当天早上同分辨率能采集、晚些时候失败）→ 静态"格式不支持"解释不了，**更可能是运行时被其他进程抢占或 USB 带宽争抢**
  2. 若同时出现 `0x80070005`，才考虑权限/隐私被关
  3. "降分辨率能好"对"格式不支持"和"带宽不足"两类都有效，但当属"时好时坏"时，真正诱因往往是那一刻的占用/带宽，降分辨率只是缓解表现
- **处理建议**:
  1. **首选**：降低采集分辨率/帧率（如 1280x720 → 640x480）
  2. 复现时查任务管理器确认是否有其他会议软件/浏览器/系统相机服务/另一实例占用摄像头
  3. 检查 Windows 相机隐私开关（若配 `0x80070005`）
  4. 更新/重装驱动，USB 直插主板口避开扩展坞
  5. 用系统"相机"App/AMCap 验证是否系统级也失败
- **典型案例**: 内置摄像头（USB 接口），请求 1280x720@15，能力列表含对应格式，当天 00:00 采集正常、19:01 同一格式启动失败 → 判为运行时占用/带宽争抢而非静态格式不支持
