# TRTC 深度模式 — 音频细节

> `trtc-deep-log-patterns.md` §2 与 §10.1/§10.5/§10.9/§10.10 的完整日志特征、因果链、鉴别表与处理建议。先在主文档按症状定位，再打开本文件核对细节。音频模块整体诊断链路见 `trtc-audio-diagnostics.md`。

---

## 2. 音频模块

| 关键字/正则 | 含义 | 分析要点 |
|---|---|---|
| `startLocalAudio` | 开启本地音频采集 | 检查 quality 参数(Speech/Default/Music) |
| `stopLocalAudio` | 关闭本地音频采集 | 确认调用时机 |
| `muteLocalAudio` | 静音本地音频 | true=静音，false=取消静音 |
| `setAudioCaptureVolume` | 设置采集音量 | **0 会导致无声但仪表盘显示有音量**（已知问题） |
| `setAudioPlayoutVolume` | 设置播放音量 | 0 导致听不到远端声音 |
| `AGC/AEC/ANS` / `3A` | 音频 3A 处理 | 回声消除、噪声抑制、自动增益 |
| `AudioVolume` | 音量回调 | 用于确认是否有声音数据 |
| `StartSystemLoopback` | 开始采集系统音频（扬声器） | 检查 DeviceId 是否正确获取 |
| `AudioSystemLoopbackStarted` | 系统音频采集启动成功 | 检查是否带设备信息 |
| `use dsp to cancel echo` | 系统混音 AEC 回声消除已启用 | **★ 关键！仅 Windows/Linux 平台有此日志。** StartSystemLoopback 后必须出现，否则远端音频会被回采 |
| `SetAudioQuality` | 设置音频质量 | Speech/Default/Music |
| `Set aec level` | 麦克风 AEC 回声消除等级 | 这是麦克风采集路的 AEC，不是 SystemLoopback 那路的 |
| `enable include loopback` | 是否包含 loopback 数据 | 0=不包含，1=包含 |
| `capture device:.*with sampleRate` | **WASAPI 协商的采集设备格式** | ⭐ 关键诊断行！包含 `sampleRate / channels / bits / block align / average data transfer rate`，三者数学自洽（`avg rate = sampleRate × block align`）。若 watchdog 的 real/expect 比例 ≠ 1，需要怀疑此处声明的采样率与驱动实际产出不符 |
| `Reset audio track since sample rate or channels has changed: X:Y -> A:B` | SDK 采集轨道按驱动声明重置 | 记录 SDK 从哪个采样率切到哪个采样率。此值应与上面 WASAPI 协商值一致 |
| `recording format changed from [X, Y] to [A, B]` | 3A 内部重采样到目标采样率 | Audio 3A 内部处理采样率（一般 16kHz），用于判断重采样链路起点 |
| `audio encoder changed. format:.*sample rate:\d+` | 音频编码器采样率 | 一般 48kHz，是重采样链路的终点 |
| `Audio total data size is under threshold: 0.2 expect is X, real is Y` | **audio_io_watchdog 数据异常告警** | ⚠️ 典型误读点！`0.2` 是**阈值常量**（偏差 20% 即报警），**不是**实际/预期比例。真实比例看 **`real / expect`**：<br>• real ≈ expect → 偏差小，属偶发<br>• real ≈ 2× expect → **数据过载**（或驱动实际采样率是声明的 2 倍）<br>• real ≈ 0.5× expect → **数据饥饿**（驱动断供） |
| `timestamp by data length slow down count: N, max timestamp offset: M` | **时间戳按数据长度减速修正** | ⚠️ 只有当数据**来得比预期多/快**时才会触发（把时间戳往回拖）。count 很大（数百）+ offset 接近上限（100ms）说明修正器已触顶，会被 watchdog 判异常 |
| `timestamp by data length speed up count` | 时间戳按数据长度加速修正 | 反向情况，数据**比预期少/慢**时触发（把时间戳向前推） |
| `audio io abnormal, source type: (recorder\|player\|loopback recorder)` | 音频 IO 被 watchdog 判定异常 | 紧接着会出现 `is abnormal, restart count: N` 触发链路重启 |
| `(recorder\|player\|loopback recorder) .* is abnormal, restart count: N` | 采集/播放/回采链路被异常重启 | 每一路独立计数。三路同时高频重启 → 链路级问题（驱动/蓝牙/底层），而非 SDK 单路 bug |
| `AbnormalRecord: type [CaptureDataSilence], duration_ms [N]` | 采集持续静音达 N 毫秒 | Loopback 或麦克风采集到的数据全是 0，通常伴随设备/链路重启。常见 20s+ 即影响可感知 |
| `update echo delay:.*ms` / `Echo Delay (ms)` | **回声延迟（Echo Delay）** | 来源：`tealab_internal_dsp_filter.cc:296`，标签 `[audio_log][audio-dsp]`。表示扬声器播放到麦克风重新采集的延迟。**⚠️ 不影响音质！** 延迟大时可能导致**漏回声**（AEC 搜索窗口有限，超出范围的回声无法消除）。桌面设备通常 100~400ms，无需特别关注除非客户反馈有回声 |
| `ringbuffer.*overrun\|data overrun` | **AEC 参考信号缓冲区溢出** | ⚠️⚠️⚠️ **回声问题第一搜索项！** `state 0 -> 1` 表示从正常变为溢出状态。常见原因：播放设备采样率极高（192kHz），数据灌入速度远超 TapDSP 内部处理速率（32kHz），ringbuffer 来不及消费。**overrun = AEC 拿不到正确参考帧 = 回声消不掉** |
| `Reset aec` | **AEC 模块重置** | AEC 被 reset 后需要重新收敛，短暂时间内回声可能泄漏。频繁 reset = AEC 无法稳定工作。常见触发：设备切换、采样率变化、BGM 开始/停止 |
| `use_32k_process` | TapDSP 内部处理采样率 | `use_32k_process: 1` 表示 3A 内部以 32kHz 处理。当播放设备 192kHz 时，数据量是内部处理频率的 6 倍，易导致 ringbuffer overrun |
| `Enable Tap dsp: (true\|false)` | **3A 引擎类型标识** | ⭐ **必须标注到分析报告！** `true` = 使用**自研 3A**（TapDSP），`false` = 使用**天籁 3A**。此标识决定了后续所有 AEC/ANS/AGC 行为的底层引擎，分析音频质量问题时需首先确认此项 |
| `windows (recorder\|player\|loopback recorder) hardware 3a: [01]` | **硬件前处理开关** | ≥ 13.3 版本。`1`=开启硬件前处理（3A），`0`=关闭。旧版格式为 `windows hardware 3a enable: true/false` |

