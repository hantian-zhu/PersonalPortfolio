export type JobSmartLanguage = "zh" | "en"

export const stages = [
  {
    name: "Discover", title: ["方向探索", "Explore direction"],
    audience: ["在读学生", "Current students"],
    question: ["职业目标还不清楚，第一步怎么选？", "Where do students start when their goals are unclear?"],
    evidence: ["在读学生和准备从学术转向行业的博士生，需要先理解自己的优势和选择。", "Students exploring careers and doctoral students moving into industry need to understand their strengths and options."],
    support: ["梳理兴趣和技能，形成一个职业目标，并推荐一项入门活动。", "Reflect on interests and skills, formulate a career goal and suggest a first activity."],
    signal: ["检查学生能否说清第一步，以及是否开始所选活动。", "Check whether students can identify their next step and start the suggested activity."],
  },
  {
    name: "Prepare", title: ["求职准备", "Prepare to apply"],
    audience: ["求职者", "Job seekers"],
    question: ["有明确方向后，怎样把准备变成行动？", "How does a career goal turn into practical preparation?"],
    evidence: ["经验有限的国际硕士生和正在求职的近期毕业生，需要把能力讲清楚，并了解真实的招聘要求。", "International master's students with limited experience and recent graduates looking for work need to communicate their skills and understand hiring expectations."],
    support: ["结合申请阶段安排简历反馈、面试练习或测评中心模拟。", "Map CV feedback, interview practice or assessment-centre simulations to the application stage."],
    signal: ["跟踪活动是否完成、反馈是否使用，以及下一次练习是否启动。", "Track completion, use of feedback and whether students start a follow-up activity."],
  },
  {
    name: "Transition", title: ["职场适应", "Transition to work"],
    audience: ["获得录用或已工作的毕业生", "Graduates with an offer or in work"],
    question: ["进入职场后，职业服务还能提供什么？", "How can career support remain relevant after an offer?"],
    evidence: ["已工作的国际毕业生和有经验的毕业生提出了职场沟通、适应和长期发展需要。", "International graduates in work and experienced graduates raised needs around workplace communication, adjustment and longer-term development."],
    support: ["连接导师、实践项目、职业社交和职场沟通练习。", "Connect students with mentoring, practical projects, networking and workplace communication practice."],
    signal: ["观察毕业生是否能找到并使用与入职初期挑战相关的支持。", "Observe whether graduates find and use support relevant to their first months at work."],
  },
] as const

export const iterations = [
  { label: ["早期方案", "Early direction"], title: ["招聘流程模拟", "Recruitment simulation"], body: ["团队先以简历、面试及招聘测评等模拟任务切入，帮助学生练习真实招聘流程。", "The team began with simulations covering applications, interviews and recruitment assessments."], tradeoff: ["擅长解决求职准备，但覆盖较少的职业探索和入职适应需求。", "Useful for applicants, with limited support for career exploration and workplace adjustment."] },
  { label: ["方案调整", "Pathway redesign"], title: ["从职业阶段组织服务", "Organise support by career stage"], body: ["产品负责人反馈，现有服务已经包含部分训练，方案还应回应学生怎样理解自身职业发展并适应职场。团队把用户困难与现有资源对应到三段路径。", "The product owner noted that training already existed and asked how the service could support professional identity and adjustment. The team mapped barriers and existing resources to three stages."], tradeoff: ["同一入口可以覆盖更多需求，推荐理由和第一步仍需说清楚。", "A shared entry point covers more needs, provided the recommendation and first action are clear."] },
  { label: ["演示迭代", "Demonstration revision"], title: ["展示一次完整的参与过程", "Show a complete participation journey"], body: ["后续反馈要求从学生的困惑开始，演示怎样选择活动、获得反馈并找到下一步。", "Later feedback asked the team to start with a student’s uncertainty and show how they choose an activity, receive feedback and move forward."], tradeoff: ["情景能解释设计如何运作，真实参与和持续使用还需要另外验证。", "A scenario explains the service logic. Participation and retention need separate validation."] },
] as const

