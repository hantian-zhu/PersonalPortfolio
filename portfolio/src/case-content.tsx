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
        <p className="eyebrow">{t("阶段一 · 问题", "STAGE 01 · PROBLEM")}</p>
        <div><h2>{t("问题 · 充电排队与信息滞后", "Problem · Charger queues and information lag")}</h2><p>{study.question[i]}</p></div>
      </div>
    </section>
    <section className="case-evidence-band">
      <div className="shell">
        <header className="case-section-head"><h2>{t("方案 · 站点排序与到站协同", "Approach · Station ranking and arrival coordination")}</h2><p>{t("交互原型界面 · 本地模拟数据", "Prototype screens · Local simulation")}</p></header>
        <div className="zeekr-exhibits">
          <figure data-motion="rule"><EvidencePhoto id={id} language={language} subject="peer" /><figcaption><h3>{t("算清每座站点的总耗时", "Compare total time per station")}</h3><p>{t("候选卡把行驶时间、前车剩余时间和预计充电时长放在一起。模拟排序取行驶时间与前车剩余时间的较大值（两段同时发生），再加预计充电时长，避免把并行时间重复算进等待。", "Each card shows driving time, the current vehicle's remaining time, and estimated charging duration. Simulated ranking takes the longer of driving and occupant time—since they overlap—and adds charging time.")}</p></figcaption></figure>
          <figure data-motion="rule"><EvidencePhoto id={id} language={language} subject="eta" /><figcaption><h3>{t("呈现同站点到达意向队列", "Show incoming arrival intent")}</h3><p>{t("车主在 Soft Queue 登记预计到站时间后，本地队列会显示同时段其他人的到达意向，用来解释协同思路。真实的场站排队预约与消息通知未接入本次原型。", "Drivers post an estimated arrival slot in Soft Queue so others can gauge near-term demand. Live station booking and push notifications sit outside this prototype.")}</p></figcaption></figure>
        </div>
      </div>
    </section>
    <section className="shell responsibility">
      <h2>{t("结果 · 可交互概念原型与模拟边界", "Result · Interactive concept prototype and simulation scope")}</h2>
      <div><p>{t("我在六人团队中参与需求与协同流程梳理，并与团队共同完成交互概念原型，把车况发布、站点比较、预计到站登记与社区激励串成可点击演示。", "Within a six-person team, I contributed to demand scoping and coordination flow design and built the interactive concept prototype with the team—combining vehicle status sharing, station comparison, arrival intent, and simulated incentives.")}</p><p>{t("界限说明：原型内全部车况、排序结果、到站队列与积分均使用本地模拟数据，用于展示交互逻辑与产品设计取舍，不代表实际场站的排队时长或运营表现。", "Boundary note: all vehicle status, rankings, arrival lists, and points are local simulations illustrating design trade-offs—not real station wait times or live operations.")}</p></div>
    </section>
  </>
  if (id === "social-unlock") return <>
    <section className="case-question">
      <div className="shell question-layout">
        <p className="eyebrow">{t("阶段一 · 问题", "STAGE 01 · PROBLEM")}</p>
        <div><h2>{t("问题 · 首次参与社交活动的费用顾虑", "Problem · Cost barriers to a first social outing")}</h2><p>{study.question[i]}</p></div>
      </div>
    </section>
    <section className="participation-strip" aria-labelledby="participation-title">
      <div className="shell">
        <h2 id="participation-title">{t("方案 · 成团价、赠礼名额与同行安排", "Approach · Group pricing, gifted spots, and buddy support")}</h2>
        <ol className="participation-path" data-motion="steps">
          <li><h3>{t("看清成团价与门槛", "See group terms up front")}</h3><p>{t("在活动卡片直接标出成团人数、成团价格和保留名额的规则，让参与条件一目了然。", "Activity cards show group size, group price, and hold rules clearly so terms are transparent up front.")}</p></li>
          <li><h3>{t("用赠礼发出自然邀请", "Send a place as a gift")}</h3><p>{t("支持为朋友买单或赠送名额（This One's on Me），把经济支持变成一次普通邀请，由收礼人自己决定是否赴约。", "Friends can gift a spot ('This One's on Me'), turning financial support into an ordinary invitation the recipient chooses to accept.")}</p></li>
          <li><h3>{t("配上同行伙伴减轻生疏感", "Offer an optional buddy")}</h3><p>{t("报名时可勾选由主办人或同行伙伴在入口处接应，降低一个人第一次到场的顾虑。", "Newcomers can opt for a host or buddy to meet them at the entrance, taking the awkwardness out of arriving alone.")}</p></li>
        </ol>
      </div>
    </section>
    <section className="shell social-screens">
      <div><p className="eyebrow">{t("原型界面演示", "PROTOTYPE SCREENS")}</p><h3>{t("成团条件、赠礼留言与同行选项", "Group pricing, gifted invites, and buddy support in one flow")}</h3><p>{t("活动详情页写明了成团人数和见面方式；赠礼表单则让发起人选定活动并写下邀请短句，整套流程可在本地浏览器走通。", "Event details display group terms and arrival notes, while the gift form pairs an activity choice with a personal invite—all runnable as a local browser demo.")}</p></div>
      <figure><EvidencePhoto id={id} language={language} subject="gift" /><figcaption>{t("原型界面 · 模拟赠送活动名额与留言", "Prototype screen · Simulated gift-a-place flow")}</figcaption></figure>
    </section>
    <section className="shell responsibility">
      <h2>{t("结果 · 研究证据收敛与团队原型演示", "Result · Evidence synthesis and team prototype demo")}</h2>
      <div><p>{t("我在校企合作项目中担任小组研究员。课题前期我梳理了经济压力如何影响社交参与的研究证据，协助团队把设计问题从泛泛的活动推荐收窄到“降低首次参与门槛”；团购价、礼赠名额与可选同行均由团队共同完成原型设计。", "I served as a team researcher on this industry collaboration project. Early on, I reviewed research on how financial pressure affects social participation—helping narrow our focus to joining a first outing. Group pricing, gifted spots, and optional buddy support were developed together as a team prototype.")}</p><p>{t("项目里展示的活动、定价与交易记录均为演示示例，未接入真实支付或商家系统；对实际参与率和长期社交关系的影响仍需实地验证。", "Activities, pricing, and transactions in the prototype are sample demos with no live payments or partner integrations; actual participation and social outcomes require field testing.")}</p></div>
    </section>
  </>
  if (id === "temu") return <>
    <section className="report-lead">
      <div className="shell report-lead-inner">
        <p className="eyebrow">{t("阶段一 · 问题", "STAGE 01 · PROBLEM")}</p>
        <h2>{t("问题 · 低价首购与规模化复购落差", "Problem · Low-price trial versus repeat buying at scale")}</h2>
        <p>{t("靠补贴和丰富选品把新客拉进来并不难；规模做大之后，商品品质、履约准时度和售后退换是否可靠，才决定用户会不会回来买第二次。", "Promotions and broad assortment can attract trial orders. At scale, product quality, reliable fulfilment, and after-sales handling determine whether shoppers return.")}</p>
      </div>
    </section>
    <section className="shell report-matrix">
      <div className="case-section-head"><h2>{t("方案 · 精益画布拆解与三种策略取舍", "Approach · Lean Canvas and three strategic trade-offs")}</h2><p>{t("独立分析报告 · 定性框架比较", "INDEPENDENT REPORT · QUALITATIVE COMPARISON")}</p></div>
      <table>
        <thead><tr><th scope="col">{t("选择", "Choice")}</th><th scope="col">{t("运作方式", "How it works")}</th><th scope="col">{t("取舍与建议跟踪指标", "Trade-off and suggested signals")}</th></tr></thead>
        <tbody>
          <tr><th scope="row">{t("扩大折扣补贴", "Scale discounts")}</th><td data-label={t("运作方式", "How it works")}>{t("压低首单试错成本，快速做大买家基数并吸引卖家入驻。", "Lowers the cost of trial, growing buyer volume and attracting merchants.")}</td><td data-label={t("取舍与建议跟踪指标", "Trade-off and suggested signals")}>{t("若首单未能带来自然复购，补贴成本会持续走高。建议按促销批次对比获客成本与复购率，作为检验获客质量的指标。", "If trial buyers do not return, subsidy costs climb. Suggest tracking acquisition cost and repeat purchase by promotion cohort to test retention.")}</td></tr>
          <tr><th scope="row">{t("扩充长尾品类", "Expand the long tail")}</th><td data-label={t("运作方式", "How it works")}>{t("增加小众商品供给并借助搜索推荐撮合，提升目录覆盖度。", "Adds niche listings matched through search and recommendations.")}</td><td data-label={t("取舍与建议跟踪指标", "Trade-off and suggested signals")}>{t("上架过多也会推高筛选难度和踩雷概率。建议按类目同时跟踪搜索到成交转化、退款率与投诉量。", "A wider catalogue can add search friction and quality noise. Suggest monitoring search-to-order conversion alongside category refunds and complaints.")}</td></tr>
          <tr><th scope="row">{t("加强交易治理", "Invest in governance")}</th><td data-label={t("运作方式", "How it works")}>{t("通过卖家准入审核、问题商品下架与售后赔付守住交易底线。", "Screens sellers, removes weak listings, and handles disputes to protect buyers.")}</td><td data-label={t("取舍与建议跟踪指标", "Trade-off and suggested signals")}>{t("合规审核与客服处置会增加运营投入，并可能缩减表面品类数。建议将重复违规率、处置时长与复购表现放在一起观察。", "Screening and support add operating cost and may trim catalogue breadth. Suggest tracking repeat violations and resolution times alongside repeat orders.")}</td></tr>
        </tbody>
      </table>
    </section>
    <section className="shell responsibility">
      <h2>{t("结果 · 基于公开资料的定性交互报告", "Result · Qualitative interactive report from public sources")}</h2>
      <div><p>{t("我用精益画布梳理低价和品类如何吸引买家，再用多边市场模型看买家、商家与平台之间的关系。结合公开资料，对比这三种做法的取舍。", "I used a Lean Canvas to map how low prices and assortment attract buyers, and a multi-sided market model to examine how buyers, merchants, and the platform interact, comparing these three trade-offs against public evidence.")}</p><p>{t("表中指标均为建议后续跟踪的验证方向，用来说明什么数据能检验判断，而非已证实的因果结论；报告未采用 Temu 内部留存或单位经济数据。", "The metrics above are suggested indicators for follow-up validation rather than proven causal findings; no internal Temu cohort or unit-economics data is used.")}</p></div>
    </section>
  </>
  return <>
    <section className="booking-rule">
      <div className="shell booking-rule-inner">
        <div><p className="eyebrow">{t("阶段一 · 问题", "STAGE 01 · PROBLEM")}</p><h2>{t("问题 · 同档多笔预约与双端状态错位", "Problem · Competing slot requests and out-of-sync views")}</h2><p>{t("假设两位顾客先后预约同一空间、同一天、同一个开始时间，两笔申请都可以进入待确认队列。一旦店员确认了第一笔，系统在店员尝试确认第二笔时就会拦截冲突，避免撞单。", "Suppose two guests request the same room, date, and start time. Both enter the pending queue, but once staff confirm the first request, confirming the second is blocked so the slot is never double-booked.")}</p></div>
        <ol className="booking-steps" data-motion="steps">
          <li><span>{t("顾客", "Guest")}</span><strong>{t("提交预约，拿到唯一编号", "Submit request and get an ID")}</strong></li>
          <li><span>{t("店员", "Staff")}</span><strong>{t("查队列并在确认时校验冲突", "Check queue and verify slot")}</strong></li>
          <li><span>{t("两端同步", "Both sides")}</span><strong>{t("凭同一编号查进度与拒单原因", "Track status and decline reasons via one ID")}</strong></li>
        </ol>
      </div>
    </section>
    <section className="shell booking-exhibit">
      <div className="case-section-head"><h2>{t("方案 · 唯一预约编号与确认期冲突拦截", "Approach · One reservation ID and confirmation conflict check")}</h2><p>{t("同档冲突演示 · 本地示例数据", "SAME-SLOT CONFLICT · SAMPLE DATA")}</p></div>
      <figure><div className="booking-scroll" tabIndex={0} role="region" aria-label={t("预约原型双端截图，可横向查看", "Reservation prototype screenshot, scroll horizontally to inspect")}><EvidencePhoto id={id} language={language} subject="conflict" /></div><p className="booking-scroll-hint">{t("手机可横滑查看双端细节。", "Swipe to inspect both sides on mobile.")}</p><figcaption>{t("演示先确认 RSV-001，再尝试确认同空间同时间的 RSV-002：店员端弹出冲突拦截提示，顾客端同步看到最新处理状态和拒绝原因。", "Confirm RSV-001 first, then try confirming RSV-002 for the same room and time: staff see a conflict block while the guest sees the updated status and decline reason.")}</figcaption></figure>
    </section>
    <section className="shell responsibility">
      <h2>{t("结果 · 双端可交互演示与示例验证", "Result · Clickable two-sided booking demo")}</h2>
      <div><p>{t("这是我独立完成的业务流程与规则设计项目。我梳理了顾客申请到门店审核的完整链路，用同一个预约编号连接双端状态，并把同档冲突校验写成了可直接点开试验的规则。", "I designed this workflow project independently—mapping the path from guest request to staff decision, linking both views with one reservation ID, and building the same-slot conflict rule into a clickable demo.")}</p><p>{t("演示使用通用门店场景与本地示例数据，支持提交、确认、冲突拦截、填写拒单原因及顾客端回查，未连接外部数据库。", "The demo uses a generic venue scenario and local sample records supporting submission, approval, conflict checks, decline reasons, and guest lookup without an external database.")}</p></div>
    </section>
  </>
}
