type Copy = { t: (zh: string, en: string) => string; lang: 0 | 1 }

const contactEmail = "z1838716443@163.com"
const githubHandle = "hantian-zhu"

export const education = [
  {
    school: ["悉尼大学", "University of Sydney"],
    degree: ["商学硕士 · 商业信息系统", "Master of Commerce · Business Information Systems"],
    start: ["2025.08 – 2027.05", "Aug 2025 – May 2027"],
  },
  {
    school: ["纽卡斯尔大学", "University of Newcastle"],
    degree: ["学士学位 · 市场营销与领导力管理", "Undergraduate degree · Marketing & Leadership Management"],
    start: ["2024.11 毕业", "Graduated Nov 2024"],
  },
] as const

const skillTracks = [
  {
    title: ["研究与诊断","Research and diagnosis"],
    skills: [
      {
        title: ["业务问题界定", "Business problem framing"],
        description: ["先确认业务方要做的决定、现状和限制条件，把宽泛的问题拆成可核查的子问题，并列出每条判断需要的数据或访谈依据。", "Confirm the decision on the table, baseline, and constraints, then break a broad brief into checkable questions with the data or interview evidence each requires."],
      },
      {
        title: ["行业与市场研究", "Industry and market research"],
        description: ["梳理市场规模、客户需求、竞争者与销售渠道，交叉比对公开资料和渠道信息，对比不同企业的做法并说明差异。", "Map market size, customer needs, competitors, and sales channels, cross-checking public records and channel sources to compare how companies operate."],
      },
      {
        title: ["数据分析与口径核查", "Data analysis and quality checks"],
        description: ["整理进口、交易和运营数据，核对统计口径后按时间、市场和渠道对比，区分实际变化与样本波动，标出数据缺口的影响。", "Organise import, transaction, and operating data after checking definitions, compare across time, markets, and channels, and flag where coverage shifts or gaps affect conclusions."],
      },
    ],
  },
  {
    title: ["方案与交付","Design and delivery"],
    skills: [
      {
        title: ["商业模式与方案评估", "Business models and option assessment"],
        description: ["用精益画布和多边市场模型拆解价值主张与参与方激励，对比不同选择的收益、成本和限制条件，写明待验证的假设。", "Use Lean Canvas and multi-sided market models to unpack value propositions and incentives, comparing options on return, cost, and constraints while noting open assumptions."],
      },
      {
        title: ["用户研究与流程设计", "User research and process design"],
        description: ["整理访谈和用户旅程中的堵点，理清角色分工、状态流转与冲突校验规则，并用流程图或可交互原型演示规则如何运行。", "Identify pain points from interviews and journeys, define handoffs, status rules, and conflict checks, and build workflows or interactive prototypes to demonstrate the logic."],
      },
      {
        title: ["咨询报告与汇报", "Consulting reports and presentations"],
        description: ["按决策逻辑组织报告，先写核心判断，再列关键证据、取舍对比和参考来源。", "Structure reports around the decision—leading with the main finding, followed by supporting evidence, trade-offs, and sources."],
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
        "悉尼大学商业信息系统商学硕士在读，本科毕业于澳大利亚纽卡斯尔大学（市场营销与领导力管理），求职方向为商业咨询、商业分析 / 业务分析（BA）与数字化咨询。在立信会计师事务所（BDO China）立信德豪管理咨询实习期间，深度参与跨境市场进入与供应链成本研究，通过海关数据口径清洗、关税与价格敏感性建模以及细分品类评估提出选品方案，主推的甜菜根柠檬汁单品入选团队优先索样与市场测试清单。",
        "Master of Commerce (Business Information Systems) candidate at the University of Sydney with a Bachelor of Commerce in Marketing and Leadership Management from the University of Newcastle, targeting business consulting, business analysis (BA), and digital consulting. As an Energy & Sustainability Consulting Intern at BDO China (Lixin BDO Management Consulting), I worked on cross-border market-entry and supply-chain cost studies—cleansing customs trade data, building tariff and price-sensitivity models, and evaluating categories, with a recommended beetroot-lemon SKU selected for the team's priority sampling and market-testing shortlist.",
      )}</p>
      <p className="profile-intro">{t(
        "作品集收录了几种不同的分析与落地方式。做 Temu 案例时，从低价首购切入，拆解折扣、扩品与交易治理对复购和信任的取舍；做门店预约时，将顾客提单、店员审核与同档冲突校验做成可交互双端原型。",
        "This portfolio highlights distinct ways of working across strategy and workflow design. In the Temu case, I examine how discounts, assortment expansion, and marketplace governance shape repeat buying and trust; in the venue reservation project, I turn guest requests, staff reviews, and same-slot conflict checks into a clickable two-sided prototype.",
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
      <p className="page-subtitle">{t("欢迎联系交流商业咨询、数字化咨询与商业分析相关岗位。", "Happy to connect about roles in business consulting, digital consulting, and business analysis.")}</p>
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
