type Copy = { t: (zh: string, en: string) => string; lang: 0 | 1 }

const contactEmail = "z1838716443@163.com"
const githubHandle = "z1838716443-jpg"

export const education = [
  {
    school: ["悉尼大学", "University of Sydney"],
    degree: ["商学硕士 · 商业信息系统", "Master of Commerce · Business Information Systems"],
    start: ["2025 年 8 月起", "From August 2025"],
  },
  {
    school: ["纽卡斯尔大学", "University of Newcastle"],
    degree: ["本科", "Undergraduate"],
    start: ["2022 年", "2022"],
  },
] as const

const skillTracks = [
  {
    title: ["研究与诊断","Research and diagnosis"],
    skills: [
      {
        title: ["业务问题界定", "Business problem framing"],
        description: ["从模糊的需求里厘清要做的决定、业务现状和限制，再拆成可以研究的问题，明确每个判断需要哪些证据。", "Clarify the decision, operating context and constraints. Break an open-ended brief into questions and identify the evidence needed to answer them."],
      },
      {
        title: ["行业与市场研究", "Industry and market research"],
        description: ["梳理市场变化、客户需求、主要参与者和销售渠道。交叉核查公开资料，比较不同企业的做法，说明变化对业务判断有什么影响。", "Map market shifts, customer needs, key players and sales channels. Cross-check public sources, compare how companies operate and explain what those differences mean for the business."],
      },
      {
        title: ["数据分析与口径核查", "Data analysis and quality checks"],
        description: ["整理数据并核对统计口径，按时间、市场和渠道做比较。区分真实趋势和样本变化，标明数据缺口会影响哪些结论。", "Organise data, check definitions and compare periods, markets and channels. Separate underlying trends from changes in coverage and flag conclusions affected by gaps."],
      },
    ],
  },
  {
    title: ["方案与交付","Design and delivery"],
    skills: [
      {
        title: ["商业模式与方案评估", "Business models and option assessment"],
        description: ["借助精益画布和多边市场模型拆解价值主张与收入来源。比较不同方案的收益、投入和执行条件，说明推荐理由以及哪些假设需要验证。", "Use Lean Canvas and multi-sided market models to examine value propositions and revenue streams. Compare benefits, effort and delivery conditions, and identify assumptions to test before acting."],
      },
      {
        title: ["用户研究与流程设计", "User research and process design"],
        description: ["梳理用户需求、流程堵点和各方职责，把关键规则、状态变化和例外情况转成流程图或交互原型，演示方案如何运转。", "Map user needs, process bottlenecks and responsibilities. Turn key rules, status changes and exceptions into workflow diagrams or interactive prototypes that show how a solution would work."],
      },
      {
        title: ["咨询报告与汇报", "Consulting reports and presentations"],
        description: ["根据读者要做的决定组织报告，先讲结论，再说明关键证据和建议。把资料来源、假设与待验证的事项标清楚，便于团队讨论和跟进。", "Structure a report around the reader's decision. Lead with the finding, then explain the evidence and recommendation. Make sources, assumptions and open questions easy for a team to discuss and follow up."],
      },
    ],
  },
] as const

export function EducationList({ lang }: { lang: 0 | 1 }) {
  return <ul className="education-list">
    {education.map(item => <li className="resume-entry" key={item.school[1]}>
      <p>{item.start[lang]}</p>
      <div><h3>{item.school[lang]}</h3><p>{item.degree[lang]}</p></div>
    </li>)}
  </ul>
}

export function AboutPage({ t, lang }: Copy) {
  return <>
    <header className="shell page-head profile-head" id="page-start" tabIndex={-1}>
      <a className="quiet-link back" href="#home"><span aria-hidden="true">←</span> {t("返回首页", "Back to home")}</a>
      <h1>{t("关于我", "About me")}</h1>
      <p className="profile-intro">{t(
        "我是朱汉天，方向是商业咨询与业务分析，在悉尼大学修读商业信息系统方向的商学硕士。我擅长从复杂的业务资料里找出真正影响决策的问题。做分析时，我会先厘清企业要做什么决定，再用行业资料、用户反馈和业务数据找出原因，比较方案的收益、投入和落地条件。",
        "I'm Hantian Zhu. My focus is business consulting and analysis, and my Master of Commerce at the University of Sydney specialises in business information systems. My strength is finding the questions that matter to a decision. I clarify what the business needs to decide, investigate the underlying issues with market, user and operational evidence, and compare the benefits, costs and practical requirements of each option.",
      )}</p>
      <p className="profile-intro">{t(
        "我能把分析整理成报告和汇报材料，讲清楚推荐什么、依据是什么，以及什么变化会影响判断。遇到涉及流程和系统的业务问题，我也能把方案做成流程图或可操作的原型，让团队在实施前看清规则、验证关键环节。",
        "I turn analysis into reports and presentations that explain what I recommend, why, and what would change my judgement. For process or system questions, I can map the workflow or build an interactive prototype so teams can see the rules and test key steps before implementation.",
      )}</p>
    </header>
    <div className="shell profile-detail">
      <section aria-labelledby="skills-title">
        <h2 id="skills-title">{t("专业技能", "Skills")}</h2>
        <div className="skill-tracks">
          {skillTracks.map(track => <section className="skill-track" key={track.title[1]}>
            <h3>{track.title[lang]}</h3>
            <ul>
              {track.skills.map(skill => <li key={skill.title[1]}>
                <h4>{skill.title[lang]}</h4>
                <p>{skill.description[lang]}</p>
              </li>)}
            </ul>
          </section>)}
        </div>
      </section>
      <section aria-labelledby="about-education">
        <h2 id="about-education">{t("教育经历", "Education")}</h2>
        <EducationList lang={lang} />
      </section>
    </div>
  </>
}

export function ContactPage({ t }: Pick<Copy, "t">) {
  return <>
    <header className="shell page-head profile-head" id="page-start" tabIndex={-1}>
      <a className="quiet-link back" href="#home"><span aria-hidden="true">←</span> {t("返回首页", "Back to home")}</a>
      <h1>{t("联系我", "Contact")}</h1>
      <p className="page-subtitle">{t("欢迎交流数字化咨询、商业信息系统及相关岗位机会。", "I'm open to conversations about digital consulting, business information systems and related roles.")}</p>
    </header>
    <section className="shell profile-detail" aria-labelledby="contact-methods">
      <h2 id="contact-methods">{t("联系方式", "Get in touch")}</h2>
      <div className="contact-grid">
        <a href={`mailto:${contactEmail}`}>
          <span className="contact-title">{t("电子邮箱", "Email")} <span aria-hidden="true">↗</span></span>
          <span>{contactEmail}</span>
        </a>
        <a href={`https://github.com/${githubHandle}`}>
          <span className="contact-title">GitHub <span aria-hidden="true">↗</span></span>
          <span>@{githubHandle}</span>
        </a>
      </div>
    </section>
  </>
}
