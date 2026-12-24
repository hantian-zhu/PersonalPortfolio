export type JobSmartLanguage = "zh" | "en"

export const stages = [
  {
    name: "Discover", title: ["方向探索", "Explore direction"],
    audience: ["在读学生", "Current students"],
    question: ["明确兴趣方向，并匹配低门槛入门活动。", "Clarify interests and match a low-barrier starting activity."],
    evidence: ["访谈显示，不少在读学生和准备转向非学术岗位的博士生需要先看清自己的兴趣、优势和可选路径，而不是直接投简历。", "Interviews showed students exploring options and doctoral candidates moving beyond academia first need to map strengths and paths before applying."],
    support: ["梳理兴趣与能力基线，收窄初步职业方向，并定向推荐低门槛入门活动。", "Map interests and baseline strengths to narrow an initial direction, paired with one low-barrier entry activity."],
    signal: ["首访方向确认率、推荐活动点击率（CTR）及首项入门活动启动率。", "Direction-selection rate, recommended-activity CTR, and first-activity start rate."],
  },
  {
    name: "Prepare", title: ["求职准备", "Prepare to apply"],
    audience: ["求职者", "Job seekers"],
    question: ["将简历、面试与测评练习对应到实际申请节点。", "Match CV, interview, and assessment drills to application steps."],
    evidence: ["实习经验较少的国际硕士生和近期毕业生最难的不是找不到工具，而是不知道怎样结合招聘要求讲清自身能力。", "International master's students with limited experience and recent graduates struggled less with access than with translating their skills to real hiring expectations."],
    support: ["按申请节奏匹配简历诊断、模拟面试与测评中心训练，实现工具供给与求职节点精准对齐。", "Align CV diagnostics, mock interviews, and assessment-centre drills directly to real application milestones."],
    signal: ["单项训练完成率、反馈修改采纳率及跨节点连续使用率。", "Drill completion rate, feedback adoption rate, and follow-up step conversion."],
  },
  {
    name: "Transition", title: ["职场适应", "Transition to work"],
    audience: ["已获录用或已入职的毕业生", "Graduates with offers or in work"],
    question: ["提供入职初期沟通、实践与人脉衔接支持。", "Provide early-career communication, practice, and network support."],
    evidence: ["已经开始工作的毕业生反馈，入职前几个月最需要的是职场沟通、文化适应和下一阶段规划。", "Graduates already in work pointed to workplace communication, early-month adjustment, and longer-term planning as their main gaps."],
    support: ["对接行业导师、实践项目与职场沟通工作坊，承接录用后及入职前 90 天的适应需求。", "Connect graduates with mentors, practical projects, and communication workshops for the first 90 days on the job."],
    signal: ["入职前 90 天资源触达率、导师匹配率及项目持续参与率。", "90-day resource reach, mentor-matching rate, and sustained programme retention."],
  },
] as const

export const iterations = [
  { label: ["早期方向", "Early direction"], title: ["招聘流程模拟", "Recruitment simulation"], body: ["团队最初从简历、面试和测评模拟切入，想先帮学生练熟标准招聘环节。", "The team started with CV, interview, and assessment simulations to help students practise hiring steps."], tradeoff: ["能覆盖求职准备阶段，但帮不到还没想好方向、或已经准备入职的人。", "Helpful for active applicants, with little cover for early exploration or workplace transition."] },
  { label: ["路径重构", "Pathway redesign"], title: ["改按三个职业阶段组织服务", "Organise support across three stages"], body: ["产品负责人指出，单纯做模拟训练和已有服务重复，应该帮学生理解自我定位与职场适应。团队据此把六类画像与现有资源重新对应到 Discover、Prepare 和 Transition。", "Product-owner feedback noted that drill tools already existed and asked how the service could address direction and adjustment. The team mapped six personas and existing resources into Discover, Prepare, and Transition."] , tradeoff: ["统一入口能覆盖全周期，但前提是每次推荐都要讲清楚“为什么现在先做这一步”。", "A single entry covers more needs, provided each recommendation clearly explains why that first step fits."] },
  { label: ["演示迭代", "Demonstration revision"], title: ["用完整情景展示“选活动到给反馈”", "Show a full path from choice to feedback"], body: ["后续评审要求从学生的具体困惑出发，把“筛选匹配活动 -> 完成参与 -> 获取反馈 -> 选定下一步”整条过程演示出来。", "Later feedback asked us to start from a student's hesitation and walk through picking an activity, getting feedback, and choosing what comes next."], tradeoff: ["故事线把服务逻辑讲明白了，但是否真能提升参与率和留存，仍需实际试点检验。", "A walkthrough clarifies the service logic; real uptake and retention remain to be tested."] },
] as const

