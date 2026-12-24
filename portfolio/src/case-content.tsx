import { EvidencePhoto } from "./project-evidence"
import type { ProjectId } from "./project-evidence"
import { cases } from "./case-studies"
import { JobSmartCase } from "./jobsmart-case"

export function CaseContent({ id, language }: { id: ProjectId, language: "zh" | "en" }) {
  if (id === "jobsmart-pathway") return <JobSmartCase language={language} />
  const t = (zh: string, en: string) => language === "zh" ? zh : en

  if (id === "zeekr-flow") return <>
    <section className="case-question case-stage">
      <div className="shell question-layout">
        <p className="eyebrow">{t("01 · 商业痛点", "01 · PROBLEM")}</p>
        <div>
          <h2>{t("公共充电排队盲区与多方信息割裂", "Queue blindness and fragmented charger telemetry")}</h2>
          <p>{t("传统充电 App 仅静态展示“空闲/占用”桩数，缺乏前车剩余充电时长与即将到站车流，导致车主频繁遭遇“到站才发现排长队”且跨 App 切换成本高，直接拉低场站周转效率与补能体验。", "Conventional charging apps show static occupied/available counts without occupant remaining time or incoming demand—forcing drivers into unexpected queues, frequent app switching, and lower station throughput.")}</p>
        </div>
      </div>
    </section>
    <section className="case-evidence-band case-stage">
      <div className="shell">
        <header className="case-section-head">
          <p className="eyebrow">{t("02 · 核心方案与技术拆解", "02 · APPROACH & MECHANISM")}</p>
          <h2>{t("并行耗时排序算法与 ETA 协同队列", "Parallel-time ranking and ETA coordination queue")}</h2>
        </header>
        <div className="zeekr-exhibits">
          <figure data-motion="rule">
            <EvidencePhoto id={id} language={language} subject="peer" />
            <figcaption>
              <h3>{t("去重并行耗时的站点总耗时模型", "Deduplicated total-time ranking model")}</h3>
              <p>{t("将行驶耗时、前车剩余时长与预计充电时长整合至同一决策卡；排序算法取“行驶耗时”与“前车剩余时长”的较大值（剔除并行重叠），再叠加预计充电时长，实现出发前精准比选。", "Consolidates driving time, occupant remaining charge, and charging duration on one card. Ranking computes max(drive time, occupant remaining time) to eliminate parallel overlap, then adds charging duration.")}</p>
            </figcaption>
          </figure>
          <figure data-motion="rule">
            <EvidencePhoto id={id} language={language} subject="eta" />
            <figcaption>
              <h3>{t("Soft Queue 到站意向与众包数据治理", "Soft Queue arrival intent & crowd-data governance")}</h3>
              <p>{t("通过 Soft Queue 采集车主预计到站（ETA）时段，提前暴露同站点瞬时需求峰值；针对跨品牌扩展后的数据失真风险，配套设计限时更新、分级核验与用户举报机制。", "Captures driver ETA slots via Soft Queue to expose near-term demand spikes. To support cross-brand scaling, pairs the queue with time-decay updates, tiered verification, and user reporting rules.")}</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
    <section className="shell responsibility case-stage">
      <p className="eyebrow">{t("03 · 交付成果与试点规划", "03 · RESULT & PILOT PLAN")}</p>
      <h2>{t("端到端 MVP 交互原型与下一步验证", "End-to-end MVP prototype and next-stage validation")}</h2>
      <div className="case-result-grid">
        <p>{t("主导梳理“找桩车主—在充车主—充电场站”三方信息断点，并协同团队交付可交互 MVP 概念原型，完整跑通状态查询、站点比选、ETA 队列登记与模拟结算闭环。", "Mapped information gaps across incoming drivers, active chargers, and station operators, co-delivering a clickable MVP prototype covering status lookup, comparison, ETA queuing, and mock checkout.")}</p>
        <p>{t("下一步试点规划：接入试点场站实时桩位 API，对照真实排队与等待时长，量化验证众包上报机制的准确率、状态衰减窗口与冷启动激励效果。", "Next pilot phase: integrate live charger telemetry APIs at pilot stations to benchmark crowd-reported queue accuracy, expiry windows, and cold-start incentive lift against observed wait times.")}</p>
      </div>
    </section>
  </>

  if (id === "social-unlock") return <>
    <section className="case-question case-stage">
      <div className="shell question-layout">
        <p className="eyebrow">{t("01 · 商业痛点", "01 · PROBLEM")}</p>
        <div>
          <h2>{t("高价门槛与陌生感导致的首次参与流失", "Price friction and social hesitation blocking first-time attendance")}</h2>
          <p>{t("研究证据显示，年轻客群并非缺乏社交意愿，而是卡在“首次到场”的双重阻力：一是单人购票价格偏高带来的试错顾虑，二是独自面对陌生场域时的心理负担，导致活动曝光到实际履约转化率偏低。", "Research indicates young audiences rarely lack social interest—they stall at two first-time barriers: high solo ticket prices and the hesitation of arriving alone, depressing exposure-to-attendance conversion.")}</p>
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
            <p>{t("在活动卡片前置展示成团人数、阶梯价格与名额保留规则，降低决策信息成本。", "Surfaces group size, tiered pricing, and hold rules up front to reduce decision friction.")}</p>
          </li>
          <li>
            <h3>{t("礼赠化社交裂变（This One's on Me）", "Social gifting mechanic")}</h3>
            <p>{t("将价格补贴包装为“为朋友赠送名额”，把敏感的经济援助转化为自然的社交邀请，消除受助心理负担。", "Frames cost support as gifting a spot ('This One's on Me'), turning budget sensitivity into a natural social invite.")}</p>
          </li>
          <li>
            <h3>{t("同行伙伴承接首次履约", "Optional buddy for first-time fulfilment")}</h3>
            <p>{t("报名环节内置主办人或同行伙伴接应选项，直接化解用户独自首次到场的生疏感。", "Embeds an optional host or buddy meet-up at registration to eliminate the friction of arriving alone.")}</p>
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
      <h2>{t("证据链审计、问题收敛与校企原型交付", "Evidence audit, problem framing, and industry capstone delivery")}</h2>
      <div className="case-result-grid">
        <p>{t("担任问题与机会分析模块负责人，整合多源研究证据将宽泛的社交激励收敛至“降低首次参与门槛”；主导 5 人小组假设审计，明确区分已验证结论与待试点假设，并协同团队交付端到端交互原型，获校企导师认可。", "Led problem and opportunity framing, synthesising multi-source evidence to narrow scope to first-time attendance barriers. Audited team assumptions to separate validated findings from pilot hypotheses, and co-delivered the end-to-end prototype approved by industry mentors.")}</p>
        <p>{t("下一步试点规划：建议在合作商户的精选低门槛活动中开展 A/B 对照测试，量化追踪礼赠名额与团购价对首次到场转化率及二次参与率的净拉动。", "Next pilot phase: run controlled A/B tests across partner low-barrier events to measure net lift from gifted spots and group pricing on first-time attendance and repeat participation.")}</p>
      </div>
    </section>
  </>

  if (id === "temu") return <>
    <section className="report-lead case-stage">
      <div className="shell report-lead-inner">
        <p className="eyebrow">{t("01 · 商业痛点", "01 · PROBLEM")}</p>
        <h2>{t("低价获客红利与规模化复购之间的结构性落差", "The structural gap between subsidy-driven trial and sustainable retention")}</h2>
        <p>{t("低价补贴与极致扩品能够高效拉动首单转化；但随着交易规模扩大，商品品质稳定性、履约时效与售后信任成为决定留存与单位经济模型（UE）的核心瓶颈。", "Subsidies and aggressive assortment drive trial orders, yet at scale, product consistency, fulfilment reliability, and after-sales trust govern repeat purchase and unit economics.")}</p>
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
            <td data-label={t("成本取舍与核心监控指标（KPI）", "Trade-offs & Tracking KPIs")}>{t("若首单未能沉淀自然复购，获客成本（CAC）将持续恶化；建议按促销批次（Cohort）追踪首单留存率与补贴回收周期。", "Escalates CAC if trial buyers fail to convert organically. Track cohort repeat-purchase rates and subsidy payback period.")}</td>
          </tr>
          <tr>
            <th scope="row">{t("扩充长尾品类", "Expand long-tail")}</th>
            <td data-label={t("商业机制", "Mechanism")}>{t("丰富非标与小众供给，借助算法推荐提升货架覆盖度与客单机会。", "Broadens niche supply matched via algorithmic discovery to lift basket coverage.")}</td>
            <td data-label={t("成本取舍与核心监控指标（KPI）", "Trade-offs & Tracking KPIs")}>{t("过度扩品会放大筛选成本与品控噪音；建议按类目交叉监控搜索成交转化率、退款率及品质投诉率。", "Increases discovery friction and quality variance. Monitor category search-to-order conversion alongside refund and complaint rates.")}</td>
          </tr>
          <tr>
            <th scope="row">{t("强化交易治理", "Tighten governance")}</th>
            <td data-label={t("商业机制", "Mechanism")}>{t("通过商家准入审核、劣质商品清退与极速售后赔付守住平台信任底线。", "Enforces merchant vetting, rapid delisting, and dispute protection to safeguard trust.")}</td>
            <td data-label={t("成本取舍与核心监控指标（KPI）", "Trade-offs & Tracking KPIs")}>{t("短期会抬高审核与客服成本并收缩表面 SKU 数，但长期保护复购；建议同步追踪重复违规率、处置 SLA 及 90 天复购率。", "Adds short-term compliance overhead and trims nominal SKU count to protect retention. Track repeat violations, SLA, and 90-day repeat orders.")}</td>
          </tr>
        </tbody>
      </table>
    </section>
    <section className="shell responsibility case-stage">
      <p className="eyebrow">{t("03 · 交付成果与验证框架", "03 · RESULT & VALIDATION")}</p>
      <h2>{t("交互式商业战略报告与可验证指标体系", "Interactive strategy report and testable KPI framework")}</h2>
      <div className="case-result-grid">
        <p>{t("独立完成基于公开市场资料的定性交互报告，结合精益画布与多边市场框架，系统梳理买家、商家与平台三方激励结构，支持在交互页面中动态切换市场角色与战略情景。", "Independently produced an interactive qualitative strategy report using Lean Canvas and multi-sided market frameworks, supporting dynamic switching across buyer, merchant, and platform trade-off scenarios.")}</p>
        <p>{t("分析边界与后续延伸：表中 KPI 体系用于界定策略有效性的量化检验方向；若后续引入真实 Cohort 留存与履约成本数据，可直接套用该框架完成单位经济（UE）敏感性测算。", "Scope & next step: the KPIs define testable validation criteria; once cohort retention and fulfilment cost data are available, the framework extends directly into unit-economics sensitivity modelling.")}</p>
      </div>
    </section>
  </>

  return <>
    <section className="booking-rule case-stage">
      <div className="shell booking-rule-inner">
        <div>
          <p className="eyebrow">{t("01 · 商业痛点", "01 · PROBLEM")}</p>
          <h2>{t("同档并发预约撞单与双端状态不同步", "Concurrent slot collisions and out-of-sync guest/staff views")}</h2>
          <p>{t("多位顾客同时申请同一空间与时段时，人工审核极易引发重复确认撞单，顾客端亦无法实时获取审批进度与拒单原因，增加沟通成本与客诉风险。", "When multiple guests request the same room and time slot, manual review risks double-booking while leaving guests without real-time status or decline reasons.")}</p>
        </div>
        <ol className="booking-steps" data-motion="steps">
          <li><span>{t("顾客端", "Guest")}</span><strong>{t("提交申请并生成唯一主键（RSV-ID）", "Submit request & generate unique ID")}</strong></li>
          <li><span>{t("门店端", "Staff")}</span><strong>{t("审核队列并触发同档并发冲突拦截", "Review queue & run conflict check")}</strong></li>
          <li><span>{t("状态同步", "Sync")}</span><strong>{t("基于唯一编号实时回写结果与拒单原因", "Real-time status & reason sync via ID")}</strong></li>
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
        <figcaption>{t("规则演示：允许同档多笔申请并行进入待审核队列；一旦确认 RSV-001，再尝试确认同空间、同一开始时间的 RSV-002 时，系统立即拦截冲突；店员执行拒单后，顾客端同步更新状态与拒绝原因。", "Rule demo: competing requests enter the pending queue in parallel; once RSV-001 is confirmed, attempting to confirm RSV-002 for the same slot triggers a conflict block and syncs the decline reason to the guest view.")}</figcaption>
      </figure>
    </section>
    <section className="shell responsibility case-stage">
      <p className="eyebrow">{t("03 · 交付成果与系统扩展", "03 · RESULT & SCALABILITY")}</p>
      <h2>{t("独立业务流程重构（BPR）与双端可交互原型", "Independent workflow redesign and clickable two-sided demo")}</h2>
      <div className="case-result-grid">
        <p>{t("独立完成从顾客提单到门店审批的业务流程重构与状态机规则设计，将并发冲突拦截与拒单反馈机制落地为本地可交互双端原型，支持现场验证提单、确认、撞单拦截及状态回查全链路。", "Independently redesigned the end-to-end booking workflow and state-machine rules, delivering a clickable two-sided prototype supporting submission, approval, conflict blocking, and guest status lookup.")}</p>
        <p>{t("后续工程扩展：规则逻辑已与数据模型解耦，后续接入后端数据库并配合行级锁（Row-level Lock）或唯一时段约束，即可直接支撑多门店高并发生产环境。", "Engineering handoff: business rules are decoupled from storage, allowing direct migration to a backend database with row-level locking or unique slot constraints for multi-venue concurrency.")}</p>
      </div>
    </section>
  </>
}
