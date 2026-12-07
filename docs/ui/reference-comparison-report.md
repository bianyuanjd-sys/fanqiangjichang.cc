# FanQiangJiChang.cc｜双参考网站高保真 UI 对照验收报告（V3.0）

- **正式域名**：`https://fanqiangjichang.cc`
- **本地验收地址**：`http://127.0.0.1:4323/`
- **参考网站 1**：`https://mahu.blog/evaluation/z3du3x1x/`
- **参考网站 2**：`https://www.ermao.net/posts/vpn/#quick-choice`
- **实机验证视口**：桌面端 `1440×900`、移动端 `390×844`（全站 0 控制台报错、0 坏链、0 横向溢出）

---

## 一、核心区域逐项对照表

| 参考来源 | 参考网站模块 | 本站对应页面地址 | 实际组件名称 | 实现与实机验收情况 | 预览截图 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 参考网站 1 | 左侧常驻推广目录（264px 吸顶） | 全站统一（`/`、`/recommend/`、`/ranking/`、`/brands/*` 等） | `ArticleSidebar.astro` + `BrandPromotionList.astro` (`variant="rail"`) | 已实现：完整展示 #1 边缘节点、#2 极连云、#3 光年梯及 #4–#12 共 12 家，含序号、Logo 徽标、简评与外链箭头；窄屏自动转至正文底部 | `docs/ui/desktop-preview/home-top.png` |
| 参考网站 1 | 顶部品牌推广目录 | `/`、`/recommend/`、`/brands/` | `BrandPromotionList.astro` (`variant="top"`) | 已实现：紧凑行式排列 12 家品牌（序号圆章、Logo、名称、主推标签、套餐状态、官方注册与详细评测胶囊按钮） | `docs/ui/desktop-preview/home-top.png` |
| 参考网站 1 | 页面主标题、标签、日期与顶部商业披露 | 全站统一 | `ArticleLayout.astro` | 已实现：28px 标题、紧凑副标题、分类/标签徽章、发布/更新日期、阅读时长及顶部引用式商业披露 | `docs/ui/desktop-preview/home-top.png` |
| 参考网站 1 | 8 列机场快速对比表 | `/`、`/recommend/` | `AirportComparisonTable.astro` | 已实现：机场名称、线路资料、最低套餐、试用条件、流量套餐、特色说明、推荐依据、详细介绍 8 列完整渲染 | `docs/ui/desktop-preview/home-tables.png` |
| 参考网站 1 | 7 项独立筛选标准与测试方法 | `/`、`/recommend/`、`/ranking/`、`/review-methodology/` | `ReviewMethodology.astro` | 已实现：7 项编号筛选维度 + 测试环境/资料来源/局限性 3 行表格 | `docs/ui/desktop-preview/home-checklist-trial.png` |
| 参考网站 1 + 2 | 连续品牌深度评测目录 | `/`、`/recommend/`、`/ranking/[category]/`、`/brands/` | `BrandReviewSection.astro` | 已实现：连续展示全部 12 家品牌，每家含序号徽章、Logo、胶囊操作与参数条、优势/局限双栏、独立静态套餐表及官方/评测按钮 | `docs/ui/desktop-preview/home-brand-review.png` |
| 参考网站 1 + 2 | 每家机场独立静态套餐表 | 连续评测区 + `/brands/[slug]/` | `BrandPlanTable.astro` | 已实现：套餐名称、流量、月付、季付、半年付、年付、一次性套餐、购买说明 8 列静态展示，未核实项明确显示「待核实」 | `docs/ui/desktop-preview/brand-bianyuanjiedian.png` |
| 参考网站 2 | 「先按使用方式选」快速选择 + 快捷锚点导航 + 交互筛选 | `/`、`/ranking/` | `QuickChoice.astro` | 已实现：5 类使用方式分流 + 7 项单行快捷锚点条 + 可展开真实数据库 3 维即时筛选抽屉 | `docs/ui/desktop-preview/home-quick-choice-filter.png` |
| 参考网站 2 | 9 列完整机场汇总表 | `/`、`/ranking/`、`/ranking/[category]/` | `AirportDirectory.astro` | 已实现：序号、机场名称、官网/注册、通用订阅、最低套餐、不限时套餐、社群信息、详情、更新变化 9 列完整展示 | `docs/ui/desktop-preview/home-tables.png` |
| 参考网站 2 | 付款前核对（6 项清单） | `/`、`/recommend/`、`/ranking/`、`/brands/[slug]/`、`/plans/` | `PaymentChecklist.astro` | 已实现：价格一致、流量倍率、退款条件、设备限制、订阅格式、客服渠道 6 项核查表 | `docs/ui/desktop-preview/home-checklist-trial.png` |
| 参考网站 2 | 优惠与试用 + iOS 订阅说明 | `/`、`/ranking/`、`/plans/` | `TrialAndDiscount.astro` | 已实现：仅展示已核实信息（未核实标「待核实」）+ 独立 iOS Shadowrocket 教程直达块 | `docs/ui/desktop-preview/home-checklist-trial.png` |
| 参考网站 1 + 2 | 商业推广披露与风险说明 | 全站核心商业页 + `/disclosure/` | `RiskDisclosure.astro` | 已实现：明确区分商业展示顺序与客观评价，附短周期试错与低价风险预警 | `docs/ui/desktop-preview/home-checklist-trial.png` |
| 参考网站 1 + 2 | 右侧吸顶目录 + 窄屏吸顶「此页内容」 | 全站统一 | `ArticleTOC.astro` | 已实现：桌面右侧 240px 吸顶目录（含 12 家品牌锚点），`<1180px` 自动切换为顶部吸顶折叠目录条 | `docs/ui/mobile-preview/home-mobile-toc.png` |
| 参考网站 1 + 2 | 统一 Header / Footer / 移动端抽屉 | 全站统一 | `Header.astro` + `Footer.astro` | 已实现：64px 吸顶导航栏 + `Ctrl K` Pagefind 搜索入口 + 下拉菜单 + 移动端抽屉 + 统一三栏文档页脚 | `docs/ui/mobile-preview/home-mobile-menu.png` |

