type Bilingual = readonly [string, string]

type CaseStudy = {
  name: Bilingual
  subtitle: Bilingual
  role: Bilingual
  question: Bilingual
  decisions: readonly { title: Bilingual, body: Bilingual }[]
  validation: Bilingual
}

export const cases = {
  "zeekr-flow": {
    name: ["极氪 Flow", "ZEEKR Flow"],
    subtitle: ["出发前比较充电站与到站等待时间", "Comparing public chargers and wait times before leaving"],
    role: ["六人小组课题 · 参与需求梳理并与团队共同完成原型", "Six-person team project · Demand scoping and prototype built with the team"],
    question: ["车主出门前难以判断抵达公共充电站后的实际等待时长。界面需要并排呈现行驶、前车剩余与预计充电耗时，辅助提前比较站点并登记到站意向。", "Drivers struggle to judge actual public charger wait times before setting off. Interface design needs to show travel, current occupancy, and charging duration together so drivers can compare stations and share arrival intent up front."],
    decisions: [
      { title: ["把等待时间放进同一张候选卡", "Put wait times on one station card"], body: ["模拟排序将行驶耗时与前车剩余充电时间取较大值（因为两者同时发生），再加上预计充电时长，让车主出门前就能横向比较各站点总耗时。", "The simulated ranking takes the longer of driving time and the current car's remaining charge time—since they overlap—then adds estimated charging duration so drivers can compare total trip time."] },
      { title: ["用本地队列展示预计到站意向", "Show arrival intent in a local queue"], body: ["Soft Queue 让车主登记预计到站时段，帮助判断同一时间可能有多少车赶来。实际站点预约与消息推送不在本次原型范围内。", "Soft Queue lets drivers post an estimated arrival slot to signal incoming demand. Live station reservations and push alerts sit outside the prototype."] },
    ],
    validation: ["团队交付了交互概念原型，可用模拟数据体验状态查询、站点比选、到站意向登记和模拟结算。若后续能获得场站实时数据，建议在小范围试点中对照实际队列与等待时长，检验车主上报信息的准确性。", "The team delivered an interactive concept prototype covering station status, station comparison, arrival intent, and mock checkout. If live station data becomes available, a small pilot could compare driver reports with observed queues and wait times."],
  },
  "social-unlock": {
    name: ["Prezzee Social Unlock", "Prezzee Social Unlock"],
    subtitle: ["用礼赠与团购降低首次参加社交活动的费用门槛", "Lowering cost barriers to a first social outing"],
    role: ["悉尼大学校企毕业项目 · 小组研究员", "University of Sydney industry capstone · Team researcher"],
    question: ["报名费用与生疏感常让人在参加第一次线下活动前犹豫。团队围绕礼赠机制、团购价与同行安排，探索降低首次参加门槛的方法。", "Entry costs and unfamiliarity often make newcomers hesitate before joining a first social activity. The team explored how gifting, group pricing, and buddy support could lower the barrier to a first outing."],
    decisions: [
      { title: ["用证据把范围收窄到“首次参加”", "Narrow the scope to a first outing"], body: ["我负责梳理费用压力与社交参与相关的研究证据，协助团队把设计问题从泛泛的社交激励收窄到“降低首次参加门槛”。", "I reviewed evidence on financial stress and social participation, helping the team narrow the problem from general incentives to joining for the first time."] },
      { title: ["把团购价、赠礼名额与同行安排合进一条路径", "Combine group pricing, gifted places, and a buddy"], body: ["团队设计了团购解锁、赠送名额（This One's on Me）以及可选同行伙伴，帮助初次参与者无须解释经济情况也能到场。", "The team combined group-unlocked pricing, gifted spots ('This One's on Me'), and an optional buddy so newcomers can attend without explaining their budget."] },
    ],
    validation: ["团队交付了端到端交互原型，演示发现活动、接受赠礼、成团与签到。后续可通过小规模对照测试，衡量礼赠与团购对首次实际到场率和再次参与率的影响。", "The team delivered an interactive prototype covering discovery, gift acceptance, group unlock, and check-in. A small controlled pilot could measure how gifting and group pricing affect first-time attendance and repeat participation."],
  },
  "temu": {
    name: ["Temu", "Temu"],
    subtitle: ["低价首购之外，决定复购与留存的交易治理分析", "Repeat-purchase drivers and marketplace governance beyond low-price trial"],
    role: ["独立分析报告 · 朱汉天", "Independent analysis report · Hantian Zhu"],
    question: ["补贴和低价能够带动首次下单，但规模扩大后，平台需要在折扣、扩品与交易治理之间做出取舍，才能把首购转化为稳定复购。", "Subsidies and low prices can win a first order, yet at scale a platform must balance discounts, assortment, and governance to turn trial buyers into repeat customers."],
    decisions: [
      { title: ["用精益画布与多边市场拆解增长链条", "Map growth with Lean Canvas and two-sided logic"], body: ["围绕买卖双方和平台撮合关系，梳理低价获客如何拉动流量，并指出履约可靠度与售后体验才是决定留存的关键卡点。", "Mapped buyers, merchants, and platform matching to trace how low-price acquisition drives traffic—while showing that fulfilment reliability and after-sales support govern retention."] },
      { title: ["对比折扣、扩品与治理的取舍与建议指标", "Compare three strategic levers and tracking signals"], body: ["比较扩大补贴、扩充长尾品类和加强交易治理三种策略的成本与风险，并建议按促销批次跟踪复购、退款和投诉指标（作为后续检验方向，而非已证实的因果关系）。", "Contrasted discount subsidies, long-tail expansion, and tighter governance, proposing cohort repeat-purchase, refund, and complaint metrics as signals to test rather than proven causal findings."] },
    ],
    validation: ["报告基于公开资料做定性比较与框架分析，未采用 Temu 内部留存或单位经济数据。交互页面可切换查看市场角色与三种策略取舍。", "Based on public sources for qualitative comparison without internal Temu retention or unit-economics data. The interactive report lets readers switch across market sides and strategy scenarios."],
  },
  "space-reservation": {
    name: ["门店预约管理与运营协同", "Venue Reservation and Operations"],
    subtitle: ["同一空间与时段下的单笔确认与双端状态同步", "Single-confirmation workflow and two-sided sync for competing slots"],
    role: ["个人项目 · 业务流程与规则设计", "Personal project · Process and rule design"],
    question: ["两位顾客同时预约同一空间和开始时间时，顾客需要明确进度反馈，店员需要避免重复确认撞单，两端必须保持状态一致。", "When two guests pick the same room and start time, each expects a clear answer while staff must prevent double-booking—requiring both views to stay synchronised."],
    decisions: [
      { title: ["用同一个预约编号连接申请与状态", "Track requests and outcomes under one ID"], body: ["顾客提交后拿到唯一预约编号（如 RSV-001），店员处理结果与拒绝理由直接写回同一条记录，顾客随时可查。", "Each submission gets a single reservation ID (such as RSV-001); staff decisions and decline reasons update that same record for guests to check."] },
      { title: ["允许并行排队，在确认环节拦截冲突", "Allow competing requests, block conflict at approval"], body: ["同空间、同日期、同开始时间可以接收多笔待确认申请；一旦店员确认其中一笔，系统在确认第二笔时拦截冲突并保留拒绝反馈。", "Multiple pending requests can share a room, date, and start time; once staff confirm one, confirming a second triggers a conflict block and records the decline reason."] },
    ],
    validation: ["个人设计的双端交互演示，内置两个同档预约的示例场景，可现场测试提交、确认冲突提示和拒单原因同步。数据仅保存在当前页面。", "A personal two-sided demo with a built-in competing-slot scenario to test submission, conflict blocking, and synced decline feedback locally in the browser."],
  },
  "jobsmart-pathway": {
    name: ["JobSmart Pathway", "JobSmart Pathway"],
    subtitle: ["按求职阶段重组职业支持服务的路径设计", "Stage-based career support pathway designed around student readiness"],
    role: ["团队研究项目 · 访谈证据整理与交互报告制作", "Team research project · Evidence synthesis & interactive report"],
    question: ["不少学生知道职业服务存在，却因入口分散找不到匹配当下阶段的起步活动。团队围绕求职阶段拆解需求，使每一步选择有据可循。", "Many students know career support exists yet struggle to locate an activity tailored to their stage. The team structured support around career readiness stages so the first step is clear."],
    decisions: [
      { title: ["把六类画像收拢到三个职业阶段", "Group six personas into Discover, Prepare, Transition"], body: ["我参与整理访谈资料和用户旅程，协助团队把六类典型需求归纳为 Discover（方向探索）、Prepare（求职准备）与 Transition（职场适应）三段路径。", "I helped synthesise interview findings and user journeys as the team grouped six personas into three stages: Discover, Prepare, and Transition."] },
      { title: ["推进早期探索，并把路径做成交互报告", "Turn early exploration into an interactive pathway"], body: ["早期方案曾从简历与模拟招聘切入；结合产品负责人反馈后转向全阶段路径。我推进了早期概念探索，并将三阶段逻辑与迭代取舍整理成可交互报告。", "Early concepts focused on recruitment simulations before product-owner feedback broadened the scope. I drove early concept exploration and built the findings into an interactive report."] },
    ],
    validation: ["交付物以可交互报告形式沉淀了访谈洞察、三阶段服务路径与产品定位迭代逻辑；后续落地建议以单学期新生队列为试点，追踪各阶段服务触达率与持续参与率。", "Delivered an interactive report synthesising interview insights, the three-stage pathway, and product-pivot rationale. Recommended rollout begins with a single-semester cohort pilot tracking stage-level uptake and retention."],
  },
} as const satisfies Record<string, CaseStudy>
