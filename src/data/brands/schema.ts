export type BillingPeriod = 'monthly' | 'quarterly' | 'semiAnnual' | 'annual' | 'oneTime';

export type VerificationStatus = 'verified' | 'partial' | 'pending' | 'unverified';

export type PromotionStatus = 'none' | 'affiliate' | 'sponsored' | 'pending';

export type RankingCategory = 'stable' | 'cheap' | 'value' | 'monthly' | 'dedicated';

export const BILLING_PERIOD_ORDER: BillingPeriod[] = [
  'monthly',
  'quarterly',
  'semiAnnual',
  'annual',
  'oneTime',
];

export const BILLING_PERIOD_LABELS: Record<BillingPeriod, string> = {
  monthly: '月付套餐',
  quarterly: '季付套餐',
  semiAnnual: '半年付套餐',
  annual: '年付套餐',
  oneTime: '一次性流量包',
};

export const VERIFICATION_LABELS: Record<VerificationStatus, string> = {
  verified: '已核实',
  partial: '部分资料已核验',
  pending: '待核实',
  unverified: '暂无核验记录',
};

export interface BrandPlan {
  id: string;
  name: string;
  billingPeriod: BillingPeriod;
  priceCny: number | null;
  currencyNote?: string;
  trafficGb: number | null;
  trafficLabel: string;
  trafficMultiplier: string;
  deviceLimit: string;
  speedCap: string;
  notes?: string;
}

export interface BrandTierRow {
  name: string;
  traffic: string;
  monthly: string;
  quarterly: string;
  semiAnnual: string;
  annual: string;
  oneTime: string;
  notes: string;
}

export interface BrandSource {
  label: string;
  url?: string;
  checkedAt: string;
}

export interface BrandFaqItem {
  question: string;
  answer: string;
}

export interface BrandRecord {
  id: string;
  name: string;
  englishName: string;
  slug: string;
  logo: string;
  officialWebsite: string;
  registrationUrl: string;
  promotionUrl: string;
  promotionStatus: PromotionStatus;
  displayOrder: number;
  description: string;
  brandPositioning: string;
  plans: BrandPlan[];
  tierRows?: BrandTierRow[];
  price: {
    lowestExplicitMonthlyCny: number | null;
    summary: string;
  };
  billingPeriod: BillingPeriod[];
  traffic: string;
  trafficMultiplier: string;
  nodeRegions: string[];
  nodeCountLabel?: string;
  routeInformation: {
    type: string;
    detail: string;
    isDedicated: boolean;
  };
  protocols: string[];
  clientCompatibility: string[];
  supportedDevices: ('Windows' | 'macOS' | 'iOS' | 'Android' | 'Linux' | 'Router')[];
  deviceLimit: string;
  aiCompatibility: string;
  streamingCompatibility: string;
  refundPolicy: string;
  trialPolicy?: string;
  promoCode?: string;
  promoNote?: string;
  supportChannel?: string;
  hasUniversalSubscription?: boolean;
  hasOneTimePlan?: boolean;
  advantages: string[];
  limitations: string[];
  suitableUsers: string[];
  purchaseNotes: string[];
  faqs: BrandFaqItem[];
  reviewConclusion: string;
  rankingCategories: RankingCategory[];
  dataSources: BrandSource[];
  verificationStatus: VerificationStatus;
  lastVerified: string;
  commercialDisclosure: string;
  isTemplatePreview?: boolean;
}

export function formatMissing(value: string | null | undefined, fallback = '以官网为准'): string {
  if (!value || value.trim() === '') return fallback;
  return value;
}

export function getLowestExplicitMonthlyPrice(brand: BrandRecord): number | null {
  const monthlyPrices = brand.plans
    .filter((p) => p.billingPeriod === 'monthly' && typeof p.priceCny === 'number')
    .map((p) => p.priceCny as number);
  if (monthlyPrices.length === 0) return brand.price.lowestExplicitMonthlyCny;
  return Math.min(...monthlyPrices);
}

export function getMaxMonthlyTrafficGb(brand: BrandRecord): number | null {
  const values = brand.plans
    .filter((p) => p.billingPeriod === 'monthly' && typeof p.trafficGb === 'number')
    .map((p) => p.trafficGb as number);
  if (values.length === 0) return null;
  return Math.max(...values);
}

export function getTransparencyScore(brand: BrandRecord): number {
  let score = 0;
  if (brand.plans.length > 0) score += 20;
  if (brand.price.lowestExplicitMonthlyCny !== null) score += 15;
  if (brand.trafficMultiplier && brand.trafficMultiplier !== '待核实') score += 15;
  if (brand.routeInformation.type && brand.routeInformation.type !== '待核实') score += 15;
  if (brand.protocols.length > 0 && brand.clientCompatibility.length > 0) score += 15;
  if (brand.refundPolicy && brand.refundPolicy !== '待核实') score += 10;
  if (brand.dataSources.length > 0) score += 10;
  return score;
}
