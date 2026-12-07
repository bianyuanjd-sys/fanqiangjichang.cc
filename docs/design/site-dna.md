# FanQiangJiChang.cc｜Site DNA 独立视觉识别系统

## 1. 品牌视觉定位

**核心美学范式**：`Tech Editorial × Review Database × Decision Dashboard`（科技编辑部 × 评测数据库 × 决策仪表盘）

- **项目名称**：翻墙机场（FanQiangJiChang）
- **正式域名**：`https://fanqiangjichang.cc`
- **视觉气质**：克制、理性、高信息密度但呼吸感明确；兼具深度财经/科技媒体的编辑权威感与结构化评测数据库的工具属性。
- **反模板原则**：
  - 拒绝深黑霓虹赛博风、紫蓝大面积渐变、浮动发光球、夸张玻璃拟态。
  - 拒绝所有区块使用同一套等宽图标三列卡片。
  - 每个区块根据其“决策职责”采用不同排版节奏（编辑社论栏、交互筛选台、高密度对比矩阵、结构化档案卡、技术百科阅读栏）。

---

## 2. 原创 Logo 设计

- **图形意象**：「航站信号门 + 精密罗盘刻度」（Terminal Gate & Signal Compass）
- **几何构成**：28×28 / 36×36 矢量微标，采用圆角建筑方框（`rx="7"`）包裹海松绿底色（`#144D3D`），内部由两条错落的极简航道折线与一枚暖金色（`#C59438`）信号原点构成，象征“精准路由、透明导航、真实核验”。
- **字标组合**：中文「翻墙机场」使用粗体衬线/黑体组合，副标 `FanQiangJiChang.cc` 使用等宽无衬线字母，强化数据库属性。
- **静态资产**：`public/favicon.svg`、`public/images/brand-logo.svg` 与内联 SVG 组件 `src/components/BrandLogo.astro`。

---

## 3. 色彩体系（CSS Custom Properties）

| 角色 | CSS 变量 | 色值 | 用途 |
| :--- | :--- | :--- | :--- |
| 画布背景 | `--bg-canvas` | `#FAF9F6` | 全站暖白纸感底色，降低长文阅读疲劳 |
| 卡片表面 | `--bg-surface` | `#FFFFFF` | 表格、决策面板、品牌档案主体底色 |
| 次级底色 | `--bg-subtle` | `#F2EFE9` | 筛选条、披露栏、代码块、次级表头 |
| 悬停底色 | `--bg-hover` | `#EAE6DD` | 表格行悬停、下拉菜单项悬停 |
| 主文字 | `--ink-primary` | `#1C201E` | 深石墨色正文与主标题 |
| 次级文字 | `--ink-secondary` | `#4A5450` | 摘要、表格次级说明、元信息 |
| 弱化文字 | `--ink-muted` | `#6F7A75` | 日期、注释、占位提示、表注 |
| 主强调色（海松绿） | `--accent-pine` | `#144D3D` | 主按钮、重点链接、激活标签、品牌标识 |
| 主强调悬停 | `--accent-pine-hover` | `#0E392D` | 按钮悬停态 |
| 主强调浅底 | `--accent-pine-soft` | `#EAF3F0` | 核验徽章、选中态、提示框底色 |
| 辅助强调（暖金） | `--accent-gold` | `#B5852A` | 关键标尺、专题徽章、精选标记 |
| 暖金浅底 | `--accent-gold-soft` | `#FBF4E4` | 风险提醒、待核实状态徽章 |
| 细边框 | `--border-subtle` | `#E4E0D8` | 卡片外框、分割线、表格网格 |
| 强调边框 | `--border-strong` | `#CFC9BC` | 表单输入、表格标题下划线 |
| 语义成功 | `--status-verified` | `#156548` | 已核验状态 |
| 语义警告 | `--status-pending` | `#9A6B16` | 待核实 / 资料待补充 |
| 语义风险 | `--status-danger` | `#A63A32` | 风险警告 / 避坑提示 |

---

## 4. 字体规范与排版层级

- **编辑标题字体 (`--font-display`)**：`"Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", Georgia, serif`
- **正文无衬线 (`--font-sans`)**：`"Noto Sans SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", -apple-system, BlinkMacSystemFont, sans-serif`
- **数据/代码等宽 (`--font-mono`)**：`"JetBrains Mono", "Cascadia Code", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`
- **数字对齐**：所有价格、流量、倍率、日期强制启用 `font-variant-numeric: tabular-nums`。

### 标题与正文标尺
- **H1（页面主标题）**：`clamp(1.85rem, 3.2vw, 2.65rem)`，行高 `1.22`，字重 `700`，字距 `-0.02em`
- **H2（区块主标题）**：`clamp(1.35rem, 2vw, 1.75rem)`，行高 `1.3`，字重 `700`
- **H3（子项标题）**：`1.125rem` – `1.25rem`，行高 `1.38`，字重 `600`
- **正文（长文阅读）**：`1rem`（16px），行高 `1.8`，单栏阅读最大宽度 `72ch`（约 `760px`）
- **表格与仪表盘数据**：`0.875rem`（14px），行高 `1.5`

---

## 5. 组件规范

### 卡片规范
- 1px 实线边框 `--border-subtle`，圆角 `10px`，背景 `--bg-surface`。
- 轻阴影 `--shadow-sm: 0 1px 2px rgba(28, 32, 30, 0.04)`；悬停时边框转为 `--border-strong` 与 `--shadow-md: 0 6px 18px rgba(28, 32, 30, 0.06)`。
- 不使用大圆角（>16px）或彩色渐变边框。

### 数据表格规范
- 外层包裹可横向滚动容器（`.table-wrap`），移动端不破坏整体版面。
- 表头使用 `--bg-subtle`，加粗小字号，底边 `2px solid --border-strong`。
- 所有缺失字段统一渲染为带虚线或柔和徽章的明确标识：`待核实` / `未公开` / `暂无资料`。
- 明确区分月付价格与其他付款周期，严禁将年付月均价伪装为月付价。

### 按钮规范
- **主按钮（`.btn-primary`）**：海松绿实底 `#144D3D` + 白字，圆角 `6px`。
- **次按钮（`.btn-secondary`）**：透明/白底 + `1px solid --border-strong` + 深石墨字。
- **商业外链按钮（`.btn-promo`）**：仅当品牌数据库明确配置了 `promotionUrl` 或 `officialWebsite` 且通过核验时才渲染，统一附加 `rel="noopener noreferrer nofollow sponsored"` 与外链图标，并在旁明确标注商业披露。

---

## 6. 响应式与动效规范

- **断点**：
  - 移动端：`< 640px`（单列堆叠，抽屉式导航菜单，表格横向滚动）
  - 平板端：`640px – 1024px`（两列网格，文章详情页转为顶部折叠目录）
  - 桌面端：`>= 1024px`（最大内容宽度 `1240px`，文章详情页启用三区/两栏吸顶布局）
- **动效**：克制、快速、功能导向（`150ms–200ms cubic-bezier(0.2, 0, 0, 1)`），全面尊重 `@media (prefers-reduced-motion: reduce)`。
