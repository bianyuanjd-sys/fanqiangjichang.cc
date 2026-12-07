import type { BrandRecord } from './schema';

/**
 * 品牌档案与深度评测模板示例（仅供结构展示，非真实在售机场品牌）
 * --------------------------------------------------------------
 * 本模板不会进入 publishedBrands 列表，也不会出现在首页对比表或搜索引擎索引中。
 * 待正式提供品牌名单、套餐与推广链接后，请参照此结构在 src/data/brands/entries/ 下新建真实品牌文件。
 */
export const templatePreviewBrand: BrandRecord = {
  id: 'template-preview',
  name: '【模板示例】品牌档案标准样板',
  englishName: 'Brand Archive Schema Preview',
  slug: 'template-preview',
  logo: '',
  officialWebsite: '',
  registrationUrl: '',
  promotionUrl: '',
  promotionStatus: 'pending',
  displayOrder: 999,
  description:
    '本页面为墙外机场（QIANGWAI AIRPORT）品牌独立档案与深度评测标准模板，用于展示正式品牌录入后的完整信息结构、套餐分列方式、商业披露与核验机制。本页面不对应任何真实在售机场服务，不提供注册或推广链接。',
  brandPositioning: '模板演示｜正式品牌录入后将在此明确标注其线路定位、目标人群与价格带',
  plans: [
    {
      id: 'tpl-monthly',
      name: '示例月付档位（待录入真实套餐名）',
      billingPeriod: 'monthly',
      priceCny: null,
      trafficGb: null,
      trafficLabel: '待核实（录入后显示真实 GB 数）',
      trafficMultiplier: '待核实',
      deviceLimit: '待核实',
      speedCap: '待核实',
      notes: '月付档位仅记录真实月付标价，严禁使用年付折算月均价。',
    },
    {
      id: 'tpl-quarterly',
      name: '示例季付档位（待录入）',
      billingPeriod: 'quarterly',
      priceCny: null,
      trafficGb: null,
      trafficLabel: '待核实',
      trafficMultiplier: '待核实',
      deviceLimit: '待核实',
      speedCap: '待核实',
    },
    {
      id: 'tpl-semiannual',
      name: '示例半年付档位（待录入）',
      billingPeriod: 'semiAnnual',
      priceCny: null,
      trafficGb: null,
      trafficLabel: '待核实',
      trafficMultiplier: '待核实',
      deviceLimit: '待核实',
      speedCap: '待核实',
    },
    {
      id: 'tpl-annual',
      name: '示例年付档位（待录入）',
      billingPeriod: 'annual',
      priceCny: null,
      trafficGb: null,
      trafficLabel: '待核实',
      trafficMultiplier: '待核实',
      deviceLimit: '待核实',
      speedCap: '待核实',
    },
    {
      id: 'tpl-onetime',
      name: '示例一次性流量包（待录入）',
      billingPeriod: 'oneTime',
      priceCny: null,
      trafficGb: null,
      trafficLabel: '待核实',
      trafficMultiplier: '待核实',
      deviceLimit: '待核实',
      speedCap: '待核实',
      notes: '标注是否不限时、是否要求有效期内续费等附加条件。',
    },
  ],
  price: {
    lowestExplicitMonthlyCny: null,
    summary: '待核实（正式品牌录入后自动汇总最低明确月付价与周期范围）',
  },
  billingPeriod: ['monthly', 'quarterly', 'semiAnnual', 'annual', 'oneTime'],
  traffic: '待核实',
  trafficMultiplier: '待核实（例如：常规节点 1x，特殊专线 2x，或未公开）',
  nodeRegions: ['待核实（正式录入后列明香港、日本、新加坡、美国、台湾等地区）'],
  routeInformation: {
    type: '待核实',
    detail: '正式录入后将区分商家宣称线路与可核验依据（如入口归属、中转/专线架构说明），不将宣传语直接当作实测结论。',
    isDedicated: false,
  },
  protocols: ['待核实（如 Shadowsocks / Trojan / VLESS / Hysteria2）'],
  clientCompatibility: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box'],
  supportedDevices: ['Windows', 'macOS', 'iOS', 'Android'],
  deviceLimit: '待核实（区分“限制在线 IP 数”与“不限设备但禁止共享”）',
  aiCompatibility: '待核实（正式录入后记录对 ChatGPT / Claude / Gemini 等 AI 服务的节点支持说明与实测日期）',
  streamingCompatibility: '待核实（正式录入后记录 Netflix / YouTube / Disney+ 解锁情况并注明非永久保证）',
  refundPolicy: '待核实（明确记录是否支持试用、是否支持退款、退款门槛与手续费条款）',
  advantages: [
    '结构化展示已核验的套餐、线路、协议与退款条款，减少信息不对称。',
    '所有价格均由统一数据库驱动，更新一次全站同步，杜绝多处价格不一致。',
  ],
  limitations: [
    '本页为数据结构与版面模板示例，尚未绑定真实商业品牌。',
    '在缺乏统一时段与本地网络环境的实测前，不提供虚构测速排名。',
  ],
  suitableUsers: [
    '用于站长与编辑审核品牌档案的 20 项完整字段结构。',
    '正式品牌接入后，将在此精准列出对应预算与使用场景的适用人群。',
  ],
  purchaseNotes: [
    '首次购买任何机场服务，优先选择月付或短期套餐进行实际网络环境验证。',
    '付款前务必核对流量倍率规则、设备数限制与退款条款，避免仅看宣传标语下单。',
    '确认本地常用客户端（如 Clash Verge Rev、Shadowrocket、sing-box）支持该品牌的订阅格式与协议。',
  ],
  faqs: [
    {
      question: '为什么当前页面显示“待核实”且没有注册链接？',
      answer:
        '根据墙外机场（QIANGWAI AIRPORT）的编辑与数据诚信准则，在尚未获得正式品牌名单、公开套餐资料与准确官方/推广链接前，绝不编造价格、Logo 或虚构外链。',
    },
    {
      question: '正式品牌录入后，推广顺序会影响客观评分吗？',
      answer:
        '不会。本站将商业展示顺序（displayOrder）与资料透明完整度、用户手动筛选排序严格分离，所有推广链接均会清晰标注商业关系披露。',
    },
  ],
  reviewConclusion:
    '待正式品牌名单与真实资料录入后，本模块将基于公开套餐透明度、线路资料核验情况、客户端兼容性、退款条款与局限性给出客观、克制的深度评测总结（3500–6000 字标准）。',
  rankingCategories: [],
  dataSources: [
    {
      label: '墙外机场品牌数据库规范（docs/brands/data-schema.md）',
      checkedAt: '2026-12-06',
    },
  ],
  verificationStatus: 'pending',
  lastVerified: '2026-12-06',
  commercialDisclosure:
    '本页面为品牌独立档案标准模板，不含商业推广链接。正式品牌上线后，若包含推广注册链接，将在此明确披露商业合作关系。',
  isTemplatePreview: true,
};
