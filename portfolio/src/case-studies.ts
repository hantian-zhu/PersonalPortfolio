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
    subtitle: ["公共充电信息共享与到站协同", "Public charging coordination"],
    role: ["六人课程课题 · 原型共同制作", "Six-person coursework · Prototype co-creator"],
    question: ["车主出发前需要判断，等到达充电站时是否还有可用桩。哪些信息能帮助车主提前做决定？", "Drivers need to decide whether a charger is likely to be available when they arrive. Which information helps them make that call?"],
    decisions: [
      { title: ["看见站点状态", "Check station status"], body: ["把可用状态放到站点选择环节，让车主可以先比较不同站点。", "Surface availability in the station selector so drivers can compare options before leaving."] },
      { title: ["共享预计到站时间", "Share arrival intent"], body: ["车主登记预计到站时间，供其他车主判断同一时段的潜在需求。", "Let drivers share an arrival estimate to show others potential demand for a time slot."] },
    ],
    validation: ["朱汉天、吴世杰共同制作交互概念原型。可以在模拟场景中走一遍比较站点、查看到站信息、决定去哪的流程。", "Hantian Zhu and Shijie Wu co-created the concept prototype. The simulated journey covers comparing stations, checking arrivals and choosing a destination."],
  },
  "social-unlock": {
    name: ["Prezzee Social Unlock", "Prezzee Social Unlock"],
    subtitle: ["社交参与与礼赠机制设计", "Gifting for social participation"],
    role: ["悉尼大学毕业合作项目 · 小组研究员", "University of Sydney industry capstone · Team researcher"],
    question: ["经济压力会影响人们是否答应社交邀请。团队研究怎样用礼赠和群体参与机制降低第一次参加活动的门槛。", "Financial pressure can make an invitation harder to accept. The team explored how gifting and group participation could make a first outing easier."],
    decisions: [
      { title: ["找到参与障碍", "Identify barriers to participation"], body: ["作为小组研究员，我参与梳理费用与社交参与相关的证据，聚焦首次参与。", "As a team researcher, I helped review evidence on affordability and participation, with a focus on a first outing."] },
      { title: ["设计三个参与入口", "Design three ways in"], body: ["团队把团购价、赠送名额和可选同行伙伴带入同一套体验。", "The team brought group pricing, gifted places and an optional buddy into one experience."] },
    ],
    validation: ["用交互原型展示发现活动、接收名额与参加活动的路径。实际参与率和社会影响需要后续验证。", "The prototype shows how a person discovers an activity, accepts a place and joins. Participation and social outcomes remain to be tested."],
  },
  "temu": {
    name: ["Temu", "Temu"],
    subtitle: ["平台增长与交易治理分析", "Platform growth and marketplace governance"],
    role: ["独立课程研究 · 个人报告", "Independent coursework · Individual report"],
    question: ["低价可以让用户下第一单。平台要满足什么条件，用户才愿意回来买第二次？", "A discount can win a first order. What has to happen for buyers to return?"],
    decisions: [
      { title: ["拆解平台的增长机制", "Map the growth mechanism"], body: ["用精益画布和多边市场模型梳理消费者、商家与平台的关系，分析折扣和品类规模怎样吸引用户。", "Use a Lean Canvas and a multi-sided market model to assess how discounts and assortment attract shoppers."] },
      { title: ["同时衡量复购与交易质量", "Measure repeat buying and transaction quality"], body: ["用促销批次的复购表现检验获客质量，再结合投诉与退款观察交易质量和治理压力。", "Compare repeat purchasing by promotion cohort, then check complaints and refunds for signs of quality and governance pressure."] },
    ],
    validation: ["报告用公开材料说明增长与治理的取舍。交互案例可以对比折扣扩张、长尾品类与平台治理三种情景。", "The report uses public evidence to discuss growth and governance trade-offs. The interactive case compares discount-led growth, long-tail assortment and stronger governance."],
  },
  "space-reservation": {
    name: ["门店预约管理与运营协同", "Venue Reservation and Operations"],
    subtitle: ["预约状态、同档冲突与双端反馈", "Status transitions, slot conflicts and guest updates"],
    role: ["个人项目 · 业务流程设计", "Personal project · Workflow design"],
    question: ["顾客需要在出发前确认空间，店员需要处理同一时段的多笔申请。双方怎样看到一条一致、可追踪的结果？", "Guests need an answer before visiting and staff need to handle competing requests. How can both see the same traceable outcome?"],
    decisions: [
      { title: ["统一预约编号", "Use one reservation ID"], body: ["把申请、店员处理和顾客查看结果连接到同一条记录。", "Connect requests, staff decisions and guest updates to a shared record."] },
      { title: ["在确认时校验时段", "Check a slot at confirmation"], body: ["同档允许多笔待确认申请。确认时检验该空间与时段是否已被占用，拒绝理由反馈给顾客。", "Allow multiple pending requests and check for an existing reservation at approval. Show the guest the reason for a decline."] },
    ],
    validation: ["用通用场景和示例数据，可以现场演示两笔同档预约、确认拦截和拒绝反馈。", "A generic sample scenario demonstrates competing requests, conflict prevention and feedback after a decline."],
  },
  "jobsmart-pathway": {
    name: ["JobSmart Pathway", "JobSmart Pathway"],
    subtitle: ["职业服务参与度研究与三阶段流程设计", "Career service engagement research and pathway design"],
    role: ["悉尼大学 INFS6032 · 小组课题", "University of Sydney INFS6032 · Team coursework"],
    question: ["学生知道有职业服务，却仍然不确定哪项活动和自己有关。怎样帮助他们找对入口，理解下一步的价值？", "Students may know support exists and still be unsure which activity is relevant. How can the service offer a clearer first step?"],
    decisions: [
      { title: ["按职业阶段给入口", "Offer a stage-based entry point"], body: ["从六类访谈画像整合出三类用户需求，将现有资源对应到 Discover、Prepare 和 Transition。", "Synthesize six interview-based personas into three groups and map existing resources to Discover, Prepare and Transition." ] },
      { title: ["让活动对应真实目标", "Connect activities to real goals"], body: ["将清晰的下一步与反馈连起来，让学生理解每项活动如何帮助自己走向职场。", "Connect a clear next action with feedback so students can see how the activity supports their transition to work." ] },
    ],
    validation: ["小组交付研究报告、用户旅程、服务路径与演示分镜。此处为作品集整理版，实际参与率影响仍待验证。", "The team produced research, a user journey, a service pathway and a demonstration storyboard. This portfolio edition presents the work; participation impact remains unmeasured."],
  },
} as const satisfies Record<string, CaseStudy>
