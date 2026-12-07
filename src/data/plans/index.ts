import { publishedBrands } from '../brands';
import { getBrandOrderIndex } from '../brands/ranking-config';
import {
  BILLING_PERIOD_LABELS,
  BILLING_PERIOD_ORDER,
  type BillingPeriod,
  type BrandPlan,
  type BrandRecord,
} from '../brands/schema';

export interface FlattenedPlan extends BrandPlan {
  brandId: string;
  brandName: string;
  brandSlug: string;
  brandOrder: number;
  routeType: string;
  promoCode?: string;
  promotionUrl: string;
  verificationStatus: BrandRecord['verificationStatus'];
  lastVerified: string;
  hasOutboundLink: boolean;
}

/**
 * 静态全量套餐视图（严格按 月付 → 季付 → 半年付 → 年付 → 一次性 排序，
 * 同周期内按全站统一品牌顺序排列，边缘节点首位，禁止智能化套餐推荐）
 */
export function getAllPublishedPlans(): FlattenedPlan[] {
  const list: FlattenedPlan[] = [];
  for (const brand of publishedBrands) {
    for (const plan of brand.plans) {
      list.push({
        ...plan,
        brandId: brand.id,
        brandName: brand.name,
        brandSlug: brand.slug,
        brandOrder: brand.displayOrder,
        routeType: brand.routeInformation.type,
        promoCode: brand.promoCode,
        promotionUrl: brand.promotionUrl,
        verificationStatus: brand.verificationStatus,
        lastVerified: brand.lastVerified,
        hasOutboundLink: Boolean(brand.promotionUrl || brand.registrationUrl || brand.officialWebsite),
      });
    }
  }
  return list.sort((a, b) => {
    const periodDiff =
      BILLING_PERIOD_ORDER.indexOf(a.billingPeriod) - BILLING_PERIOD_ORDER.indexOf(b.billingPeriod);
    if (periodDiff !== 0) return periodDiff;
    const brandDiff = getBrandOrderIndex(a.brandSlug) - getBrandOrderIndex(b.brandSlug);
    if (brandDiff !== 0) return brandDiff;
    return (a.priceCny ?? Number.MAX_SAFE_INTEGER) - (b.priceCny ?? Number.MAX_SAFE_INTEGER);
  });
}

export function getPlansGroupedByPeriod(): Record<BillingPeriod, FlattenedPlan[]> {
  const grouped: Record<BillingPeriod, FlattenedPlan[]> = {
    monthly: [],
    quarterly: [],
    semiAnnual: [],
    annual: [],
    oneTime: [],
  };
  for (const plan of getAllPublishedPlans()) {
    grouped[plan.billingPeriod].push(plan);
  }
  return grouped;
}

export { BILLING_PERIOD_LABELS, BILLING_PERIOD_ORDER };
