export const canvas = [
  ['Problem', 'Affordable essentials and niche items can be hard to find in one place. Cross-border purchases also leave buyers uncertain about quality and seller reliability.', 'Amazon, eBay, AliExpress and discount shops each address part of this demand.'],
  ['Solution', 'Combine low-price listings, search and discovery, promotional offers and post-purchase support in one marketplace.', 'Promotions can generate trial before service quality earns trust.'],
  ['Value proposition', 'Give shoppers a convenient way to discover inexpensive products across a broad catalogue.', 'Variety is valuable when buyers can identify relevant, reliable listings.'],
  ['Customer segments', 'Value-conscious shoppers on the demand side. Merchants, manufacturers and brands seeking global demand on the supply side.', 'Buyers can compare marketplaces and merchants can list on several at once.'],
  ['Channels', 'App and website, paid digital advertising, and affiliates and influencers.', 'Heavier reliance on paid reach increases exposure to rising acquisition costs.'],
  ['Key metrics', 'Track acquisition to repeat purchase, and monitor refunds and complaints as indicators of transaction quality.', 'An increase in installs can coexist with weak conversion or retention.'],
  ['Revenue logic', 'Facilitate transactions between buyers and sellers through marketplace infrastructure.', 'The report evaluates the intermediation model without estimating fees or margins.'],
  ['Cost structure', 'Advertising and incentives, technology and operations, returns and disputes, and compliance and oversight.', 'More transactions also create more service and enforcement work.'],
  ['Conditional advantage', 'The combination of scale, assortment, price positioning and marketing reach is difficult to reproduce quickly.', 'The advantage depends on converting reach into repeat use and trusted transactions.'],
] as const

export const marketplace = [
  { title: 'Buyers', headline: 'Affordability and discovery', description: 'Low prices attract trial. Search and recommendations help shoppers find relevant items within a very broad catalogue.', effect: 'Buyer traffic makes participation more attractive to merchants.' },
  { title: 'Marketplace', headline: 'Matching and transaction support', description: 'Search, recommendations, checkout support and dispute processes reduce the effort involved in transacting across a large catalogue.', effect: 'Better matching makes low-volume listings easier to discover. Weak matching can make the catalogue feel noisy.' },
  { title: 'Merchants', headline: 'Access to aggregated demand', description: 'Merchants and manufacturers can reach many shoppers without building the same independent distribution and acquisition channels.', effect: 'A broader set of merchants expands the assortment available to buyers.' },
] as const

export const scenarios = [
  { title: 'Scale through discounts', note: 'Subsidise first purchases and concentrate on price-sensitive shoppers.', mechanism: 'Discounts can help the marketplace reach critical mass. Better demand visibility gives merchants a reason to list.', tradeoff: 'Acquisition costs can keep rising if trial fails to become repeat use.', evidence: 'Suggest comparing acquisition cost and repeat purchase by promotion cohort.' },
  { title: 'Expand the long tail', note: 'Add niche products and improve search and recommendations.', mechanism: 'A large buyer base can make many low-volume items viable. Discovery converts assortment into customer value.', tradeoff: 'More listings can increase search effort and exposure to low-quality products.', evidence: 'Suggest tracking search-to-purchase behaviour alongside refunds and complaints by category.' },
  { title: 'Strengthen governance', note: 'Increase screening and monitoring. Keep clear reporting, removals, returns and refunds.', mechanism: 'Preventive controls reduce exposure to weak listings. Remediation contains damage when bad transactions occur.', tradeoff: 'Enforcement and service recovery add costs. Removing unsafe listings can also reduce apparent breadth.', evidence: 'Suggest tracking complaints, repeat violations and resolution times together with repeat purchase.' },
] as const

