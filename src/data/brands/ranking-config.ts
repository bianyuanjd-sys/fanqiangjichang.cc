/**
 * 全站唯一品牌推荐排序配置（Single Source of Truth）
 * --------------------------------------------------------------
 * 所有页面、排行榜、套餐表、左右侧边栏与页脚统一读取此配置。
 * 第一名固定为：边缘节点（EdgeNova / bianyuanjiedian）。
 */
export const brandRecommendationOrder = [
  'bianyuanjiedian', // 1. 边缘节点（EdgeNova）— 全站首位推荐
  'jilianyun',       // 2. 极连云（JiLianYun）
  'guangnianti',     // 3. 光年梯（Lightyear）
  'sujie',           // 4. 速界（SpeedWorld）
  'kuaili',          // 5. 快狸（KuaiLi）
  'kexinyun',        // 6. 可信云（Kosing Cloud）
  'yunjiexian',      // 7. 云界线（YunJieXian）
  'dalaoyun',        // 8. 大佬云（DaLaoYun）
  'huanqiuti',       // 9. 环球梯（HuanQiuTi）
  'shandianshu',     // 10. 闪电鼠（ShanDianShu）
  'liulianyun',      // 11. 榴莲云（LiuLianYun）
  'shenxingjiasu',   // 12. 神行加速（ShenXing）
] as const;

export const PRIMARY_RECOMMENDED_BRAND_SLUG = brandRecommendationOrder[0];

export function getBrandOrderIndex(slug: string): number {
  const idx = brandRecommendationOrder.indexOf(
    slug as (typeof brandRecommendationOrder)[number]
  );
  return idx === -1 ? 999 : idx;
}
