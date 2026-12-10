type Copy = { t: (zh: string, en: string) => string; lang: 0 | 1 }

const githubProfile = "https://github.com/z1838716443-jpg"

export const education = [
  {
    school: ["悉尼大学", "University of Sydney"],
    degree: ["商学硕士 · 商业信息系统", "Master of Commerce · Business Information Systems"],
    start: ["2025 年 8 月起", "From August 2025"],
  },
  {
    school: ["纽卡斯尔大学", "University of Newcastle"],
    degree: ["本科", "Undergraduate"],
  },
] as const

const skills = [
  {
    title: ["平台与商业分析", "Marketplace and business analysis"],
    description: ["用精益画布和多边市场模型拆解平台业务，比较获客、留存和交易治理的取舍。", "Use a Lean Canvas and multi-sided market models to explain trade-offs in acquisition, retention and marketplace governance."],
    link: "#projects/temu",
    example: ["Temu 平台分析", "Temu marketplace analysis"],
  },
  {
    title: ["用户研究与产品原型", "User research and product prototyping"],
    description: ["梳理用户参与的障碍，结合活动与礼赠场景，把研究发现转化为可讨论的体验方案。", "Identify barriers to participating and turn research findings into experience concepts that teams can review and test."],
    link: "#projects/social-unlock",
    example: ["Prezzee Social Unlock", "Prezzee Social Unlock"],
  },
  {
    title: ["业务流程与系统设计", "Business processes and systems design"],
    description: ["梳理顾客端和店员端的职责、状态变化与冲突规则，并用交互演示验证流程。", "Map responsibilities, status changes and booking conflicts across customer and staff workflows, then demonstrate how the rules work."],
    link: "#projects/space-reservation",
    example: ["门店预约管理", "Venue reservation"],
  },
] as const

export function EducationList({ lang }: { lang: 0 | 1 }) {
  return <ul className="education-list">
    {education.map(item => <li className="resume-entry" key={item.school[1]}>
      <p>{("start" in item ? item.start : item.degree)[lang]}</p>
      <div><h3>{item.school[lang]}</h3>{"start" in item && <p>{item.degree[lang]}</p>}</div>
    </li>)}
  </ul>
}

export function AboutPage({ t, lang }: Copy) {
  return <>
    <header className="shell page-head profile-head" id="page-start" tabIndex={-1}>
      <a className="quiet-link back" href="#home"><span aria-hidden="true">←</span> {t("返回首页", "Back to home")}</a>
      <h1>{t("关于我", "About me")}</h1>
      <p className="profile-intro">{t(
        "我是朱汉天，在悉尼大学修读商学硕士，方向是商业信息系统。我关注平台怎样留住用户、产品怎样降低参与门槛，以及业务规则怎样落到系统里。做分析时，我会先梳理证据和业务限制，再用模型、流程或交互原型说明方案为什么可行、还有哪些地方需要验证。",
        "I'm Hantian Zhu. My Master of Commerce at the University of Sydney focuses on business information systems. I'm interested in how platforms retain customers, products make participation easier and systems turn business rules into things people can use. I start with the evidence and constraints, then use models, workflows or prototypes to explain the proposed approach and what still needs testing.",
      )}</p>
    </header>
    <div className="shell profile-detail">
      <section aria-labelledby="skills-title">
        <h2 id="skills-title">{t("专业技能", "Skills")}</h2>
        <ul className="skill-grid">
          {skills.map(skill => <li key={skill.link}>
            <h3>{skill.title[lang]}</h3>
            <p>{skill.description[lang]}</p>
            <a className="text-link" href={skill.link}>{skill.example[lang]} <span aria-hidden="true">→</span></a>
          </li>)}
        </ul>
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
        <a href={githubProfile}><span className="contact-title">GitHub <span aria-hidden="true">↗</span></span><span>@z1838716443-jpg</span></a>
        <a href={githubProfile + "/PersonalPortfolio/issues"}><span className="contact-title">{t("作品反馈", "Portfolio feedback")} <span aria-hidden="true">↗</span></span><span>{t("在公开仓库提交问题或建议", "Share questions or suggestions in the public repository")}</span></a>
      </div>
    </section>
  </>
}