**常见问题模式（表外补充）：**
- 回声问题：检查 3A 是否开启，独立声卡场景可能需要关闭 3A
- **采集端音频被"慢放/降八度"（蓝牙耳机高发）**：`capture device ... sampleRate=8000` 但 watchdog 连续报 `real ≈ 2× expect`（如 `expect=2002, real=4010`）+ `timestamp by data length slow down count` 数百以上 → **驱动声明 8kHz 但实际按 16kHz 产数据**，SDK 按 8kHz 重采样后时长被拉长 2 倍 → §10.9
- **Windows 麦克风突然无声（WASAPI RPC 故障）**：watchdog 连续报 `real is 0` + 重启失败（HRESULT `0x800706BE` / `0x80040154`）→ Windows Audio Service 通信中断，WASAPI COM 操作全部失败。常见诱因：Intel Smart Sound Technology 驱动冲突 → 详见 `trtc-audio-diagnostics.md`
- **watchdog 重启流程**：数据量检测 → 滑动窗口评分累加 → 通知 IO 异常 → WASAPI 录音器执行 Stop()+Start() 重启。Windows 滑动窗口=2，连续 2 个检测周期（每周期 2s）数据异常即触发重启 → 详见 `trtc-audio-diagnostics.md`

---

## §10.1 麦克风采集无声但采集链路正常（采集能量极低）⭐

- **SDK 版本**: 12.5（Windows）
- **关键字**: `capture first frame`, `get capture device boost info failed`, `0x80070490`, `audio_system_api_wasapi`
- **日志特征**:
  - `capture first frame` 成功 → 采集链路正常
  - `capture device start succeed` → 设备启动成功
  - 出现 `get capture device boost info failed` (HRESULT:0x80070490) → **这是警告，不是根本原因！**
  - 出现 `Get hardware gain enable failed` → 硬件增益控制不支持
- **仪表盘特征**:
  - **音频采集能量极低**（如 27，正常应几千~几万）
  - 3A 处理后能量为 0
  - 本地播放能量正常
