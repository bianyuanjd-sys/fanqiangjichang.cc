# 机场品牌数据库规范（Brand & Plan Schema）

本文件定义 `src/data/brands/` 与 `src/data/plans/` 的统一数据契约。全站首页、快速选择、快速对比表、套餐价格页、排行榜及品牌独立档案页均统一从此数据源读取，禁止在多个页面手动维护重复的价格或品牌文案。

## 数据诚信红线

1. **禁止编造**：不得虚构品牌名称、价格、套餐、Logo、节点数量或测速数据。
2. **禁止复用**：不得复制其他博客的品牌数据库或推广注册链接。
3. **周期真实**：月付（`monthly`）、季付（`quarterly`）、半年付（`semiAnnual`）、年付（`annual`）、一次性流量包（`oneTime`）必须严格分列，**严禁将年付折算月均价冒充月付最低价**。
4. **缺失显性化**：未核实或商家未公开的字段统一填 `null` 或使用规范枚举值，前端统一渲染为 `待核实` / `未公开` / `暂无资料`。
5. **推广链接控制**：当 `promotionUrl` 与 `registrationUrl` 为空时，前端自动隐藏推广注册按钮，绝不生成无效或伪造链接。
6. **排序透明**：商业展示顺序（`displayOrder`）与客观资料完整度/筛选排序严格分离。

## 录入新品牌流程

1. 复制 `src/data/brands/template.example.ts` 到 `src/data/brands/entries/<slug>.ts`。
2. 逐项填入已核实的品牌资料、套餐（按 `monthly -> quarterly -> semiAnnual -> annual -> oneTime` 分类）与 `dataSources` 来源链接。
3. 在 `src/data/brands/index.ts` 中导入并加入 `publishedBrands` 数组。
4. 运行 `npm.cmd run build`，系统将自动生成：
   - `/brands/<slug>/` 品牌独立档案与深度评测页
   - 首页快速选择筛选池、精选卡片与快速对比表行
   - `/plans/` 套餐价格对比矩阵
   - `/recommend/` 与 `/ranking/*` 对应专题数据
   - Sitemap 与 Pagefind 全文搜索索引
