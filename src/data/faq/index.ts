export type FaqCategoryId =
  | 'basics'
  | 'buying'
  | 'pricing'
  | 'reviews'
  | 'ssr'
  | 'clash'
  | 'shadowrocket'
  | 'routes'
  | 'troubleshooting';

export interface FaqCategory {
  id: FaqCategoryId;
  label: string;
  description: string;
}

export interface FaqEntry {
  id: string;
  category: FaqCategoryId;
  question: string;
  answer: string;
  hot?: boolean;
  relatedHref?: string;
  relatedLabel?: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  { id: 'basics', label: '机场基础问题', description: '机场定义、订阅本质、与传统 VPN 的差异' },
  { id: 'buying', label: '机场购买问题', description: '选型原则、短周期试错、跑路预警与付款核查' },
  { id: 'pricing', label: '套餐价格问题', description: '月付/年付差异、流量倍率、一次性流量包与退款' },
  { id: 'reviews', label: '品牌评测问题', description: '测速局限、透明度标准、商业披露与排序规则' },
  { id: 'ssr', label: 'SSR 订阅问题', description: 'SSR 协议现状、兼容客户端与迁移建议' },
  { id: 'clash', label: 'Clash 客户端问题', description: 'Clash Verge Rev、Mihomo 内核、TUN 与系统代理' },
  { id: 'shadowrocket', label: 'Shadowrocket 问题', description: 'iOS 小火箭订阅导入、规则分流与节点测速' },
  { id: 'routes', label: '线路与协议问题', description: 'IEPL/IPLC、CN2 GIA、VLESS REALITY 与 Hysteria2' },
  { id: 'troubleshooting', label: '网络故障问题', description: '超时断流、订阅更新失败、DNS 泄漏与晚高峰卡顿' },
];