- **含义**: 麦克风采集链路正常，但采集到的音频能量极低；3A 降噪将弱信号当成噪声过滤掉。`0x80070490` 只是硬件增益控制接口不支持，不影响基本采集
- **处理建议**:
  - **第一步：查仪表盘确认采集能量**（最关键！）
  - 采集能量极低 → 指导用户检查系统录音设备设置（Windows 声音设置 → 输入设备音量）
  - 不要看到 `Error` 就认为是根本原因

---
---

## §10.5 startSystemAudioLoopback 后远端音频回声泄漏（Linux UOS）

- **SDK 版本**: Linux UOS 12.1（已知 Bug）。Windows/iOS/Android/Mac 线上版本无此问题
- **关键字**: `StartSystemLoopback`, `use dsp to cancel echo`
- **排查步骤**:
  1. 搜索 `StartSystemLoopback` 确认是否调用了系统音频采集
  2. **★ 在 `StartSystemLoopback` 之后搜索 `use dsp to cancel echo`（audio_loopback_service_impl.cc:428）**
     - 有此日志 → 系统混音 AEC 正常工作，远端音频会被消除
     - **没有此日志 → 回声泄漏！** 远端音频未被消除，直接随 loopback 采集推流出去
- **日志特征**:
  ```
  # 正常（不漏回声）：
  [trtc-api]StartSystemLoopback [DeviceId:]
  [audio-loopback]AudioSystemLoopbackStarted|start system loopback device success{...}
  [audio-loopback]use dsp to cancel echo                    ← ★ 这条是关键

  # 异常（漏回声）：
  [trtc-api]StartSystemLoopback [DeviceId:]
  [audio-loopback]AudioSystemLoopbackStarted|start system loopback device success
  # 没有 "use dsp to cancel echo"
  ```
- **含义**: Linux UOS 12.1 的 `startSystemAudioLoopback` 未启动系统混音的 AEC 回声消除，导致扬声器中播放的远端音频被 loopback 采集后直接推流出去，对端听到回声
- **处理建议**: 等待 Linux UOS SDK 后续版本修复后升级

---
---

## §10.9 蓝牙 HFP 麦克风采样率不匹配（声明 8kHz 实发 16kHz）导致音频慢放 + 全链路重启 ⭐

- **SDK 版本**: Windows（根因与 SDK 版本无关，任何基于 WASAPI 的应用都会遇到）
- **设备**: LC3/超宽带蓝牙耳机高发（如华为 FreeBuds 系列）
- **关键字**: `capture device: 耳机.*sampleRate: 8000.*block align: 4.*average data transfer rate: 32000`, `Audio total data size is under threshold: 0.2 expect is 2002, real is 4010`, `timestamp by data length slow down count`, `audio io abnormal`, `is abnormal, restart count`, `AbnormalRecord: type [CaptureDataSilence]`, `BluetoothHfp`
- **日志特征**:
  ```
  # 进房时 WASAPI 协商出的采集格式（数学自洽：32000 B/s ÷ 4 B/采样 = 8000 采样/s）
  [audio-capture] capture device: 耳机 (XXX蓝牙耳机) with
                     sampleRate: 8000
                     channels: 1, bits: 32
                     block align: 4
                     average data transfer rate: 32000
                     format tag: 65534 (WAVE_FORMAT_EXTENSIBLE)
  [audio-capture] Reset audio track since sample rate or channels has changed: 0:0 -> 8000:1
  [audio-3a]      recording format changed from [0, 0] to [16000, 1]
  [audio-encoder] audio encoder changed. format:opus, sample rate:48000 channels:1

  # 进入采集后：watchdog 连续异常（real ≈ 2× expect）+ 时间戳被迫减速修正
  [audio-io-watchdog] timestamp by data length slow down count: 487, max timestamp offset: 100
  [audio-io-watchdog] Audio total data size is under threshold: 0.2 expect is 2002, real is 3990,
                     type is recorder, sample rate: 8000, channels: 1
  [audio-io-watchdog] Audio total data size is under threshold: 0.2 expect is 2001, real is 4010,
                     type is player, sample rate: 44100, channels: 2
  [audio-io-watchdog] Audio total data size is under threshold: 0.2 expect is 2003, real is 4010,
                     type is loopback recorder, sample rate: 44100, channels: 2

  # 三路链路被 watchdog 循环重启 + Loopback 出现 20s+ 静音
  [audio-io]      audio io abnormal, source type: recorder
  [audio-io]      recorder is abnormal, restart count: 0 ~ 14
  [audio-io]      player is abnormal, restart count: 0 ~ 8
  [audio-io]      loopback recorder is abnormal, restart count: 0 ~ N
  [audio-abnormal]AbnormalRecord: type [CaptureDataSilence], duration_ms [20060]
  ```
