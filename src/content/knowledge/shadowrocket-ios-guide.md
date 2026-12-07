---
title: "Shadowrocket（小火箭）iOS 订阅配置、分流规则与节点管理教程"
subtitle: "iPhone 与 iPad 端导入机场订阅、设置配置模式分流、自动更新与常见异常排查"
description: "完整讲解 iOS 端 Shadowrocket（小火箭）的正版获取注意事项、订阅导入、全局路由“配置”模式设置、自动更新与分流规则添加方法。"
category: "第三方客户端教程"
pillar: "clients"
articleType: "tutorial"
targetKeyword: "Shadowrocket订阅"
pubDate: "2026-12-06"
updatedDate: "2026-12-06"
readingTime: "8 分钟"
tags: ["Shadowrocket", "小火箭", "iOS客户端", "订阅导入"]
featured: true
sources:
  - label: "Apple App Store — Shadowrocket 官方应用说明（Shadow Launch Technology）"
faqs:
  - question: "Shadowrocket 是一次性买断还是按月订阅付费？"
    answer: "Shadowrocket 在海外区 App Store 属于一次性付费买断工具（通常约 2.99 美元），购买后同一 Apple ID 下的 iPhone、iPad 与 Apple Silicon Mac 均可安装使用，不按月扣费。"
  - question: "为什么把全局路由改成“代理”后国内 App 变得很慢？"
    answer: "“代理”相当于全局模式，会把微信、支付宝、抖音等国内流量也绕道海外节点再返回，导致延迟暴增且白白消耗套餐流量。日常使用务必保持全局路由为“配置（Config）”。"
---

**直接结论**：在 iOS / iPadOS 平台上，**Shadowrocket（俗称“小火箭”）** 是兼容性最广、更新最及时的第三方代理客户端之一。它原生支持 Shadowsocks、Trojan、VMess、VLESS REALITY 与 Hysteria2，正确使用的关键在于**从正版渠道下载、将全局路由设为「配置（Config）」并开启订阅自动更新**。

## 一、正版获取与账号安全提醒

1. Shadowrocket 仅上架于非中国大陆区的 App Store（如美区、港区、日区等）。
2. **安全红线**：切勿在系统「设置 → iCloud」中登录来路不明的共享 Apple ID，否则存在设备被远程锁死（开启丢失模式）的极高风险。仅在 **App Store 商店内部** 登录本人合规注册的海外 Apple ID 进行购买与更新。
3. 确认开发者名称为 **Shadow Launch Technology Limited**，谨防名称相似的仿冒应用。

## 二、导入机场订阅的 4 个步骤

1. 登录机场用户中心，复制 **通用订阅链接** 或 **Shadowrocket 专用订阅链接**。
2. 打开 Shadowrocket，点击右上角 **`+`** 号。
3. 将 **「类型」** 切换为 **「Subscribe（订阅）」**，在 **「URL」** 栏粘贴订阅地址，在 **「备注」** 栏填写方便识别的名称，点击右上角 **「完成」**。
4. 返回首页，下拉刷新或点击订阅右侧的刷新图标，节点列表即会自动加载。

## 三、核心设置：全局路由与订阅自动更新

### 1. 设置全局路由（分流关键）
在首页找到 **「全局路由（Global Routing）」**，点击进入后选择 **「配置（Config）」**：
- **配置（Config）**：按规则文件分流，国内直连、海外走代理（**日常强烈推荐**）。
- **代理（Proxy）**：全局走代理，仅在临时排查规则异常时使用。
- **直连（Direct）**：全部直连。

### 2. 开启订阅自动更新
进入底部 **「设置」→「订阅」**：
- 开启 **「打开时更新」**
- 开启 **「自动后台更新」**

这样当机场调整入口 IP 或新增节点时，手机端会自动同步，无需每次手动刷新。

## 四、节点连通性测试与日常选节点

- 点击首页 **「连通性测试」**，节点右侧会出现绿色毫秒数（ms）。
- **理性看待数字**：绿色数字仅反映单次探测响应时间，不完全等同于晚高峰下载速度。如遇延迟低但视频卡顿，直接切换到同地区或相邻地区（如香港 → 日本 / 新加坡）的其他节点验证即可。
- 首次点击顶部主开关连接时，iOS 会弹出「添加 VPN 配置」授权提示，点击允许并验证 Face ID / 锁屏密码即可生效。

## 五、如何给单个网站自定义直连或指定节点？

1. 点击底部 **「配置」** 标签，点击当前正在使用的规则文件右侧的 **`i`** 图标。
2. 选择 **「规则」→ 右上角 `+`**。
3. 类型选择 `DOMAIN-SUFFIX`（域名后缀），填写目标域名（例如 `example.com`），策略选择 `DIRECT`（直连）或 `PROXY`（代理），保存后重连开关生效。

延伸阅读：[机场订阅原理、转换与更新机制](/knowledge/subscription-import-and-update/) · [代理客户端常见故障排查指南](/knowledge/client-troubleshooting-guide/)。
