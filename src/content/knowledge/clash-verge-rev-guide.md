---
title: "Clash Verge Rev 使用与订阅导入完整教程（Windows / macOS / Linux）"
subtitle: "从 Mihomo 内核安装、订阅配置、Rule 分流到 System Proxy 与 TUN 模式切换的一站式桌面端指南"
description: "详解开源桌面客户端 Clash Verge Rev 的安装、机场订阅导入、节点选择、系统代理与 TUN 模式区别及常见权限报错处理。"
category: "第三方客户端教程"
pillar: "clients"
articleType: "tutorial"
targetKeyword: "Clash Verge Rev教程"
pubDate: "2026-12-06"
updatedDate: "2026-12-06"
readingTime: "10 分钟"
tags: ["Clash Verge Rev", "Mihomo", "TUN模式", "System Proxy", "Windows客户端", "macOS客户端"]
featured: true
sources:
  - label: "Clash Verge Rev 官方 GitHub 仓库"
    url: "https://github.com/clash-verge-rev/clash-verge-rev"
  - label: "Mihomo（Clash Meta）官方文档"
    url: "https://wiki.metacubex.one/"
faqs:
  - question: "Clash Verge Rev 免费吗？需要从哪里下载？"
    answer: "Clash Verge Rev 是完全免费开源的桌面客户端，采用 Tauri 与 Rust 构建，内置 Mihomo 内核。请仅从其官方 GitHub Releases 页面下载安装包，切勿在搜索引擎广告位下载来路不明的二次打包版本。"
  - question: "打开 Clash Verge Rev 后，系统代理和 TUN 模式需要同时开启吗？"
    answer: "日常使用二选一即可：普通浏览器与桌面办公软件开启“系统代理（System Proxy）”足够；如果需要终端 CLI（Git/npm/pip）、Docker 或不遵循系统代理的游戏/桌面应用走代理，再开启“TUN 模式”。"
---

**直接结论**：在原版 Clash for Windows 停止维护后，**Clash Verge Rev** 已成为 Windows、macOS 与 Linux 平台最主流的开源代理客户端之一。它默认集成 **Mihomo（原 Clash Meta）** 内核，原生支持 Shadowsocks、Trojan、VMess、VLESS REALITY 与 Hysteria2 等现代协议。

## 一、下载与安装要点

1. 前往官方开源发布页（`github.com/clash-verge-rev/clash-verge-rev/releases`）根据操作系统架构选择对应安装包：
   - **Windows 64 位**：选择 `x64-setup.exe`
   - **macOS（Apple Silicon M1/M2/M3/M4）**：选择 `aarch64.dmg`
   - **macOS（Intel 芯片）**：选择 `x64.dmg`
   - **Linux**：按发行版选择 `.deb`、`.rpm` 或 `.AppImage`
2. 安装完成后启动应用。建议在「设置 → Clash 设置」中确认当前内核已选中 **Mihomo（Clash Meta）**。

## 二、导入机场订阅与定时更新

1. 登录你所使用的机场用户中心，复制 **Clash / Mihomo 专用订阅链接**（通常以 `https://` 开头）。
2. 在 Clash Verge Rev 左侧点击 **「订阅（Profiles）」**。
3. 将订阅 URL 粘贴到顶部输入框，点击 **「导入（Import）」**。
4. 导入成功后，点击新出现的订阅卡片使其高亮激活（卡片左上角或边框呈选中状态）。
5. 右键该订阅卡片 → **「编辑信息」** → 将 **「更新间隔（分钟）」** 设为 `1440`（即每 24 小时自动同步一次节点变更）。

> 安全提醒：不要把个人订阅链接粘贴到来源不明的公共在线转换网站。如果导入报 YAML 语法错误，优先检查你复制的是否为 Clash 专用链接，或更新客户端至最新版本。

## 三、代理模式选择：Rule / Global / Direct

在左侧 **「代理（Proxies）」** 顶部可以看到三种核心模式：

| 模式 | 英文标识 | 流量走向 | 适用场景 |
| :--- | :--- | :--- | :--- |
| **规则模式（推荐）** | `Rule` | 国内域名与 IP 直连，海外目标走代理节点 | 95% 的日常上网场景，省流量且不影响国内网速 |
| **全局模式** | `Global` | 几乎全部流量强制转发至选定代理节点 | 仅用于排查分流规则失效或临时测试某海外网站 |
| **直连模式** | `Direct` | 全部流量不经代理，直接走本地宽带 | 临时停用代理但不关闭客户端 |

在 `Rule` 模式下，展开策略组（通常名为 `节点选择` 或 `Proxy`），点击右上角闪电/测速图标检测连通性，选择一个低延迟且稳定的地区节点（如香港、日本、新加坡或美国）。

## 四、System Proxy（系统代理）与 TUN 模式深度对比

| 对比项 | System Proxy（系统代理） | TUN 模式（虚拟网卡） |
| :--- | :--- | :--- |
| **接管层级** | 应用层（HTTP/SOCKS 端口转发） | 网络层（创建虚拟网卡接管系统流量） |
| **需要提权吗** | 不需要 | 需要（Windows 需安装 Service Mode；macOS 需密码授权） |
| **终端/CLI/游戏支持** | 部分命令行工具默认不走系统代理 | 几乎所有应用与命令行工具均可无缝接管 |
| **资源占用与兼容性** | 极轻量，极少与公司 VPN 冲突 | 略高，开启时需注意避免与其他 VPN/加速器冲突 |

### Windows 开启 TUN 模式的标准步骤
1. 进入 **「设置 → 系统设置」**。
2. 点击 **「服务模式（Service Mode）」** 右侧的盾牌/安装图标，按提示授予管理员权限完成服务安装。
3. 服务模式状态变为绿色运行后，即可平滑切换 **「虚拟网卡模式（TUN Mode）」** 开关。

## 五、常见问题速查

- **退出软件后浏览器彻底断网**：异常退出导致系统代理未自动关闭。进入 Windows 设置 → 网络和 Internet → 代理 → 手动关闭“使用代理服务器”。
- **本地局域网设备（NAS / 打印机）连不上**：在设置中确认开启了「绕过局域网（Bypass LAN）」，避免私网段被转发至代理。
- **Git / npm / pip 在未开 TUN 时走代理**：可在终端临时配置环境变量指向本地混合端口（默认 `7897`）：

```powershell
$env:HTTP_PROXY="http://127.0.0.1:7897"
$env:HTTPS_PROXY="http://127.0.0.1:7897"
```

延伸阅读：[Mihomo 与 sing-box 内核深度对比](/knowledge/sing-box-mihomo-core-guide/) · [客户端连接失败系统排错指南](/knowledge/client-troubleshooting-guide/)。
