export type JobSmartLanguage = "zh" | "en"

export const stages = [
  {
    name: "Discover", title: ["方向探索", "Explore direction"],
    audience: ["在读学生", "Current students"],
    question: ["明确兴趣方向，并匹配低门槛入门活动。", "Clarify interests and match a low-barrier starting activity."],
    evidence: ["访谈显示，不少在读学生和准备转向非学术岗位的博士生需要先看清自己的兴趣、优势和可选路径，而不是直接投简历。", "Interviews showed students exploring options and doctoral candidates moving beyond academia first need to map strengths and paths before applying."],
    support: ["先梳理兴趣与现有技能，定出一个初步方向，再推荐一项低门槛的入门活动。", "Clarify interests and strengths, set an initial direction, and suggest one low-barrier starting activity."],
    signal: ["观察学生能否说清自己要走的第一步，以及是否真的开始参加推荐活动。", "Check whether students can name their first step and start the suggested activity."],
  },
  {
    name: "Prepare", title: ["求职准备", "Prepare to apply"],
    audience: ["求职者", "Job seekers"],
    question: ["将简历、面试与测评练习对应到实际申请节点。", "Match CV, interview, and assessment drills to application steps."],
    evidence: ["实习经验较少的国际硕士生和近期毕业生最难的不是找不到工具，而是不知道怎样结合招聘要求讲清自身能力。", "International master's students with limited experience and recent graduates struggled less with access than with translating their skills to real hiring expectations."],
    support: ["按申请节奏匹配简历修改、面试练习和测评中心模拟，让每次练习对应具体求职节点。", "Match CV reviews, interview drills, and assessment-centre simulations to each stage of an application."],
    signal: ["跟踪活动完成情况、反馈有没有被用起来，以及之后是否继续下一项练习。", "Track activity completion, use of feedback, and whether students take up a follow-up step."],
  },
  {
    name: "Transition", title: ["职场适应", "Transition to work"],
    audience: ["已获录用或已入职的毕业生", "Graduates with offers or in work"],
    question: ["提供入职初期沟通、实践与人脉衔接支持。", "Provide early-career communication, practice, and network support."],
    evidence: ["已经开始工作的毕业生反馈，入职前几个月最需要的是职场沟通、文化适应和下一阶段规划。", "Graduates already in work pointed to workplace communication, early-month adjustment, and longer-term planning as their main gaps."],
    support: ["对接行业导师、实践项目、人脉交流与职场沟通练习，承接入职后的实际需要。", "Connect graduates with mentors, practical projects, networking, and workplace communication practice."],
    signal: ["观察毕业生是否能找到并实际使用针对入职初期问题的支持项目。", "Observe whether graduates find and use resources tailored to their first months at work."],
  },
] as const

export const iterations = [
  { label: ["早期方向", "Early direction"], title: ["招聘流程模拟", "Recruitment simulation"], body: ["团队最初从简历、面试和测评模拟切入，想先帮学生练熟标准招聘环节。", "The team started with CV, interview, and assessment simulations to help students practise hiring steps."], tradeoff: ["能覆盖求职准备阶段，但帮不到还没想好方向、或已经准备入职的人。", "Helpful for active applicants, with little cover for early exploration or workplace transition."] },
  { label: ["路径重构", "Pathway redesign"], title: ["改按三个职业阶段组织服务", "Organise support across three stages"], body: ["产品负责人指出，单纯做模拟训练和已有服务重复，应该帮学生理解自我定位与职场适应。团队据此把六类画像与现有资源重新对应到 Discover、Prepare 和 Transition。", "Product-owner feedback noted that drill tools already existed and asked how the service could address direction and adjustment. The team mapped six personas and existing resources into Discover, Prepare, and Transition."], tradeoff: ["统一入口能覆盖全周期，但前提是每次推荐都要讲清楚“为什么现在先做这一步”。", "A single entry covers more needs, provided each recommendation clearly explains why that first step fits."] },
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
    <section className="report-lead">
      <div className="shell report-lead-inner">
        <p className="eyebrow">{t("阶段一 · 问题", "STAGE 01 · PROBLEM")}</p>
        <h2>{t("问题 · 职业服务入口分散与阶段匹配困难", "Problem · Fragmented career services and stage-matching friction")}</h2>
        <p>{t("从访谈和用户旅程看，学生并非不知道有职业服务，而是难以判断哪项活动匹配自己的当下阶段。把服务按阶段拆成清晰入口，才能降低筛选成本。", "Interviews and journey mapping showed students rarely lack awareness of services—they get stuck identifying which activity matches their current stage. Organising support by stage reduces selection friction.")}</p>
      </div>
    </section>
    <section className="shell report-matrix">
      <div className="case-section-head"><h2>{t("方案 · 按三个职业阶段重组服务路径", "Approach · Three-stage service pathway by career stage")}</h2><p>Discover · Prepare · Transition</p></div>
      <table>
        <thead><tr><th scope="col">{t("阶段", "Stage")}</th><th scope="col">{t("服务如何匹配", "How support fits")}</th><th scope="col">{t("建议跟踪指标", "Signals to track")}</th></tr></thead>
        <tbody>{stages.map(stage => <tr key={stage.name}>
          <th scope="row">{stage.title[i]}</th>
          <td data-label={t("服务如何匹配", "How support fits")}>{stage.support[i]}</td>
          <td data-label={t("建议跟踪指标", "Signals to track")}>{stage.signal[i]}</td>
        </tr>)}</tbody>
      </table>
    </section>
    <section className="shell responsibility">
      <h2>{t("结果 · 访谈证据整理与交互报告交付", "Result · Interview synthesis and interactive report")}</h2>
      <div>
        <p>{t("团队结合用户访谈提炼出六类画像，再根据用户旅程与产品负责人反馈，把早期的招聘模拟构想扩展为 Discover（方向探索）、Prepare（求职准备）与 Transition（职场适应）三阶段路径。其中我参与整理访谈洞察与用户旅程证据，推进了早期概念探索，并把研究成果整理成这份交互报告。", "The team distilled interviews into six personas and, after journey analysis and product-owner feedback, expanded an early recruitment simulation into Discover, Prepare, and Transition. I helped synthesise interview and journey evidence, drove early concept exploration, and built the findings into this interactive report.")}</p>
        <p>{t("报告中的验证指标用来说明后续怎样评估方案效果；当前展示的是研究发现与服务路径设计，不包含真实上线后的参与统计。", "The metrics show how the proposal can be evaluated later; this page documents research insights and pathway design rather than live participation figures.")}</p>
      </div>
    </section>
  </>
}