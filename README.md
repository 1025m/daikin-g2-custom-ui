# Daikin G2 Custom UI Firmware (`BRY88AX151K` / `BRY88AB151K`)

基于开源社区 [phicomm-io/iotcloud-community-firmware](https://github.com/phicomm-io/iotcloud-community-firmware) 定制的大金二代空气质量检测仪（ESP32 / 4MB Flash）专属增强固件，已精简无关机型工作流，专注于 **Daikin G2 多风格前台界面、大屏全屏展示与本地化实时监控体验**。

## ✨ 增强特性

* **5 套风格自由切换**：在 **「设置 → 界面风格」** 独立菜单中一键切换，默认白天亮色，完美适配 PC 显示器与手机 WAP 竖屏。
* **大屏全屏模式**：首页右上角点击 **「⛶ 全屏」**，自动隐藏顶部栏与页脚，仅居中铺满主监控面板；点击左上角 Logo / 标题可一键返回首页。
* **最近 5 分钟真实采样波动曲线**：记录最近 150 次传感器真实采样并在浏览器本地持久化保存，切皮肤或刷新页面不丢失曲线，并自动聚焦当前最超标指标。
* **完整保留原版全部后台能力**：Wi-Fi 配网、MQTT / Home Assistant 自动发现、指示灯规则、温湿度补偿、CO₂ 校准、夜间节能、配置备份恢复与 OTA 升级。

---

## 🖼️ 实机界面预览

### 1. 极客心跳示波器（实时 5 分钟波动 + Telemetry 报文流）
![极客心跳示波器](docs/images/skin-geek.png)

### 2. 工业机械指针仪表盘（校准刻度弧线 + OLED 独立实时曲线）
![工业机械指针仪表盘](docs/images/skin-industrial.png)

### 3. Apple 呼吸毛玻璃（动态分级光球 + 磨砂卡片）
![Apple 呼吸毛玻璃](docs/images/skin-apple.png)

### 4. 钛白数码管电子屏（高对比电子墨水屏 + `8888` 幽灵底纹）
![钛白数码管电子屏](docs/images/skin-digital.png)

---

## 📦 下载与刷入

前往右侧 [**Releases**](https://github.com/1025m/daikin-g2-custom-ui/releases) 下载最新版本的 **`daikin_BRY88AX151K-*.ota.bin`**：

1. **已刷入 OpenIoT 固件的设备**：打开设备网页 → `设置 → 固件升级` → 展开 **`> 高级`**（打开「允许未签名的固件」）→ 选择 `.ota.bin` 上传升级即可。
2. **全新原厂未刷机设备**：请先使用 `v1.0.0` 原生稳定版 `.ota.bin.raw` 按原厂 OTA 流程迁入，再通过网页高级入口升级本定制版。

## 🛠️ 云端自动编译

本仓库通过 `.github/workflows/daikin-g2-release.yml` 自动使用 PlatformIO 编译 `DAIKIN`（`bry88ab` full 变体）并发布 Release 产物。