export const FAQ_ITEMS: FaqEntry[] = [
  // 1. 机场基础问题 (10)
  {
    id: 'b-01',
    category: 'basics',
    hot: true,
    question: '什么是“机场服务”？为什么叫“机场”？',
    answer:
      '“机场”是中文网络社区对基于 Shadowsocks、Trojan、VLESS、Hysteria2 等开源代理协议提供跨境节点订阅服务的统称。早期因 Shadowsocks 客户端图标是一架纸飞机，提供大量代理节点的服务商便被形象地称为“机场”。',
    relatedHref: '/recommend/',
    relatedLabel: '阅读机场推荐与基础选购指南',
  },
  {
    id: 'b-02',
    category: 'basics',
    hot: true,
    question: '机场代理服务与传统商业 VPN 有什么核心区别？',
    answer:
      '传统商业 VPN 多使用自研封闭客户端与 OpenVPN/WireGuard 协议，在复杂网络环境下易受特征识别；机场通常提供标准订阅链接，用户可自由搭配 Clash Verge Rev、Shadowrocket、sing-box 等第三方开源客户端，并灵活配置国内外分流规则。',
    relatedHref: '/knowledge/proxy-protocols-comparison/',
    relatedLabel: '查看代理协议深度对比',
  },
  {
    id: 'b-03',
    category: 'basics',
    question: '使用机场服务必须自己搭建服务器吗？',
    answer:
      '不需要。机场服务商已统一维护服务器节点、中转线路与订阅面板，用户只需在兼容的客户端中导入订阅地址即可选择节点使用。',
  },
  {
    id: 'b-04',
    category: 'basics',
    question: '什么是“机场订阅链接”？它包含哪些信息？',
    answer:
      '订阅链接是一条由机场面板生成的专属 HTTPS URL，内部返回经过编码的节点列表（服务器地址、端口、加密方式、密码/UUID）及流量到期信息。客户端定期拉取该链接即可自动同步最新节点变更。',
    relatedHref: '/knowledge/subscription-import-and-update/',
    relatedLabel: '了解订阅原理与更新机制',
  },
  {
    id: 'b-05',
    category: 'basics',
    question: '订阅链接泄露给他人会有什么风险？',
    answer:
      '任何拿到你订阅链接的人都可以直接导入并消耗你的套餐流量，甚至触发商家的“多 IP/设备超限”风控导致账号封禁。如怀疑泄露，应立即在机场后台重置订阅链接并更新所有设备配置。',
  },
  {
    id: 'b-06',
    category: 'basics',
    question: '“节点地区”与实际 IP 归属地一定一致吗？',
    answer:
      '不一定。部分节点的机房位于香港或新加坡，但通过广播 IP 或 DNS 解锁技术呈现其他地区属性；具体访问流媒体或 AI 服务时，需以出口 IP 实际信誉与服务商风控策略为准。',
  },
  {
    id: 'b-07',
    category: 'basics',
    question: '同一个机场账号可以在手机和电脑上同时使用吗？',
    answer:
      '多数机场支持多设备同时使用，但部分低价套餐会限制“同时在线设备数”或“同时在线 IP 数”（例如限 2–3 台）。购买前应核对套餐页的设备数条款。',
  },
  {
    id: 'b-08',
    category: 'basics',
    question: '什么是“规则模式（Rule）”和“全局模式（Global）”？',
    answer:
      '规则模式会根据分流列表让国内网站直连、海外受限站点走代理，兼顾速度与流量节省；全局模式会将几乎所有流量经代理节点转发，适合排查分流异常，但会明显增加国内访问延迟并多消耗套餐流量。',
  },
  {
    id: 'b-09',
    category: 'basics',
    question: '使用机场会影响国内微信、网银或淘宝的访问速度吗？',
    answer:
      '在正确配置分流规则（Rule 模式）的前提下，国内域名与国内 IP 段会直接走本地宽带（DIRECT），正常情况下不会影响国内应用速度。如出现变慢，通常是因为误开了全局模式或分流规则库过旧。',
  },
  {
    id: 'b-10',
    category: 'basics',
    question: '机场服务商能看到我访问的 HTTPS 网页具体内容吗？',
    answer:
      '对于采用标准 TLS/HTTPS 加密的网站，机场节点服务器无法解密你的网页正文、密码或聊天内容，但可以看到你连接的目标域名（SNI）与访问时间、流量大小。涉及敏感操作务必确认网站启用了 HTTPS。',
  },

  // 2. 机场购买问题 (10)
  {
    id: 'buy-01',
    category: 'buying',
    hot: true,
    question: '新手第一次购买机场，最重要的第一条原则是什么？',
    answer:
      '坚持“短周期试错，优先月付”。即使某家机场年付折扣很大，也应先买一个月或小流量档位，在自己常用的宽带（电信/联通/移动）与晚高峰时段实测 1–2 周，确认稳定后再决定是否续费。',
    relatedHref: '/guides/beginner-buying-checklist/',
    relatedLabel: '查看付款前 10 项检查清单',
  },
  {
    id: 'buy-02',
    category: 'buying',
    hot: true,
    question: '付款前必须核对哪几项核心条款？',
    answer:
      '至少核对 5 项：明确月付价与到期重置日、节点流量倍率规则、同时在线设备限制、支持的协议与客户端格式、以及是否支持退款或试用。',
    relatedHref: '/guides/beginner-buying-checklist/',
    relatedLabel: '阅读完整购买核查清单',
  },
  {
    id: 'buy-03',
    category: 'buying',
    question: '如何识别高风险或容易“跑路”的机场？',
    answer:
      '典型预警信号包括：仅卖年付/永久套餐不提供月付、用极低价格承诺“无限流量+全专线”、官网条款缺失、工单长期无人回复、以及频繁更换域名且不维护公告渠道。',
    relatedHref: '/guides/reliable-airport-guide/',
    relatedLabel: '查看靠谱机场避坑指南',
  },
  {
    id: 'buy-04',
    category: 'buying',
    question: '为什么不建议新手购买“永久套餐”或“无限流量”？',
    answer:
      '跨境带宽与专线服务器是持续按月计费的高成本资源。“永久”违背基本成本逻辑，往往意味着极高的跑路风险或严重超售；而“无限流量”通常会伴随严苛的限速、审计或高峰期不可用。',
  },
  {
    id: 'buy-05',
    category: 'buying',
    question: '应该同时备两家机场吗？',
    answer:
      '对于重度远程办公、开发者或需要长期稳定外网的用户，建议“主用月付/季付机场 + 备用一次性不限时流量包”，在主用线路维护或特殊时期波动时能无缝切换。',
  },
  {
    id: 'buy-06',
    category: 'buying',
    question: '注册机场账号时可以用常用个人邮箱吗？',
    answer:
      '更建议使用独立的邮箱账号（例如专门用于订阅服务的邮箱）并设置独立高强度密码，避免与其他重要金融或社交账号撞库。',
  },
  {
    id: 'buy-07',
    category: 'buying',
    question: '为什么有些机场只支持特定客户端？购买前怎么确认？',
    answer:
      '不同机场使用的代理协议不同（如部分机场已转向 VLESS REALITY 或 Hysteria2，老版本 Clash 无法识别）。下单前应在套餐说明或知识库确认是否提供通用订阅及支持的内核版本。',
  },
  {
    id: 'buy-08',
    category: 'buying',
    question: '机场官网打不开是不是就代表跑路了？',
    answer:
      '不一定。机场主域名常因网络策略被屏蔽，正规运营的服务商通常会维护多个防失联发布页或公告频道。但如果所有节点同时失联且官方渠道长期失声，则需高度警惕。',
  },
  {
    id: 'buy-09',
    category: 'buying',
    question: '需要访问 ChatGPT、Claude 或 Gemini，买机场时要注意什么？',
    answer:
      'AI 平台对机房 IP 信誉要求较高。购买前需核实该机场是否明确说明支持对应 AI 节点（通常为美国、日本、新加坡或台湾等非受限地区原生/纯净出口），且需知晓解锁状态可能随平台风控动态变化。',
  },
  {
    id: 'buy-10',
    category: 'buying',
    question: '海外留学或短期出差用户适合买机场吗？',
    answer:
      '如果你身处海外且需要访问国内受限影音资源，你需要的是“回国线路”而非普通出境机场；如果是在国内出差或临时查阅外网资料，一次性小流量包通常比按月扣费更划算。',
  },

  // 3. 套餐价格问题 (9)
  {
    id: 'p-01',
    category: 'pricing',
    hot: true,
    question: '为什么很多网站标“9 元/月”，点进去却只能买年付？',
    answer:
      '这是行业常见的“年付折算月均价”营销写法：将 108 元年付除以 12 写成 9 元/月。本站严格禁止这种混淆做法，全站对比表仅统计“明确月付标价”，并将月付、季付、半年付、年付、一次性分开列示。',
    relatedHref: '/plans/',
    relatedLabel: '查看静态分列套餐价格对比',
  },
  {
    id: 'p-02',
    category: 'pricing',
    hot: true,
    question: '什么是“流量倍率”？1.5x 和 2x 倍率会怎样影响实际流量？',
    answer:
      '流量倍率指节点消耗套餐额度的计算系数。例如你通过 2x 倍率节点下载 1GB 文件，后台会扣除 2GB 套餐流量；若套餐标称 100GB 但常用专线节点均为 2x 倍率，实际有效可用流量只有 50GB。',
    relatedHref: '/guides/traffic-multiplier-and-billing-guide/',
    relatedLabel: '阅读流量倍率与套餐成本解析',
  },
  {
    id: 'p-03',
    category: 'pricing',
    question: '一次性流量包（按量付费）适合哪些用户？',
    answer:
      '适合月均使用量低于 20–30GB 的轻度用户（主要查资料、收发邮件、偶尔用 AI），或作为主力机场的备用线路。购买前需确认是否真正“不限时”以及有无有效期附加条款。',
  },
  {
    id: 'p-04',
    category: 'pricing',
    question: '月付套餐的流量月底没用完会结转到下个月吗？',
    answer:
      '绝大多数周期套餐（月付/季付/年付）每月按账单日或自然月 1 日重置流量，未用完的当月流量不会结转。需要跨月累积使用请优先看一次性流量包。',
  },
  {
    id: 'p-05',
    category: 'pricing',
    question: '便宜机场（10–15 元/月）和中高价位专线机场（30–60 元/月）差在哪里？',
    answer:
      '核心差异在底层带宽采购成本与晚高峰冗余度。低价机场多采用公网直连、单线中转或高超售倍率，白天尚可但晚高峰易丢包；中高价位专线机场采购 IEPL/IPLC 等跨境传输链路，晚高峰延迟抖动通常更可控。',
    relatedHref: '/ranking/cheap/',
    relatedLabel: '查看便宜机场与风险核查',
  },
  {
    id: 'p-06',
    category: 'pricing',
    question: '套餐里标注的“速率限制（如 200Mbps）”意味着我一定能跑满吗？',
    answer:
      '不是。速率限制仅表示单账号最高封顶带宽，实际速度还受你本地宽带带宽、运营商晚高峰拥堵、Wi-Fi 损耗以及节点当前负载人数影响。',
  },
  {
    id: 'p-07',
    category: 'pricing',
    question: '机场套餐一般支持无理由退款吗？',
    answer:
      '大部分机场因虚拟商品与流量不可逆特性，不支持无理由全额退款；少数服务商提供“24 小时内且流量使用低于 1–5GB 可退”或折算退至余额。下单前务必查看退款政策字段。',
  },
  {
    id: 'p-08',
    category: 'pricing',
    question: '续费时价格会上涨吗？优惠码是一次性还是循环有效？',
    answer:
      '多数促销优惠码仅限首单（一次性折扣），续费按原价计算；少数标注“循环折扣”的码才会在续费时生效。建议以无优惠码的常规标价作为长期预算基准。',
  },
  {
    id: 'p-09',
    category: 'pricing',
    question: '为什么有些机场标价是港币或美元，实际付款金额略高？',
    answer:
      '跨境支付通道通常会叠加实时汇率换算与 2%–5% 的支付网关手续费，最终应付金额应以结算确认页显示的实付金额为准。',
  },

  // 4. 品牌评测问题 (8)
  {
    id: 'r-01',
    category: 'reviews',
    hot: true,
    question: '墙外机场 的排行榜是按商业推广费排名的吗？',
    answer:
      '不是。本站将商业展示顺序与客观资料透明度、用户手动筛选排序严格分开。排行榜依据资料完整度、套餐价格透明度、线路资料公开程度、客户端兼容与售后条款清晰度等可核验维度建立。',
    relatedHref: '/review-methodology/',
    relatedLabel: '查看完整评测与排名方法',
  },
  {
    id: 'r-02',
    category: 'reviews',
    question: '为什么你们不放一堆“晚高峰 500Mbps”的测速截图？',
    answer:
      '单一时间点、单一本地宽带的静态测速截图极具误导性且极易过时。在没有统一多运营商、多时段持续监测条件前，本站绝不虚构速度排名或搬运过时测速图。',
    relatedHref: '/guides/high-speed-airport-criteria/',
    relatedLabel: '了解测速陷阱与高速判断方法',
  },
  {
    id: 'r-03',
    category: 'reviews',
    question: '为什么目前对比表和品牌库里显示“待核实”或暂未展示品牌？',
    answer:
      '本站坚持不复用他人数据库、不编造套餐价格与推广链接的原则。在正式品牌名单与公开资料完成逐项核验并录入前，系统保持空置或标注“待核实”，宁缺毋滥。',
  },
  {
    id: 'r-04',
    category: 'reviews',
    question: '看到“资料透明度指标”是什么意思？',
    answer:
      '它衡量一家机场在公开渠道是否清晰披露了明确月付价、流量倍率、线路架构、支持协议、客户端要求与退款条款。透明度越高，用户踩到隐藏条款的概率越低。',
  },
  {
    id: 'r-05',
    category: 'reviews',
    question: '如果品牌改价或修改了流量倍率，本站多久会更新？',
    answer:
      '本站全站页面统一读取单一品牌数据库（src/data/brands/），一旦核实价格或条款变动，更新一处即可全站同步生效，并在品牌档案页注明最新核验日期。',
  },
  {
    id: 'r-06',
    category: 'reviews',
    question: '推广链接会影响我购买的价格吗？',
    answer:
      '正式品牌配置推广链接后，通常不会增加用户的购买成本，部分情况反而会附带官方公开优惠码。无论是否包含推广关系，本站都会在页面显著位置予以披露。',
    relatedHref: '/disclosure/',
    relatedLabel: '查看商业推广披露政策',
  },
  {
    id: 'r-07',
    category: 'reviews',
    question: '品牌档案里的“商家宣称”和“核验记录”有什么区别？',
    answer:
      '“商家宣称”是服务商官网自行标注的线路或解锁宣传语；“核验记录”是编辑部实际查验公开条款、协议特征与订阅结构后的客观归档。本站坚持事实与宣传分离。',
  },
  {
    id: 'r-08',
    category: 'reviews',
    question: '如果我发现某家机场信息有误或已经停止运营，怎么反馈？',
    answer:
      '可以通过本站“联系我们”页面提供的纠错渠道提交品牌名称、变更详情与截图/时间依据，编辑部复核后会更新数据库状态。',
    relatedHref: '/contact/',
    relatedLabel: '前往联系与纠错页面',
  },

  // 5. SSR 订阅问题 (8)
  {
    id: 'ssr-01',
    category: 'ssr',
    question: 'SSR（ShadowsocksR）协议现在还有机场在使用吗？',
    answer:
      '极少数老牌机场或兼容旧路由器的线路仍保留 SSR，但行业主流已迁移至 Shadowsocks 2022、Trojan、VLESS REALITY 与 Hysteria2。新购机场不建议再以 SSR 为首选协议。',
    relatedHref: '/knowledge/ssr-protocol-and-subscription/',
    relatedLabel: '阅读 SSR 协议与订阅迁移说明',
  },
  {
    id: 'ssr-02',
    category: 'ssr',
    question: 'SSR 订阅链接可以直接导入 Clash Verge Rev 吗？',
    answer:
      '原生 SSR 订阅通常是 Base64 编码的 `ssr://` 节点列表，不能直接作为 Clash YAML 配置导入。你需要查看机场后台是否提供 Clash 专用订阅，或使用合规自建的订阅转换工具转换。',
  },
  {
    id: 'ssr-03',
    category: 'ssr',
    question: '为什么不建议在网上随便搜索免费的“在线订阅转换网站”？',
    answer:
      '将包含你个人密钥的订阅链接粘贴到不明第三方转换站，等同于把订阅密钥明文交给对方，存在订阅被盗刷流量的风险。优先使用机场原生多格式订阅或本地自建转换服务。',
    relatedHref: '/knowledge/subscription-import-and-update/',
    relatedLabel: '查看订阅转换安全说明',
  },
  {
    id: 'ssr-04',
    category: 'ssr',
    question: 'Shadowsocks（SS）和 ShadowsocksR（SSR）有什么区别？',
    answer:
      'SSR 是早期基于 SS 衍生的分支，增加了协议插件与混淆参数；但 SSR 原项目早已停止维护多年，而现代 Shadowsocks（含 AEAD / SS-2022）及 Mihomo/sing-box 生态持续迭代，安全性与性能更优。',
  },
  {
    id: 'ssr-05',
    category: 'ssr',
    question: 'iOS 上还能使用 SSR 订阅吗？',
    answer:
      'Shadowrocket（小火箭）等老牌 iOS 客户端仍向后兼容部分 SSR 节点，但考虑到稳定性与抗干扰能力，如机场同时提供 Trojan 或 VLESS 订阅，建议直接切换至新协议。',
  },
  {
    id: 'ssr-06',
    category: 'ssr',
    question: '旧版 Windows SSR 客户端（小飞机）还能安全使用吗？',
    answer:
      '不建议继续使用多年未更新的旧版 SSR 客户端，不仅缺乏现代加密算法支持，且在非官方渠道下载的打包版本存在被植入恶意程序的风险。',
  },
  {
    id: 'ssr-07',
    category: 'ssr',
    question: 'SSR 订阅更新失败显示“无法解析服务器”怎么办？',
    answer:
      '先检查订阅地址是否已过期或被机场更换，再确认本地是否开启了旧代理导致死循环。可暂时关闭系统代理，在浏览器测试订阅域名是否可达，或前往机场后台复制最新订阅地址。',
  },
  {
    id: 'ssr-08',
    category: 'ssr',
    question: '从 SSR 迁移到 Mihomo / sing-box 需要重新买机场吗？',
    answer:
      '通常不需要。先登录当前机场用户中心，查看是否已经提供 Clash / Mihomo 或 sing-box 订阅链接；只有当老机场仅支持 SSR 且完全不升级协议时，才需要考虑更换服务商。',
  },

  // 6. Clash 客户端问题 (9)
  {
    id: 'c-01',
    category: 'clash',
    hot: true,
    question: '原版 Clash for Windows 停更后，现在桌面端应该用什么？',
    answer:
      '目前主流开源替代方案是 Clash Verge Rev（基于 Mihomo / Clash Meta 内核），支持 Windows、macOS 与 Linux，原生兼容 VLESS REALITY、Hysteria2、Trojan 等现代协议。',
    relatedHref: '/knowledge/clash-verge-rev-guide/',
    relatedLabel: '阅读 Clash Verge Rev 完整教程',
  },
  {
    id: 'c-02',
    category: 'clash',
    hot: true,
    question: 'Clash 里的“系统代理（System Proxy）”和“TUN 模式”有什么区别？',
    answer:
      '系统代理只接管遵循操作系统代理设置的浏览器和部分桌面软件；TUN 模式会创建虚拟网卡，在网络层接管几乎所有应用（含终端 CLI、游戏、不走系统代理的软件）。日常网页浏览开系统代理即可，开发或全应用代理再开 TUN。',
    relatedHref: '/knowledge/clash-verge-rev-guide/',
    relatedLabel: '查看 TUN 与系统代理配置对比',
  },
  {
    id: 'c-03',
    category: 'clash',
    question: '为什么在 Clash Verge Rev 中开启 TUN 模式提示权限不足？',
    answer:
      'TUN 模式需要创建系统级虚拟网卡。Windows 需安装并启用 Service Mode（服务模式）或以管理员身份运行；macOS 需在弹窗中输入本机密码授权核心提权。',
  },
  {
    id: 'c-04',
    category: 'clash',
    question: 'Mihomo 内核和 Clash Meta 是同一个东西吗？',
    answer:
      '是的。Clash Meta 在 2023 年底之后更名为 Mihomo 继续维护，是目前 Clash Verge Rev、Clash Nyanpasu 等客户端默认采用的开源代理内核。',
    relatedHref: '/knowledge/sing-box-mihomo-core-guide/',
    relatedLabel: '查看 Mihomo 与 sing-box 内核对比',
  },
  {
    id: 'c-05',
    category: 'clash',
    question: 'Clash 导入订阅提示 YAML 解析错误或不支持的协议怎么办？',
    answer:
      '最常见原因是导入了非 Clash 格式的订阅（如 Base64 通用订阅），或者内核版本过旧不支持 Hysteria2/VLESS。请确认复制的是“Clash/Mihomo 订阅”并升级到最新版 Clash Verge Rev。',
  },
  {
    id: 'c-06',
    category: 'clash',
    question: 'Clash 里的节点延迟显示数字很小，为什么实际打开网页还是很慢？',
    answer:
      '客户端测速默认只测单次 HTTP 握手延迟（URL-Test），不代表实际下载带宽和晚高峰丢包率。中转节点的延迟测的是本地到国内入口再到出口的响应时间，带宽受限或超售时依然会卡顿。',
  },
  {
    id: 'c-07',
    category: 'clash',
    question: 'Windows 退出 Clash 后浏览器彻底打不开任何网页怎么恢复？',
    answer:
      '这是因为异常退出前没有自动关闭 Windows 系统代理，导致系统仍把流量发往已关闭的本地 7897 端口。打开 Windows 设置 → 网络和 Internet → 代理 → 关闭“使用代理服务器”即可恢复。',
    relatedHref: '/knowledge/client-troubleshooting-guide/',
    relatedLabel: '查看客户端系统排错指南',
  },
  {
    id: 'c-08',
    category: 'clash',
    question: 'macOS 上除了 Clash Verge Rev，还有哪些常用客户端？',
    answer:
      '常见开源选择包括 Clash Verge Rev、sing-box 官方客户端与 Mihomo Party；商业付费端则有 Surge、Stash、ClashX Pro（历史版本）等，按预算与规则定制需求选择即可。',
  },
  {
    id: 'c-09',
    category: 'clash',
    question: 'Clash 的订阅更新频率设置多久比较合适？',
    answer:
      '常规建议设为 24 小时自动更新一次，既能及时同步机场新增或更换的节点，又不会频繁请求订阅接口触发面板限流。',
  },

  // 7. Shadowrocket 问题 (8)
  {
    id: 'sr-01',
    category: 'shadowrocket',
    hot: true,
    question: 'iOS 上如何下载正版 Shadowrocket（小火箭）？',
    answer:
      'Shadowrocket 仅在海外地区 App Store 上架（如美区、港区），属于一次性付费买断应用。需使用本人合规注册的海外 Apple ID 登录 App Store 搜索“Shadowrocket”认准开发者 Shadow Launch Technology 下载，切勿登录来源不明的共享账号开启 iCloud。',
    relatedHref: '/knowledge/shadowrocket-ios-guide/',
    relatedLabel: '阅读 Shadowrocket iOS 完整教程',
  },
  {
    id: 'sr-02',
    category: 'shadowrocket',
    question: 'Shadowrocket 导入订阅后，全局路由选“配置”还是“代理”？',
    answer:
      '日常使用务必选择“配置（Config）”，这样才会按分流规则让国内直连、国外走代理；选择“代理（Proxy）”相当于全局模式，会导致国内 App 变慢并浪费流量。',
  },
  {
    id: 'sr-03',
    category: 'shadowrocket',
    question: 'Shadowrocket 的“连通性测试”超时，但节点其实能用是怎么回事？',
    answer:
      '小火箭默认的连通性测试地址若在当前节点或本地 DNS 下响应慢，可能显示超时。可在设置 → 延迟测试方法中切换为“CONNECT”或更换测试 URL，并以实际访问网页为准。',
  },
  {
    id: 'sr-04',
    category: 'shadowrocket',
    question: 'Shadowrocket 怎么开启自动更新订阅？',
    answer:
      '打开 Shadowrocket → 设置 → 订阅 → 开启“打开时更新”和“自动后台更新”，这样每次打开应用或间隔周期都会自动拉取机场最新节点列表。',
  },
  {
    id: 'sr-05',
    category: 'shadowrocket',
    question: '在 iPhone 上用 Shadowrocket 开启代理后，耗电明显变快正常吗？',
    answer:
      '正常情况下 Shadowrocket 后台耗电极低。如果突然异常发热或耗电，通常是某个 App 在不断重试被拦截的域名连接、或启用了高开销的抓包/日志调试功能，建议关闭 HTTPS 解密与多余日志。',
  },
  {
    id: 'sr-06',
    category: 'shadowrocket',
    question: 'Shadowrocket 支持 VLESS REALITY 和 Hysteria2 吗？',
    answer:
      '支持。只要在 App Store 将 Shadowrocket 更新至较新版本，即可原生解析并连接 VLESS REALITY、Hysteria2、Trojan、Shadowsocks 等主流协议。',
  },
  {
    id: 'sr-07',
    category: 'shadowrocket',
    question: '小火箭如何单独给某一个 App 或网站设置直连/指定节点？',
    answer:
      '在底部“配置”页点击当前使用的规则文件 → 编辑配置 → 规则 → 添加规则（按 DOMAIN-SUFFIX 填写目标域名，策略选 DIRECT 或对应节点/策略组），保存后重连即可生效。',
  },
  {
    id: 'sr-08',
    category: 'shadowrocket',
    question: 'Android 手机可以安装 Shadowrocket 吗？',
    answer:
      '不可以。Shadowrocket 是 iOS / iPadOS / macOS (Apple Silicon) 专属应用，网上所谓“安卓版小火箭”均非官方出品。Android 端请使用 Clash Meta for Android、FlClash、v2rayNG 或 sing-box。',
  },

  // 8. 线路与协议问题 (9)
  {
    id: 'rt-01',
    category: 'routes',
    hot: true,
    question: 'IEPL 和 IPLC 专线到底有什么区别？',
    answer:
      'IPLC（国际私用出租线路）基于传统 SDH/TDM 物理通道，点对点独享感强但扩展成本极高；IEPL（国际以太网专线）基于以太网/MPLS 架构，同样不经过公网国际出口拥堵段，弹性带宽与性价比更高，目前多数中高端专线机场采用 IEPL。',
    relatedHref: '/knowledge/airport-route-types-explained/',
    relatedLabel: '查看 IEPL/IPLC/CN2 GIA 线路全解',
  },
  {
    id: 'rt-02',
    category: 'routes',
    question: '中转机场和直连机场有什么区别？',
    answer:
      '直连机场由你的本地宽带直接跨公网连接海外落地机，晚高峰极易受国际出口拥堵影响；中转机场先让你连入国内 BGP/多线入口服务器，再由入口转发至海外落地，能显著降低跨网丢包与延迟抖动。',
  },
  {
    id: 'rt-03',
    category: 'routes',
    question: 'CN2 GIA 是什么线路？和专线相比哪个更稳？',
    answer:
      'CN2 GIA 是中国电信最高等级的公网精品优化回国/出境路由（AS4809），抗拥堵能力远强于普通 163 骨干网；但它仍属于公网路由，受公网波动与审查策略影响大于封闭传输的 IEPL/IPLC 专线。',
  },
  {
    id: 'rt-04',
    category: 'routes',
    question: '什么是 BGP 入口？为什么中转机场都强调三网 BGP？',
    answer:
      'BGP（边界网关协议）多线机房同时接入电信、联通、移动等运营商线路，能自动为不同宽带用户分配最优接入路径，避免出现“电信快但移动丢包严重”的跨网瓶颈。',
  },
  {
    id: 'rt-05',
    category: 'routes',
    hot: true,
    question: 'VLESS REALITY、Trojan 和 Hysteria2 该怎么选？',
    answer:
      'VLESS REALITY 与 Trojan 均基于 TCP+TLS 伪装，兼容性强且不易被运营商 UDP 限速；Hysteria2 基于 QUIC/UDP 拥塞控制，在弱网高丢包环境下提速明显，但部分地区运营商会对大流量 UDP 限速（QoS）。',
    relatedHref: '/knowledge/proxy-protocols-comparison/',
    relatedLabel: '阅读五大主流代理协议深度对比',
  },
  {
    id: 'rt-06',
    category: 'routes',
    question: '什么是“落地机（Landing Server）”？',
    answer:
      '在中转或专线架构中，真正向目标网站发起请求并决定出口 IP 归属地的海外服务器称为落地机。你的 ChatGPT 或流媒体解锁能力主要由落地机 IP 决定，而速度稳定性由入口+中转/专线决定。',
  },
  {
    id: 'rt-07',
    category: 'routes',
    question: '为什么同样是香港节点，有的延迟 35ms，有的要 180ms？',
    answer:
      '35ms 通常代表华南/华东经优化中转或专线直达香港；180ms 往往意味着路线绕行了美国、日本或欧洲（绕路公网），或者本地宽带到入口本身存在跨省高延迟。',
  },
  {
    id: 'rt-08',
    category: 'routes',
    question: 'Hysteria2 为什么有时白天很快、晚上却突然断流？',
    answer:
      'Hysteria2 走 UDP 协议，部分省份宽带运营商在晚高峰会对持续高占用的 UDP 流量施加 QoS 限速或丢包策略。遇到此类情况可优先切换至 TCP 类协议节点（如 Shadowsocks / Trojan / VLESS）。',
  },
  {
    id: 'rt-09',
    category: 'routes',
    question: '普通用户如何判断一家机场宣传的“全专线”是不是真的？',
    answer:
      '单靠商家文案无法轻信，可综合核查价格带（真专线带宽成本高，不可能长期 5 元包月不限流量）、晚高峰 20:00–23:00 的连续丢包率与延迟波动曲线，以及不同运营商下的路由稳定性。',
  },

  // 9. 网络故障问题 (9)
  {
    id: 'tr-01',
    category: 'troubleshooting',
    hot: true,
    question: '所有节点突然全部超时、连不上网，第一步应该排查什么？',
    answer:
      '先做 3 步快速隔离：① 确认本地时间是否准确（误差超过 1–2 分钟会导致 VMess/TLS 握手失败）；② 关闭代理测试本地宽带是否正常；③ 在客户端手动更新一次订阅并查看机场公告是否正在维护或更换入口。',
    relatedHref: '/knowledge/client-troubleshooting-guide/',
    relatedLabel: '阅读完整系统排错流程',
  },
  {
    id: 'tr-02',
    category: 'troubleshooting',
    question: '客户端显示已连接，但浏览器打不开 Google 或 YouTube 怎么办？',
    answer:
      '首先检查系统代理或 TUN 模式开关是否真的开启；其次检查浏览器是否安装了冲突的代理扩展（如 SwitchyOmega 指向了错误端口）；最后测试切换不同地区的 2–3 个节点排除单节点故障。',
  },
  {
    id: 'tr-03',
    category: 'troubleshooting',
    question: '为什么点击“更新订阅”总是提示连接超时或 SSL 错误？',
    answer:
      '机场订阅域名可能被本地网络干扰，或当前开启的失效节点拦截了订阅请求。可尝试先关闭代理改用手机热点更新，或联系机场获取最新的备用订阅域名。',
  },
  {
    id: 'tr-04',
    category: 'troubleshooting',
    question: '什么是 DNS 泄漏？怎么判断自己是否发生 DNS 污染？',
    answer:
      'DNS 泄漏指本应通过海外节点解析的域名被本地运营商 DNS 解析，导致返回错误 IP 无法访问目标站点。在 Clash/Mihomo 中启用 Fake-IP 或合理的 DoH/DoT 远程 DNS 配置即可有效避免。',
  },
  {
    id: 'tr-05',
    category: 'troubleshooting',
    question: '为什么晚高峰（20:00–23:00）看视频频繁缓冲，白天却很流畅？',
    answer:
      '晚高峰是国内家用宽带国际出口与机场共享带宽同时满载的时段。普通直连或高超售中转线路在此时段丢包率骤增，导致 TCP 传输速率暴跌。切换低负载地区（如冷门日本/新加坡节点）或升级专线档位通常可缓解。',
    relatedHref: '/knowledge/evening-peak-packet-loss-analysis/',
    relatedLabel: '阅读晚高峰卡顿与丢包分析',
  },
  {
    id: 'tr-06',
    category: 'troubleshooting',
    question: '终端（PowerShell / Git / pip / npm）不走代理怎么解决？',
    answer:
      '命令行工具默认不一定读取系统代理。有两种解法：一是在 Clash Verge Rev 中开启 TUN 模式全局接管；二是在终端临时设置 `HTTP_PROXY` / `HTTPS_PROXY` 环境变量指向本地代理端口（如 `http://127.0.0.1:7897`）。',
  },
  {
    id: 'tr-07',
    category: 'troubleshooting',
    question: '电脑开了代理后，局域网打印机或 NAS 访问不了怎么办？',
    answer:
      '这是因为局域网私网段（如 `192.168.0.0/16`、`10.0.0.0/8`）被误转发到了代理节点。在客户端设置中确认开启了“绕过局域网地址（Bypass LAN）”，并在分流规则顶部保留私有 IP 直连。',
  },
  {
    id: 'tr-08',
    category: 'troubleshooting',
    question: '同时开启了杀毒软件、公司 VPN 或其他加速器会导致代理失效吗？',
    answer:
      '会。多个 VPN 或网游加速器同时创建虚拟网卡或争抢系统代理端口，极易引发路由表冲突与断网。使用机场客户端时应先彻底退出其他代理与加速器软件。',
  },
  {
    id: 'tr-09',
    category: 'troubleshooting',
    question: '打开某些海外网站总是弹出大量人机验证（CAPTCHA）是什么原因？',
    answer:
      '机场节点通常是多用户共享出口 IP，当同一出口 IP 在短时间内发出大量自动化请求时，Cloudflare 或 Google 会降低该 IP 信誉度并触发验证。切换冷门地区节点或低拥挤度线路通常可显著减少弹窗。',
  },
];

export function getHotFaqs(limit = 6): FaqEntry[] {
  return FAQ_ITEMS.filter((item) => item.hot).slice(0, limit);
}

export function getFaqsByCategory(category: FaqCategoryId): FaqEntry[] {
  return FAQ_ITEMS.filter((item) => item.category === category);
}
