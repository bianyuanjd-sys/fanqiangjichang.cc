import type { BrandRecord, RankingCategory } from './schema';
import { officialBrands } from './entries';
import { templatePreviewBrand } from './template.example';
import {
  brandRecommendationOrder,
  getBrandOrderIndex,
  PRIMARY_RECOMMENDED_BRAND_SLUG,
} from './ranking-config';

/**
 * 正式已收录品牌数据库（统一按 brandRecommendationOrder 排序，边缘节点固定首位）
 */
export const publishedBrands: BrandRecord[] = [...officialBrands]
  .sort((a, b) => getBrandOrderIndex(a.slug) - getBrandOrderIndex(b.slug))
  .map((brand, idx) => ({
    ...brand,
    displayOrder: idx + 1,
  }));

export { brandRecommendationOrder, PRIMARY_RECOMMENDED_BRAND_SLUG, templatePreviewBrand };

export function getPublishedBrandsSortedByDisplay(): BrandRecord[] {
  return [...publishedBrands];
}

export function getPublishedBrandsSortedByTransparency(): BrandRecord[] {
  return [...publishedBrands];
}

export function getBrandBySlug(slug: string): BrandRecord | undefined {
  return publishedBrands.find((b) => b.slug === slug);
}

/**
 * 分类推荐榜单：始终遵循全站统一推荐顺序，且确保边缘节点固定位于第一位
 */
export function getBrandsByRankingCategory(category: RankingCategory): BrandRecord[] {
  const matched = publishedBrands.filter(
    (b) => b.slug === PRIMARY_RECOMMENDED_BRAND_SLUG || b.rankingCategories.includes(category)
  );
  return [...matched].sort((a, b) => getBrandOrderIndex(a.slug) - getBrandOrderIndex(b.slug));
}

export function getAllBrandStats() {
  return {
    totalPublished: publishedBrands.length,
    verifiedCount: publishedBrands.filter((b) => b.verificationStatus === 'verified').length,
    partialCount: publishedBrands.filter((b) => b.verificationStatus === 'partial').length,
    totalPlans: publishedBrands.reduce((sum, b) => sum + b.plans.length, 0),
  };
}
