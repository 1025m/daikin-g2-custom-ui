# Daikin G2 Custom UI Firmware (BRY88AX151K / BRY88AB151K)

基于开源社区 [phicomm-io/iotcloud-community-firmware](https://github.com/phicomm-io/iotcloud-community-firmware) 定制的大金二代空气质量检测仪（ESP32 / 4MB Flash）专属增强固件，已精简无关机型工作流，专注于 **Daikin G2 多风格前台界面与本地化监控体验**。

## ✨ 增强特性（5 套界面自由切换）

在完整保留原版全部后台能力（Wi-Fi 配网、MQTT / Home Assistant 自动发现、指示灯规则、温湿度补偿、CO₂ 校准、夜间节能、配置备份恢复与 OTA 升级）的基础上，首页新增 **5 套前台皮肤一键切换**（支持自动记住偏好，默认白天亮色，完美适配 PC 与手机 WAP 竖屏）：

1. **系统默认**：原版社区标准卡片界面
2. **极客心跳示波器**：工程白网格 + 十字准星 + 自动聚焦最超标指标的实时脉冲示波器 + Telemetry 报文流 + 6 项独立微心电图卡片
3. **工业机械指针仪表盘**：拉丝铝实验室面板 + 3 枚带警戒红区的动态阻尼指针表盘 + 3 项独立 OLED 绿屏波形 + 实体状态灯珠
4. **Apple 呼吸毛玻璃**：浅色弥散渐变背景 + 动态呼吸状态光球 + 磨砂玻璃卡片
5. **钛白数码管电子屏**：高对比电子墨水屏质感 + `8888` 幽灵底纹数码管 + 自动追踪超标指标

## 📦 下载与刷入

前往右侧 [**Releases**](https://github.com/1025m/iotcloud-community-firmware/releases) 下载最新版本的 **`daikin_BRY88AX151K-*.ota.bin`**：

1. **已刷入 OpenIoT 固件的设备**：打开设备网页 → `设置 → 固件升级` → 展开 **`> 高级`**（启用未签名包上传）→ 选择 `.ota.bin` 上传升级即可。
2. **全新原厂未刷机设备**：请先使用仓库内 `v1.0.0` 官方稳定版 `.ota.bin.raw` 按原厂 OTA 流程迁入，再通过网页高级入口升级本定制版。

## 🛠️ 云端自动编译

本仓库通过 `.github/workflows/daikin-g2-release.yml` 自动使用 PlatformIO 编译 `DAIKIN`（`bry88ab` full 变体）并发布 Release 产物。