export const sources = [
  ['PDD Holdings · 2024 Form 20-F', 'https://www.sec.gov/Archives/edgar/data/1737806/000141057825000951/pdd-20241231x20f.htm'],
  ['OECD · An Introduction to Online Platforms', 'https://www.oecd.org/en/publications/an-introduction-to-online-platforms-and-their-role-in-the-digital-transformation_53e5f593-en.html'],
  ['Harvard Business Review · Strategies for Two-Sided Markets', 'https://hbr.org/2006/10/strategies-for-two-sided-markets'],
  ['MIT Sloan Management Review · Anatomy of the Long Tail', 'https://shop.sloanreview.mit.edu/from-niches-to-riches-anatomy-of-the-long-tail'],
] as const

export const canvasZh = [
  ["问题", "平价日用品与小众商品不容易在同一处集齐。跨境购物也让买家难以判断品质和卖家是否可靠。", "亚马逊、eBay、速卖通和折扣店各自覆盖部分需求。"],
  ["方案", "在一个平台上集中平价商品、搜索推荐、促销活动与售后支持。", "促销能带来首次下单，服务质量决定能否建立信任。"],
  ["价值主张", "让消费者在丰富的商品目录中方便地找到低价商品。", "只有找得到匹配需求且可靠的商品，丰富的选择才有价值。"],
  ["客户群体", "需求端是看重性价比的买家。供给端是希望触达全球客户的商家、制造商和品牌。", "买家可以比价，商家也可以同时入驻多个平台。"],
  ["获客渠道", "应用和网站、付费数字广告、联盟营销及内容创作者。", "付费流量占比越高，获客成本上涨带来的影响越大。"],
  ["关键指标", "追踪从获客到复购的转化，同时用退款与投诉衡量交易质量。", "安装量增长时，转化率与留存仍可能偏低。"],
  ["收入逻辑", "通过平台基础设施撮合买卖双方的交易。", "报告分析撮合模式，暂未估算费率或利润率。"],
  ["成本结构", "广告与激励、技术和运营、退货和纠纷、合规和监督。", "交易量增加，也会带来更多客服与治理工作。"],
  ["竞争优势", "规模、品类、低价定位与营销覆盖的组合很难在短期内复制。", "优势能否延续，取决于流量能否转化为复购与可靠交易。"],
] as const

export const marketplaceZh = [
  { title: "消费者", headline: "低价与商品发现", description: "低价吸引首次尝试，搜索与推荐帮助消费者在丰富的品类中找到合适商品。", effect: "消费者流量越大，越能吸引商家入驻。" },
  { title: "平台", headline: "撮合与交易支持", description: "搜索推荐、结账与纠纷处理降低了在大量商品中交易的成本。", effect: "更好的匹配能让低销量商品被发现。匹配质量下降则会加大搜索负担。" },
  { title: "商家", headline: "接入集中的市场需求", description: "商家和制造商可以触达大量消费者，减少自己从头建设分销与获客渠道的成本。", effect: "商家更丰富，消费者可买到的商品也更多。" },
] as const

export const scenariosZh = [
  { title: "用折扣扩大规模", note: "补贴首购，重点触达对价格敏感的消费者。", mechanism: "折扣能推动平台达到一定规模，清晰的需求信号也会吸引更多商家上架。", tradeoff: "首购如果无法变成复购，获客成本可能继续走高。", evidence: "建议按促销批次对比获客成本与复购率。" },
  { title: "扩充长尾品类", note: "引入更多小众商品，改善搜索和个性化推荐。", mechanism: "较大的买家群让低销量商品有机会实现盈利，推荐能把丰富的品类转化为用户价值。", tradeoff: "更多商品可能增加搜索负担和接触低质量商品的风险。", evidence: "建议按类目追踪搜索到成交的表现，以及退款和投诉。" },
  { title: "加强平台治理", note: "加强准入审核与监测，理顺举报、下架、退货与退款流程。", mechanism: "事前管控减少低质量商品曝光，售后补救限制问题交易的影响。", tradeoff: "审核与售后会增加成本，下架违规商品也会影响品类广度。", evidence: "建议结合投诉、重复违规、处置时长与复购率评估。" },
] as const