- **含义**:
  - LC3 超宽带蓝牙麦克风实际以 16kHz 采集，但 Windows HFP 驱动栈仍按传统 HFP 向 WASAPI 声明 8kHz 端点，且**漏做了 16→8 降采样**
  - 协商面：SDK 看到的是 `sampleRate=8000, block align=4, avg rate=32000`（三者数学上完全自洽，符合 8kHz）
  - 数据面：驱动以 16kHz 的真实速率往 WASAPI 缓冲灌字节
  - SDK 信以为"是 8kHz 数据"送入 3A 和重采样链路 → **1 秒的真实采集内容被当成 2 秒的数据处理** → 重采到 48kHz 后时长依然是被拉长的 2 倍
  - 听感：**声音变慢 + 降八度**（频谱被压到一半）
- **因果链**:
  1. 驱动声明 8kHz / 实际 16kHz → SDK 按 8kHz 解析 → 音频被慢放 2 倍（①）
  2. audio_io_watchdog 每 2 秒按 8kHz 折算字节数 → `expect=2002ms / real=4010ms` → 判 io 异常（②）
  3. HFP recorder 反复重启 14+ 次 → 波及蓝牙链路 → A2DP player 反复重启 8+ 次（③）
  4. Loopback 抓的是 A2DP 默认播放设备 → A2DP 重启期间 Loopback 无数据 → `CaptureDataSilence 20+ 秒`（④）
- **鉴别要点**（快速区分"链路抖动/突发灌入"与"采样率不匹配"）：
  1. 查 `capture device ... with sampleRate/block align/avg rate` 三者是否数学自洽
     - **自洽**（32000÷4=8000）→ 协商声明的采样率没问题，问题在**驱动实际产出**
  2. 查 `real / expect` 的比例：
     - **稳定的 ≈2.0** → 采样率不匹配（本模式）
     - 忽大忽小（有时 1.x、有时 3.x）→ 链路抖动/突发灌入，不是本模式
  3. 查客户听感：**"慢放、低沉、像被降调"** → 强力支持本模式（慢放比例与 real/expect 比例一致）
  4. 查设备类型：蓝牙 HFP 麦克风（特别是 LC3 超宽带耳机）→ 高发场景
- **处理建议**:
  1. **立即验证**（客户侧 1 分钟）：切换麦克风到内置麦克风阵列，扬声器保持不变 → 慢放/watchdog 告警/静音应同时消失
  2. **客户侧规避**:
     - SDK 层：`setCurrentDevice(TXMediaDeviceTypeMic, 内置麦克风 deviceId)`
     - 系统层：Windows 控制面板 → 声音 → 录制 → 该设备 → 属性 → 高级，将默认格式改为 **16000Hz（单声道）**
     - 更新耳机固件
  3. **业务侧规避**: 开播前检测到麦克风为 `BluetoothHfp` 类型时弹窗提示用户切换麦克风
  4. **屏幕共享 Loopback**: `startSystemAudioLoopback(deviceId)` 显式指定非蓝牙的扬声器（如 Realtek），避免 Loopback 受蓝牙链路连锁影响
- **与其他模式区分**:
  - 与 §10.1（采集能量极低）不同：本模式采集能量正常，问题在**时长被拉长**而非能量被滤除
  - 与 §10.5（系统混音回声泄漏）不同：本模式是**采样率错**，回声泄漏是 AEC 未启动
- **⭐ 音视频联合验证法（如客户能提供录制文件）**:
  1. 用 ffmpeg 生成**全长频谱图**（`showspectrumpic`）：频谱上限"塌缩到 ~5kHz 以下"或"整体被压到一半" → 视觉确认带宽异常
  2. 做 `asetrate=88200,aresample=44100` 的**快放 2x 实验**：听感恢复正常语速+音调 → **铁证**