export function JobSmartHero({ language, preview = false }: { language: JobSmartLanguage; preview?: boolean }) {
  const i = language === "zh" ? 0 : 1
  const t = (zh: string, en: string) => i === 0 ? zh : en
  return <section className="jobsmart-report-hero">
    <div className="jobsmart-report-shell">
      <p className="jobsmart-overline">{t("职业服务研究 · JobSmart Pathway", "Career service research · JobSmart Pathway")}</p>
      {preview
        ? <p className="jobsmart-report-title">{t("职业支持已经有了，", "Career support exists.")}<br /><em>{t("怎样走出下一步？", "What comes next?")}</em></p>
        : <h1 className="jobsmart-report-title">{t("职业支持已经有了，", "Career support exists.")}<br /><em>{t("怎样走出下一步？", "What comes next?")}</em></h1>}
      <div className="jobsmart-report-abstract">
        <p>{t("从用户画像、服务旅程到流程设计，分析学生怎样找到适合其职业阶段的支持。", "Use personas, the service journey and process design to examine how students find support that fits their career stage.")}</p>
        {preview ? <span className="jobsmart-report-cta">{t("阅读服务模型", "Explore the service model")} ↓</span>
          : <a className="jobsmart-report-cta" href="#research">{t("阅读服务模型", "Explore the service model")} <span aria-hidden="true">↓</span></a>}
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
        <p className="eyebrow">{t("职业服务研究 · 核心判断", "CAREER SERVICE RESEARCH · FINDING")}</p>
        <h2>{t("知道有职业服务，", "Knowing support exists")}<br /><em>{t("和知道下一步做什么，是两回事。", "and knowing what to do next are different.")}</em></h2>
        <p>{t("从用户访谈与旅程看，在读学生、求职者和已工作的毕业生，在不同节点需要的支持不同。把资源和当前目标匹配，是让服务更容易使用的关键。", "Interviews and journey mapping suggest that students, job seekers and working graduates need different support at different points. Matching resources to the current goal makes career services easier to navigate.")}</p>
      </div>
    </section>
    <section className="shell report-matrix">
      <div className="case-section-head"><h2>{t("职业支持的三个阶段", "Three stages of career support")}</h2><p>{t("服务路径 · 定性比较", "SERVICE PATHWAY · QUALITATIVE COMPARISON")}</p></div>
      <table>
        <thead><tr><th scope="col">{t("阶段", "Stage")}</th><th scope="col">{t("服务如何匹配", "How support fits")}</th><th scope="col">{t("如何验证", "What to measure")}</th></tr></thead>
        <tbody>{stages.map(stage => <tr key={stage.name}>
          <th scope="row">{stage.title[i]}</th>
          <td data-label={t("服务如何匹配", "How support fits")}>{stage.support[i]}</td>
          <td data-label={t("如何验证", "What to measure")}>{stage.signal[i]}</td>
        </tr>)}</tbody>
      </table>
    </section>
    <section className="shell responsibility">
      <h2>{t("结论是怎么得出的", "How I reached the finding")}</h2>
      <div>
        <p>{t("团队从访谈提炼出六类画像，归纳为三组；结合旅程和产品负责人反馈，把早期招聘模拟扩展为覆盖方向探索、求职准备与职场适应的路径。我参与整理研究证据和早期概念探索。", "The team synthesised six interview-based personas into three groups. Journey evidence and product-owner feedback broadened an initial recruitment simulation into a pathway from exploration to workplace adjustment. I helped consolidate research evidence and contributed to early concept exploration.")}</p>
        <p>{t("这些指标用于验证建议，现有材料记录的是研究与方案迭代。", "The measures provide ways to test the proposal. The available evidence documents research and design iterations.")}</p>
      </div>
    </section>
  </>
}