import { EvidencePhoto } from "./project-evidence"
import type { ProjectId } from "./project-evidence"
import { cases } from "./case-studies"
import { JobSmartCase } from "./jobsmart-case"

export function CaseContent({ id, language }: { id: ProjectId, language: "zh" | "en" }) {
  if (id === "jobsmart-pathway") return <JobSmartCase language={language} />
  const i = language === "zh" ? 0 : 1
  const t = (zh: string, en: string) => language === "zh" ? zh : en
  const study = cases[id]

  if (id === "zeekr-flow") return <>
    <section className="case-question case-stage">
      <div className="shell question-layout">
        <p className="eyebrow">{t("01 · 商业痛点", "01 · PROBLEM")}</p>
        <div>
          <h2>{t("车主出发前难以判断充电站排队时间", "Drivers cannot reliably compare charger queues before departure")}</h2>
          <p>{study.question[i]}</p>
        </div>
      </div>
    </section>
    <section className="case-evidence-band case-stage">
      <div className="shell">
        <header className="case-section-head">
          <p className="eyebrow">{t("02 · 核心方案与技术拆解", "02 · APPROACH & MECHANISM")}</p>
          <h2>{t("按预计总耗时排序，并共享到站意向", "Parallel-time ranking and ETA coordination queue")}</h2>
        </header>
        <div className="zeekr-exhibits">
          <figure data-motion="rule">
            <EvidencePhoto id={id} language={language} subject="peer" />
            <figcaption>
              <h3>{t("行驶与等待重叠时，只计算一次", "Deduplicated total-time ranking model")}</h3>
              <p>{t("将行驶耗时、前车剩余时长与预计充电时长整合至同一决策卡；排序逻辑取“行驶耗时”与“前车剩余时长”的较大值（剔除并行重叠），再叠加预计充电时长，让车主在出发前比较各站的预计总耗时。", "Consolidates driving time, occupant remaining charge, and estimated charging duration into one card. Ranking takes max(drive time, occupant remaining time) to remove parallel overlap, then adds charging duration to compare estimated total times before departure.")}</p>
            </figcaption>
          </figure>
          <figure data-motion="rule">
            <EvidencePhoto id={id} language={language} subject="eta" />
            <figcaption>
              <h3>{t("Soft Queue 到站意向与众包数据治理", "Soft Queue arrival intent & crowd-data governance")}</h3>
              <p>{t("通过 Soft Queue 采集车主预计到站（ETA）时段，帮助车主判断同一时段可能有多少人到站；针对跨品牌扩展后的数据失真风险，配套设计限时更新、分级核验与用户举报机制。", "Captures driver ETA slots via Soft Queue to surface near-term demand spikes. To support cross-brand scaling, pairs the queue with time-decay updates, tiered verification, and user reporting rules.")}</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section className="shell responsibility case-stage">
      <p className="eyebrow">{t("03 · 交付成果与试点规划", "03 · RESULT & PILOT PLAN")}</p>
      <h2>{t("可交互概念原型与场站验证建议", "Interactive concept prototype and proposed station testing")}</h2>
      <div className="case-result-grid">
        <p>{t("我参与梳理找桩车主、正在充电的车主和场站之间的信息需求，并与团队完成交互概念原型。演示使用模拟数据，可体验查状态、比站点、登记到站意向和模拟结算。", "I helped map information needs across drivers looking for a charger, drivers already charging, and station operators. The team's prototype uses simulated data to demonstrate status lookup, station comparison, arrival intent, and mock checkout.")}</p>
        <p>{t("若后续能获得场站实时数据，可先在少量场站比较车主上报的队列与实际等待时间，检验哪些信息可靠。", "If live station data becomes available, a small pilot could compare driver-reported queues with observed waits to test which signals are reliable.")}</p>
      </div>
    </section>
  </>

  if (id === "social-unlock") return <>
    <section className="case-question case-stage">
      <div className="shell question-layout">
        <p className="eyebrow">{t("01 · 商业痛点", "01 · PROBLEM")}</p>
        <div>
          <h2>{t("费用与陌生感让人犹豫是否报名", "Price friction and social hesitation blocking first-time attendance")}</h2>
          <p>{study.question[i]}</p>
        </div>
      </div>
    </section>
    <section className="participation-strip case-stage" aria-labelledby="participation-title">
      <div className="shell">
        <p className="eyebrow">{t("02 · 核心方案与机制设计", "02 · APPROACH & MECHANISM")}</p>
        <h2 id="participation-title">{t("团购解锁、礼赠名额与同行承接三段转化路径", "Three-step conversion path: group unlock, gifting, and buddy support")}</h2>
        <ol className="participation-path" data-motion="steps">
          <li>
            <h3>{t("透明化团购解锁规则", "Transparent group-unlock terms")}</h3>
            <p>{t("在活动详情前置展示成团人数、阶梯价格与名额保留规则，降低决策信息成本。", "Surfaces group size, tiered pricing, and hold rules up front to reduce decision friction.")}</p>
          </li>
          <li>
            <h3>{t("礼赠名额（This One's on Me）", "Social gifting mechanic")}</h3>
            <p>{t("将价格补贴包装为“为朋友赠送名额”，把费用支持表达成朋友间的邀请，减轻开口求助的顾虑。", "Frames cost support as gifting a spot ('This One's on Me'), turning budget sensitivity into a natural social invite.")}</p>
          </li>
          <li>
            <h3>{t("同行伙伴帮助参与者首次到场", "Optional buddy for first-time attendees")}</h3>
            <p>{t("报名环节内置主办人或同行伙伴接应选项，帮助不习惯独自到场的人提前安排同行。", "Embeds an optional host or buddy meet-up at registration to ease concerns about arriving alone.")}</p>
          </li>
        </ol>
      </div>
    </section>
    <section className="shell social-screens">
      <div>
        <p className="eyebrow">{t("交互原型关键节点", "KEY PROTOTYPE FLOW")}</p>
        <h3>{t("活动发现、赠礼邀请与成团签到闭环", "Discovery, gifted invite, and group check-in loop")}</h3>
        <p>{t("原型将成团条件、个性化赠礼留言与同行接应整合进单一报名流，完整演示新客从收到邀请到首次履约的关键决策节点。", "Integrates group terms, personalised gift notes, and buddy opt-in into one registration flow, demonstrating the full path from invite to first check-in.")}</p>
      </div>
      <figure>
        <EvidencePhoto id={id} language={language} subject="gift" />
        <figcaption>{t("交互原型 · 赠送活动名额与邀请留言界面", "Interactive prototype · Gift-a-place and personal invite flow")}</figcaption>
      </figure>
    </section>
    <section className="shell responsibility case-stage">
      <p className="eyebrow">{t("03 · 交付成果与试点规划", "03 · RESULT & PILOT PLAN")}</p>
      <h2>{t("用研究缩小问题范围，并交付团队原型", "Research-led problem framing and team prototype delivery")}</h2>
      <div className="case-result-grid">
        <p>{t("我负责问题与机会分析，整理经济压力如何影响社交参与的证据，并主持五人讨论，核对哪些判断有研究支持、哪些需要试点验证。团队据此完成报名和签到的交互原型。", "I led the problem and opportunity analysis, reviewed evidence on financial barriers to social participation, and facilitated a five-person discussion on which assumptions needed testing. The team built the registration and check-in prototype.")}</p>
        <p>{t("下一步试点规划：建议在合作商户的精选低门槛活动中开展 A/B 对照测试，衡量礼赠和团购价对首次实际到场和再次参与的影响。", "Next pilot phase: run controlled A/B tests across partner low-barrier events to measure net lift from gifted spots and group pricing on first-time attendance and repeat participation.")}</p>
      </div>
    </section>
  </>

  if (id === "temu") return <>
    <section className="report-lead case-stage">
      <div className="shell report-lead-inner">
        <p className="eyebrow">{t("01 · 商业痛点", "01 · PROBLEM")}</p>
        <h2>{t("低价能带来首单，复购还取决于什么", "The structural gap between subsidy-driven trial and sustainable retention")}</h2>
        <p>{t("低价和丰富品类能吸引买家尝试下单。交易量扩大后，商品质量、配送可靠性和售后体验都会影响买家是否再买。", "Low prices and a broad assortment can attract first orders. As volume grows, product consistency, fulfilment reliability, and after-sales support can affect whether buyers return.")}</p>
      </div>
    </section>
    <section className="shell report-matrix case-stage">
      <div className="case-section-head">
        <p className="eyebrow">{t("02 · 核心方案与战略权衡", "02 · APPROACH & STRATEGIC TRADE-OFFS")}</p>
        <h2>{t("精益画布拆解、多边市场模型与三项战略杠杆评估", "Lean Canvas, multi-sided market model, and three strategic levers")}</h2>
      </div>
      <table>
        <thead>
          <tr>
            <th scope="col">{t("战略杠杆", "Strategic Lever")}</th>
            <th scope="col">{t("商业机制", "Mechanism")}</th>
            <th scope="col">{t("成本取舍与核心监控指标（KPI）", "Trade-offs & Tracking KPIs")}</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">{t("扩大折扣补贴", "Scale discounts")}</th>
            <td data-label={t("商业机制", "Mechanism")}>{t("压低首单试错成本，快速拉升买家基数并反哺商家入驻规模。", "Lowers trial friction to expand buyer volume and attract merchant supply.")}</td>
            <td data-label={t("成本取舍与核心监控指标（KPI）", "Trade-offs & Tracking KPIs")}>{t("如果促销买家很少复购，平台可能难以收回补贴。建议按促销批次跟踪复购率与补贴回收周期。", "Low repeat purchase can make subsidies harder to recover. Track repeat-purchase rates and subsidy payback by promotion cohort.")}</td>
          </tr>
          <tr>
            <th scope="row">{t("扩充长尾品类", "Expand long-tail SKU")}</th>
            <td data-label={t("商业机制", "Mechanism")}>{t("丰富非标与小众供给，借助算法推荐提升货架覆盖度与客单机会。", "Broadens niche supply matched via algorithmic discovery to lift basket coverage.")}</td>
            <td data-label={t("成本取舍与核心监控指标（KPI）", "Trade-offs & Tracking KPIs")}>{t("过度扩品会放大筛选成本与品控噪音；建议按类目交叉监控搜索成交转化率、退款率与品质投诉率。", "Increases discovery friction and quality variance. Monitor category-level search-to-order conversion alongside refund and defect complaint rates.")}</td>
          </tr>
          <tr>
            <th scope="row">{t("强化交易治理", "Tighten governance")}</th>
            <td data-label={t("商业机制", "Mechanism")}>{t("通过商家准入审核、劣质商品清退与极速售后赔付守住平台信任底线。", "Enforces merchant vetting, rapid delisting, and dispute protection to safeguard trust.")}</td>
            <td data-label={t("成本取舍与核心监控指标（KPI）", "Trade-offs & Tracking KPIs")}>{t("短期会抬高审核与客服成本并收缩表面 SKU 数，但长期保护复购；建议同步追踪重复违规率、客诉处置时长与 90 天复购率。", "Adds short-term compliance overhead and trims nominal SKU count to protect long-term retention. Track repeat-violation rate, resolution SLA, and 90-day repeat orders.")}</td>
          </tr>
        </tbody>
      </table>
    </section>
    <section className="shell responsibility case-stage">
      <p className="eyebrow">{t("03 · 交付成果与验证框架", "03 · RESULT & VALIDATION")}</p>
      <h2>{t("交互式商业战略报告与可验证指标体系", "Interactive strategy report and testable KPI framework")}</h2>
      <div className="case-result-grid">
        <p>{t("独立完成基于公开市场资料的定性交互报告，结合精益画布与多边市场框架，系统梳理买家、商家与平台三方激励结构，并支持在交互页面中动态切换不同市场角色与战略情景。", "Independently produced an interactive qualitative strategy report using Lean Canvas and multi-sided market frameworks, allowing readers to switch across buyer, merchant, and platform trade-off scenarios.")}</p>
        <p>{t("下一步可按促销批次跟踪复购、退款和投诉率。若能获得真实的分组留存与履约成本，再用这些数据估算不同策略的单位经济表现。", "Track repeat purchases, refunds, and complaints by promotion cohort. If retention and fulfilment costs become available, use them to assess the unit economics of each strategy.")}</p>
      </div>
    </section>
  </>

  return <>
    <section className="booking-rule case-stage">
      <div className="shell booking-rule-inner">
        <div>
          <p className="eyebrow">{t("01 · 商业痛点", "01 · PROBLEM")}</p>
          <h2>{t("同一时段的重复预约与状态反馈", "Concurrent slot collisions and out-of-sync guest/staff views")}</h2>
          <p>{t("当多位顾客同时申请同一空间与时段时，人工审核极易引发重复确认撞单，且顾客端无法实时获取审批进度与拒单原因，造成沟通成本激增与客诉风险。", "When multiple guests request the same room and time slot, manual review risks double-booking while leaving guests without real-time status or decline reasons.")}</p>
        </div>
        <ol className="booking-steps" data-motion="steps">
          <li><span>{t("顾客端", "Guest")}</span><strong>{t("提交申请并取得唯一预约编号", "Submit request & generate unique ID")}</strong></li>
          <li><span>{t("门店端", "Staff")}</span><strong>{t("审核队列并触发同档并发冲突拦截", "Review queue & run conflict check")}</strong></li>
          <li><span>{t("状态同步", "Sync")}</span><strong>{t("用同一编号查看结果和拒绝原因", "See status and decline reason under one ID")}</strong></li>
        </ol>
      </div>
    </section>
    <section className="shell booking-exhibit case-stage">
      <div className="case-section-head">
        <p className="eyebrow">{t("02 · 核心方案与规则设计", "02 · APPROACH & RULE ENGINE")}</p>
        <h2>{t("唯一预约主键串联与确认期并发冲突校验", "Single reservation ID with confirmation-time conflict blocking")}</h2>
      </div>
      <figure>
        <div className="booking-scroll" tabIndex={0} role="region" aria-label={t("预约原型双端截图，可横向查看", "Reservation prototype screenshot, scroll horizontally to inspect")}>
          <EvidencePhoto id={id} language={language} subject="conflict" />
        </div>
        <p className="booking-scroll-hint">{t("移动端可横向滑动查看双端状态联动。", "Swipe horizontally on mobile to inspect both views.")}</p>
        <figcaption>{t("规则演示：允许同档多笔申请并行进入待审核队列；一旦确认 RSV-001，系统在尝试确认同空间、同一开始时间的 RSV-002 时，系统拦截确认。店员拒绝该申请后，顾客端才显示拒绝状态和原因。", "Rule demo: competing requests enter the pending queue in parallel; once RSV-001 is confirmed, confirming RSV-002 for the same slot is blocked. The guest sees the status and reason after staff decline the request.")}</figcaption>
      </figure>
    </section>
    <section className="shell responsibility case-stage">
      <p className="eyebrow">{t("03 · 交付成果与系统扩展", "03 · RESULT & SCALABILITY")}</p>
      <h2>{t("独立业务流程重构（BPR）与双端可交互原型", "Independent workflow redesign and clickable two-sided demo")}</h2>
      <div className="case-result-grid">
        <p>{t("独立完成从顾客提单到门店审批的业务流程重构与状态机规则设计，将并发冲突拦截与拒单反馈机制落地为本地可交互双端原型，支持现场验证提单、确认、撞单拦截及状态回查全链路。", "Independently redesigned the end-to-end booking workflow and state-machine rules, delivering a clickable two-sided prototype supporting submission, approval, conflict blocking, and guest status lookup.")}</p>
        <p>{t("若要扩展到多门店，下一步需把预约状态存入后端，在数据库层验证多人同时确认时仍能拦截同档冲突。", "A multi-venue rollout would require backend storage and testing that simultaneous staff actions cannot confirm the same slot twice.")}</p>
      </div>
    </section>
  </>
}