**⚠️ watchdog 日志解读铁律**：`Audio total data size is under threshold: 0.2 expect is X, real is Y` 中的 **`0.2` 是阈值常量**（偏差 20% 即报警），**不是** real/expect 的比例。必须看 `expect` 和 `real` 的**绝对值**计算 `real / expect`。

数学例证：
```
日志：expect is 2002, real is 4010, type is recorder, sample rate: 8000, channels: 1
协商：sample rate 8000, block align 4 → avg rate 32000 B/s
watchdog 2 秒窗口预期字节：32000 × 2 = 64000 B ↔ 日志中 expect=2002ms
实际 2 秒窗口收到字节：64000 × (real/expect) = 64000 × 2.0 = 128000 B
驱动实际采样率 = 128000 ÷ (2s × 4 B) = 16000Hz   ← 反推结果
```

---
---

## §10.10 播放设备高采样率（192kHz）导致 AEC 参考信号 ringbuffer overrun → 回声消不掉 ⭐⭐

- **平台**: Windows（所有版本均可能受影响）
- **关键字**: `ringbuffer.*overrun|data overrun`, `192000`, `playout.*sampleRate`, `Reset aec`, `Headphones`, `use_32k_process`
- **日志特征**:
  ```
  # 播放设备切换到高采样率设备（192kHz）
  [audio-device] playout device changed: Headphones (xxx), sampleRate: 192000

  # 切换后立即触发 ringbuffer overrun
  [audio-dsp] ringbuffer: data overrun state 0 -> 1    ← ⚠️ AEC 参考信号缓冲区溢出！

  # AEC 被 reset（可能多次）
  [audio-dsp] Reset aec ...

  # TapDSP 内部处理采样率
  [audio-3a] use_32k_process: 1    ← 内部只用 32kHz 处理
  ```
- **含义**:
  - 播放设备（如 USB 声卡的 Headphones 端口）协商的采样率为 192kHz
  - 麦克风采集设备采样率通常为 48kHz
  - TapDSP 内部仅以 32kHz 处理 AEC
  - 192kHz 的播放数据量是 48kHz 的 4 倍，是 32kHz 的 6 倍
  - AEC 参考信号的 ringbuffer 按正常采样率设计的容量，无法承受 192kHz 灌入的数据量 → **overrun**
  - overrun = AEC 拿不到正确的参考帧 = **回声消不掉**
- **因果链**: 切换 192kHz 播放设备 → 数据灌入 AEC 参考通道 → ringbuffer overrun → AEC 参考信号缺失 → 回声消除失败 → 远端听到回声
- **鉴别要点**（< 5 分钟）:
  1. 搜索 `ringbuffer.*overrun|data overrun` → **一搜即中**
  2. 搜索播放设备采样率 → 确认 192kHz / 96kHz 等异常高采样率
  3. 确认问题时间线：设备切换后立即出现 overrun → 吻合
  4. 麦克风采集正常（采集能量正常）但远端听到回声 → 确认是 AEC 失效
- **与其他回声问题区分**:
  | 特征 | 本模式（AEC 参考溢出） | 系统混音泄漏 | Echo Delay 过大 | 普通设备距离过近 |
  |---|---|---|---|---|
  | ringbuffer overrun | ✅ 有 | ❌ 无 | ❌ 无 | ❌ 无 |
  | 播放设备采样率异常高 | ✅ 192kHz+ | ❌ 正常 | ❌ 正常 | ❌ 正常 |
  | `use dsp to cancel echo` | 可能有（另一条路） | ❌ 缺失 | ✅ 有 | ✅ 有 |
  | Echo Delay 值 | 正常或无意义 | 无关 | >500ms | 正常 |
  | AEC 是否开启 | ✅ 已开启 | ❌ 未启动 | ✅ 已开启 | ✅ 已开启 |
- **处理建议**:
  1. **临时解决（客户侧 1 分钟）**：Windows 声音设置 → 播放设备 → 属性 → 高级 → 默认格式 → 从 192kHz 改为 **48000 Hz（16/24 bit）**
  2. **业务侧规避**：App 在切换音频设备时检测设备采样率，如果 >48kHz 提示用户手动调整
  3. **SDK 侧长期修复方向**：AEC 参考通道重采样到内部处理频率 / 动态扩大 ringbuffer / 检测 overrun 时主动降采样
