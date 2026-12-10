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
    <section className="case-question">
      <div className="shell question-layout">
        <p className="eyebrow">{t("研究起点", "The brief")}</p>
        <div><h2>{t("开过去时，还要等多久？", "How long will I wait when I arrive?")}</h2><p>{study.question[i]}</p></div>
      </div>
    </section>
    <section className="case-evidence-band">
      <div className="shell">
        <header className="case-section-head"><h2>{t("同一个充电决策，两种信息", "Two pieces of information for one decision")}</h2><p>{t("原型画面 · 模拟数据", "Prototype screens · Simulated data")}</p></header>
        <div className="zeekr-exhibits">
          <figure data-motion="rule"><EvidencePhoto id={id} language={language} subject="peer" /><figcaption><h3>{t("先比较桩位", "Compare the stations")}</h3><p>{t("把行驶耗时、前车剩余时间和预计充电耗时放在同一张候选卡里。模拟排序用两段等待中的较大值，再加预计充电耗时。", "The card puts travel, remaining occupant time and estimated charging time in one place. Simulated ranking takes the longer of travel and occupant time, then adds charging time.")}</p></figcaption></figure>
          <figure data-motion="rule"><EvidencePhoto id={id} language={language} subject="eta" /><figcaption><h3>{t("再说明意向", "Then share arrival intent")}</h3><p>{t("Soft Queue 在本地队列显示预计到站时间，帮助读者理解协作机制。原型未接入站点预约和通知。", "Soft Queue shows estimated arrivals in a local list to demonstrate coordination. Facility booking and notifications are outside the prototype.")}</p></figcaption></figure>
        </div>
      </div>
    </section>
    <section className="shell responsibility">
      <h2>{t("个人贡献与项目范围","Contribution and scope")}</h2>
      <div><p>{t("课题源自悉尼大学 INFS6016 六人小组研究。朱汉天与吴世杰共同制作交互概念原型，把车况共享、到站意向和虚拟激励做成可操作的演示。", "The project began in a six-person University of Sydney INFS6016 team. Hantian Zhu and Shijie Wu co-created the interactive concept prototype covering shared vehicle status, arrival intent and simulated incentives.")}</p><p>{t("演示用本地模拟数据。站点排序、到站意向和虚拟激励用于展示设计取舍，实际等待时长没有经过场景验证。", "The demo uses local simulated data. Ranking, arrival intent and rewards illustrate design choices. Actual waiting times have not been validated.")}</p></div>
    </section>
  </>
  if (id === "social-unlock") return <>
    <section className="case-question">
      <div className="shell question-layout">
        <p className="eyebrow">{t("研究起点", "The brief")}</p>
        <div><h2>{t("怎样让第一次参加更容易？", "What makes joining for the first time easier?")}</h2><p>{study.question[i]}</p></div>
      </div>
    </section>
    <section className="participation-strip" aria-labelledby="participation-title">
      <div className="shell">
        <h2 id="participation-title">{t("三种方式降低参与门槛", "Three ways to lower the barrier")}</h2>
        <ol className="participation-path" data-motion="steps">
          <li><h3>{t("选择活动", "Pick an activity")}</h3><p>{t("查看活动内容、成团价格和保留名额的规则。", "Check the activity, group pricing and the conditions for holding a place.")}</p></li>
          <li><h3>{t("送出或接受名额", "Give or accept a place")}</h3><p>{t("把礼赠设计成一次相聚的邀请，收礼人可以自行决定是否参加。", "Make the gift an invitation. Its recipient decides whether to take part.")}</p></li>
          <li><h3>{t("约好第一次见面", "Arrive with some support")}</h3><p>{t("提供主办人和可选同行信息，让第一次见面更明确。", "Offer host and optional buddy details so a first arrival is less uncertain.")}</p></li>
        </ol>
      </div>
    </section>
    <section className="shell social-screens">
      <div><p className="eyebrow">{t("研究与设计的连接", "From research to design")}</p><h2>{t("把折扣、礼赠和陪伴变成看得见的选项。", "Make price, gifting and a buddy visible in the experience.")}</h2><p>{t("活动详情保留成团条件和首次见面提示，礼赠表单允许选活动并写下邀请留言。", "The activity shows group conditions and what to expect on arrival. The gift form lets someone choose an activity and add a note.")}</p></div>
      <figure><EvidencePhoto id={id} language={language} subject="gift" /><figcaption>{t("原型截图 · 模拟赠送活动名额", "Prototype screenshot · Simulated gift of a place")}</figcaption></figure>
    </section>
    <section className="shell responsibility">
      <h2>{t("我的研究职责", "My research role")}</h2>
      <div><p>{t("我是悉尼大学 INFS6600 校企毕业项目的小组研究员。我参与梳理经济压力和社会参与相关的证据，帮助团队将问题收窄到首次参与。团购价、礼赠名额和同行选项是小组方案。", "I was a researcher in the University of Sydney INFS6600 industry capstone team. I helped review evidence on financial pressure and social participation and narrow the design problem to a first outing. Group pricing, gifting and the optional buddy were team decisions.")}</p><p>{t("活动和价格为原型示例，真实参与效果需要跟进验证。", "Activities and prices are prototype examples. Real participation outcomes require follow-up research.")}</p></div>
    </section>
  </>
  if (id === "temu") return <>
    <section className="report-lead">
      <div className="shell report-lead-inner">
        <p className="eyebrow">{t("独立研究 · 核心判断", "INDIVIDUAL STUDY · FINDING")}</p>
        <h2>{t("首购和复购，", "Winning a first order")}<br /><em>{t("取决于不同的条件。", "and earning the next are different.")}</em></h2>
        <p>{t("低价与品类广度能吸引尝试。规模扩张后，商品质量、履约和售后会影响信任，决定促销引来的用户能否留下。", "Low prices and assortment can attract trial. At scale, quality, fulfilment and after-sales service affect trust and whether promotion-driven shoppers return.")}</p>
      </div>
    </section>
    <section className="shell report-matrix">
      <div className="case-section-head"><h2>{t("三种平台选择", "Three strategic choices")}</h2><p>{t("独立课程报告 · 定性比较", "COURSE REPORT · QUALITATIVE COMPARISON")}</p></div>
      <table>
        <thead><tr><th scope="col">{t("选择", "Choice")}</th><th scope="col">{t("可能收益", "How it works")}</th><th scope="col">{t("取舍与验证", "Trade-off and what to measure")}</th></tr></thead>
        <tbody>
          <tr><th scope="row">{t("扩大折扣", "Scale discounts")}</th><td data-label={t("可能收益", "How it works")}>{t("降低首购门槛，帮助平台扩大买家规模。", "Lower the cost of trial and grow the buyer base.")}</td><td data-label={t("取舍与验证", "Trade-off and evidence")}>{t("如果首购没有带来复购，继续补贴的成本会上升。按促销批次比较获客成本和复购。", "If trial fails to lead to another order, subsidies become harder to sustain. Compare acquisition cost and repeat buying by cohort.")}</td></tr>
          <tr><th scope="row">{t("扩充长尾品类", "Expand the long tail")}</th><td data-label={t("可能收益", "How it works")}>{t("更多小众商品与更好的匹配能增加平台价值。", "More niche listings and better discovery can increase marketplace value.")}</td><td data-label={t("取舍与验证", "Trade-off and evidence")}>{t("选择变多也可能加重搜寻负担。看搜索到成交，同时检查退款和投诉。", "A wider assortment can increase search friction. Track search-to-purchase, refunds and complaints.")}</td></tr>
          <tr><th scope="row">{t("加强交易治理", "Invest in governance")}</th><td data-label={t("可能收益", "How it works")}>{t("卖家审核和售后处置有助于维持可靠的交易。", "Seller screening and service recovery support dependable transactions.")}</td><td data-label={t("取舍与验证", "Trade-off and evidence")}>{t("审核与售后需要投入。把重复违规、处置时长和复购放在一起观察。", "Screening and support take resources. Review repeat violations and resolution times alongside repeat buying.")}</td></tr>
        </tbody>
      </table>
    </section>
    <section className="shell responsibility">
      <h2>{t("我如何得出判断", "How I reached the finding")}</h2>
      <div><p>{t("我在 INFS6016 的个人报告里用精益画布和多边市场模型梳理消费者、商家和平台之间的关系，结合公开材料分析低价、品类规模和治理之间的取舍。", "In my individual INFS6016 report I used a Lean Canvas and marketplace model to map buyers, merchants and the platform, then used public evidence to discuss trade-offs among price, assortment and governance.")}</p><p>{t("上表中的指标用于说明什么证据可以验证判断。报告没有披露 Temu 内部复购率或单位经济数据。", "The measures describe how to test the argument. The report does not provide internal Temu cohort or unit-economics data.")}</p></div>
    </section>
  </>
  return <>
    <section className="booking-rule">
      <div className="shell booking-rule-inner">
        <div><p className="eyebrow">{t("业务规则", "BUSINESS RULE")}</p><h2>{t("同一时段只确认一笔", "One confirmation per slot")}</h2><p>{t("多笔申请可以同时等待处理。店员确认时，系统检查同一个空间、同一天、同一开始时段是否已经确认过。", "Several requests can be pending. At confirmation, check for an approved request for the same space, day and starting slot.")}</p></div>
        <ol className="booking-steps" data-motion="steps">
          <li><span>{t("顾客", "Guest")}</span><strong>{t("提交预约申请", "Submit a request")}</strong></li>
          <li><span>{t("店员", "Staff")}</span><strong>{t("查队列并校验同档冲突", "Review the queue and check the slot")}</strong></li>
          <li><span>{t("顾客", "Guest")}</span><strong>{t("凭原预约号查看结果", "Check the result using the same ID")}</strong></li>
        </ol>
      </div>
    </section>
    <section className="shell booking-exhibit">
      <div className="case-section-head"><h2>{t("在一张画面里核对两端", "Verify both sides in one view")}</h2><p>{t("同档冲突 · 原型示例", "SAME-SLOT CONFLICT · PROTOTYPE EXAMPLE")}</p></div>
      <figure><div className="booking-scroll" tabIndex={0} role="region" aria-label={t("预约原型双端截图，可横向查看", "Reservation prototype screenshot, scroll horizontally to inspect")}><EvidencePhoto id={id} language={language} subject="conflict" /></div><p className="booking-scroll-hint">{t("手机可横滑查看双端细节。", "Swipe to inspect both sides on mobile.")}</p><figcaption>{t("先确认 RSV-001，再尝试确认 RSV-002。店员看到冲突提示，顾客端同步显示当前状态。", "Confirm RSV-001 and attempt to confirm RSV-002. Staff see the conflict message and the guest sees the current status.")}</figcaption></figure>
    </section>
    <section className="shell responsibility">
      <h2>{t("个人设计与验证", "Design and validation")}</h2>
      <div><p>{t("我梳理了顾客申请与店员处理的流程，选用统一预约编号，并将冲突校验写成可以现场试验的业务规则。", "I mapped guest requests and staff decisions, used a shared reservation ID, and made the conflict rule observable in a live prototype.")}</p><p>{t("页面使用通用场景和示例数据，支持确认、拒绝以及在顾客视图查看拒绝原因。", "The page uses a generic scenario and sample records. It supports approval, decline and showing the decline reason to the guest.")}</p></div>
    </section>
  </>
}