export function JobSmartHero({ language, preview = false }: { language: JobSmartLanguage; preview?: boolean }) {
  const i = language === "zh" ? 0 : 1
  const t = (zh: string, en: string) => i === 0 ? zh : en
  return <section className="jobsmart-report-hero">
    <div className="jobsmart-report-shell">
      <p className="jobsmart-overline">{t("职业服务研究 · JobSmart Pathway", "Career service research · JobSmart Pathway")}</p>
      {preview
        ? <p className="jobsmart-report-title">{t("职业服务参与障碍", "Barriers to Career Service Engagement")}<br /><em>{t("三阶段服务路径", "A Three-Stage Service Pathway")}</em></p>
        : <h1 className="jobsmart-report-title">{t("职业服务参与障碍", "Barriers to Career Service Engagement")}<br /><em>{t("三阶段服务路径", "A Three-Stage Service Pathway")}</em></h1>}
      <div className="jobsmart-report-abstract">
        <p>{t("基于访谈画像与用户旅程，识别学生筛选活动的阻碍，并展示团队如何用三阶段路径组织现有职业服务。", "Uses interview personas and journey mapping to pinpoint selection friction and organise existing career support into a three-stage pathway.")}</p>
        {preview ? <span className="jobsmart-report-cta">{t("查看研究与路径", "Explore the research")} ↓</span>
          : <a className="jobsmart-report-cta" href="#research">{t("查看研究与路径", "Explore the research")} <span aria-hidden="true">↓</span></a>}
      </div>
      <dl className="jobsmart-report-questions">
        {stages.map(stage => <div key={stage.name}>
          <dt>{preview ? stage.title[i] + " ↘" : <a href="#pathway">{stage.title[i]} <span aria-hidden="true">↘</span></a>}</dt>
          <dd>{stage.question[i]}</dd>
        </div>)}
      </dl>
    </div>
  </section>
}

export function JobSmartCover({ language }: { language: JobSmartLanguage }) {
  return <div className="work-visual visual-temu visual-jobsmart-pathway" aria-hidden="true">
    <div className="jobsmart-report-surface jobsmart-report-cover" lang={language === "zh" ? "zh-CN" : "en"}>
      <JobSmartHero language={language} preview />
    </div>
  </div>
}

export function JobSmartCase({ language }: { language: JobSmartLanguage }) {
  const i = language === "zh" ? 0 : 1
  const t = (zh: string, en: string) => i === 0 ? zh : en
  return <>
    <section className="report-lead case-stage">
      <div className="shell report-lead-inner">
        <p className="eyebrow">{t("01 · 商业痛点", "01 · PROBLEM")}</p>
        <h2>{t("职业服务供给碎片化与阶段匹配断层", "Fragmented career services and stage-matching friction")}</h2>
        <p>{t("访谈与用户旅程映射（User Journey Mapping）显示，学生参与度低并非源于服务供给不足，而是入口分散导致难以判断“哪项活动匹配当前阶段”；重构阶段化入口成为降低筛选成本与流失率的关键。", "Interviews and user journey mapping revealed low engagement stems not from scarce offerings, but from fragmented discovery—students struggle to match activities to their readiness stage, making structured entry points key to cutting drop-off.")}</p>
      </div>
    </section>
    <section className="shell report-matrix case-stage">
      <div className="case-section-head">
        <p className="eyebrow">{t("02 · 核心方案与路径重构", "02 · APPROACH & SERVICE ARCHITECTURE")}</p>
        <h2>{t("三阶段标准化服务路径与 KPI 映射（Discover · Prepare · Transition）", "Three-stage service architecture and KPI mapping")}</h2>
      </div>
      <table>
        <thead>
          <tr>
            <th scope="col">{t("服务阶段", "Stage")}</th>
            <th scope="col">{t("资源与服务精准映射", "Service Mapping")}</th>
            <th scope="col">{t("核心监控指标（KPI）", "Tracking KPIs")}</th>
          </tr>
        </thead>
        <tbody>{stages.map(stage => <tr key={stage.name}>
          <th scope="row">{stage.title[i]}</th>
          <td data-label={t("资源与服务精准映射", "Service Mapping")}>{stage.support[i]}</td>
          <td data-label={t("核心监控指标（KPI）", "Tracking KPIs")}>{stage.signal[i]}</td>
        </tr>)}</tbody>
      </table>
    </section>
    <section className="shell responsibility case-stage">
      <p className="eyebrow">{t("03 · 交付成果与试点规划", "03 · RESULT & PILOT PLAN")}</p>
      <h2>{t("React 概念验证（PoC）、定位迭代与交互报告交付", "React PoC, product pivot, and interactive report delivery")}</h2>
      <div className="case-result-grid">
        <p>{t("独立发起早期 React 概念验证（PoC）探索，结合产品负责人（PO）反馈梳理业务转型依据，推动团队将方案从单一“招聘模拟”升级为覆盖六类画像的全周期三阶段路径，并交付交互式研究报告。", "Built an early React PoC and synthesised product-owner feedback to justify pivoting from standalone recruitment drills to a full-cycle three-stage pathway covering six personas, delivered as an interactive report.")}</p>
        <p>{t("下一步试点规划：建议以单学期新生队列（Cohort）开展小规模试点，打通各阶段入口数据埋点，量化追踪服务触达率、反馈采纳率与跨阶段持续参与率。", "Next pilot phase: run a single-semester student cohort pilot with stage-level analytics to quantify service reach, feedback adoption, and cross-stage retention.")}</p>
      </div>
    </section>
  </>
}