---

## 二、已收录 12 家正式品牌核验清单

1. **#1 边缘节点（全站主推）** — `/brands/bianyuanjiedian/` — 推广链接已核验配置
2. **#2 极连云（第二主推）** — `/brands/jilianyun/` — 推广链接已核验配置
3. **#3 光年梯（第三主推）** — `/brands/guangnianti/` — 推广链接已核验配置
4. **#4 速界** — `/brands/sujie/`
5. **#5 快狸** — `/brands/kuaili/`
6. **#6 可信云** — `/brands/kexinyun/`
7. **#7 云界线** — `/brands/yunjiexian/`
8. **#8 大佬云** — `/brands/dalaoyun/`
9. **#9 环球梯** — `/brands/huanqiuti/`
10. **#10 闪电鼠** — `/brands/shandianshu/`
11. **#11 榴莲云** — `/brands/liulianyun/`
12. **#12 神行加速** — `/brands/shenxingjiasu/`

> 注：所有未提供的实时套餐标价、月流量、流量倍率、线路归属与试用优惠码均严格遵循不编造原则标注为「待核实」，后续只需更新 `src/data/brands/entries.ts` 即可全站 49 个页面同步更新。

---

## 三、未实现或待后续补充项透明说明

- **实时套餐价格与流量倍率数值**：因本次仅提供 12 家品牌名称、主推顺序与推广注册链接，暂未提供各品牌官网实时套餐标价表，故当前全部套餐表严格显示「待核实」而非编造数字。
- **独立自定义品牌 PNG/SVG Logo 文件**：当前采用统一几何首字徽标（36×36 圆角品牌色块），后续如有各品牌授权官方 Logo 图片，放入 `public/images/brands/` 并在 `entries.ts` 填入 `logo` 路径即可自动替换。
