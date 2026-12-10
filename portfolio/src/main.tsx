import { useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource/ibm-plex-sans/latin-400.css"
import "@fontsource/ibm-plex-sans/latin-500.css"
import "@fontsource/ibm-plex-sans/latin-600.css"
import "@fontsource-variable/noto-sans-sc"
import "@fontsource-variable/noto-serif-sc"
import "./style.css"

type Language = "zh" | "en"
type Copy = readonly [string, string]
type Category = "all" | "product" | "analysis" | "systems"
type Page = "home" | "projects" | "about" | "resume" | "contact"
type Translate = (zh: string, en: string) => string

const profile = "https://github.com/z1838716443-jpg"
const repository = profile + "/PersonalPortfolio"
const pages: Record<Page, Copy> = {
  home: ["首页", "Home"], projects: ["项目", "Projects"], about: ["关于我", "About"],
  resume: ["履历", "Résumé"], contact: ["联系我", "Contact"],
}
const categories: Record<Category, Copy> = {
  all: ["全部项目", "All projects"], product: ["产品设计", "Product design"],
  analysis: ["商业分析", "Business analysis"], systems: ["信息系统", "Information systems"],
}
const projects = [
  {
    id: "zeekr-flow", category: "product",
    title: ["极氪 Flow · 公共充电信息共享与到站协同", "ZEEKR Flow · Public charging coordination"],
    description: ["课程合作原型。共享充电状态和预计到站时间，帮助车主在出发前选择站点。", "A collaborative course prototype that shares charger status and arrival estimates to help drivers choose a station."],
    action: ["查看充电协同原型", "Explore charging prototype"],
  },
  {
    id: "social-unlock", category: "product",
    title: ["Prezzee Social Unlock · 社交参与与礼赠机制设计", "Prezzee Social Unlock · Gifting for social participation"],
    description: ["毕业合作项目。从经济压力限制社交参与的问题出发，设计团购、礼赠名额与同行机制。", "A capstone with Prezzee exploring group pricing, gifted places and an optional buddy to reduce barriers to social participation."],
    action: ["查看服务设计原型", "Explore service prototype"],
  },
  {
    id: "temu", category: "analysis",
    title: ["Temu · 平台增长与交易治理分析", "Temu · Platform growth and marketplace governance"],
    description: ["独立课程研究。分析低价获客如何转化为复购，以及平台扩大规模后如何维持交易质量。", "Independent coursework on converting price-led acquisition into repeat purchases and maintaining transaction quality at scale."],
    action: ["阅读分析案例", "Read the analysis"],
  },
  {
    id: "space-reservation", category: "systems",
    title: ["门店预约管理与运营协同", "Venue Reservation and Operations"],
    description: ["个人流程设计案例。用统一预约记录连接顾客和店员，演示状态流转、时段冲突校验与处理反馈。", "A personal workflow case linking guests and staff through one booking record, with status transitions, conflict checks and decision feedback."],
    action: ["查看流程与系统原型", "Explore workflow prototype"],
  },
] as const

const education = [
  { period: ["2025 年 8 月起", "From August 2025"], title: ["悉尼大学", "University of Sydney"], detail: ["商学硕士 · 商业信息系统", "Master of Commerce · Business Information Systems"] },
  { period: ["本科", "Undergraduate"], title: ["纽卡斯尔大学", "University of Newcastle"], detail: ["经新加坡 PSB Academy 修读", "Studied through PSB Academy, Singapore"] },
] as const
const capability = [
  { title: ["研究与分析", "Research and analysis"], detail: ["梳理用户需求、业务证据和商业模式，形成有依据的判断。", "Bring user needs, business evidence and models together to make a reasoned case."] },
  { title: ["流程与系统", "Process and systems"], detail: ["把业务规则转化为流程、系统组件和可追踪的数据变化。", "Make rules explicit through workflows, system components and traceable data changes."] },
  { title: ["原型与验证", "Prototyping and validation"], detail: ["用交互原型呈现关键步骤，检验产品构想和业务规则。", "Use interactive prototypes to walk through key steps and test product ideas and business rules."] },
] as const

function preference(key: string) {
  try { return localStorage.getItem(key) } catch { return null }
}

function readRoute() {
  const [section, filter] = window.location.hash.slice(1).split("/")
  const slug = section === "work" ? "projects" : section
  const page: Page = Object.prototype.hasOwnProperty.call(pages, slug) ? slug as Page : "home"
  const category: Category = page === "projects" && Object.prototype.hasOwnProperty.call(categories, filter) ? filter as Category : "all"
  return { page, category }
}

const arrow = <span aria-hidden="true">↗</span>
const next = <span aria-hidden="true">→</span>
const projectHref = (id: string, language: Language) => `./${id}/${language === "en" && (id === "temu" || id === "space-reservation") ? "?lang=en" : ""}`

function ProjectCard({ project, language, compact = false }: { project: typeof projects[number], language: Language, compact?: boolean }) {
  const index = language === "zh" ? 0 : 1
  const t: Translate = (zh, en) => language === "zh" ? zh : en
  return <article className={`project project-${project.id}${compact ? " project-compact" : ""}`}>
    <a className="project-link" href={projectHref(project.id, language)}>
      <div className="preview">
        {project.id === "social-unlock" ?
          <><img src="./social-unlock-preview.jpg" alt="" width="1440" height="960" decoding="async" /><div className="social-caption"><strong>{t("留一个位置，", "Make room")}<br />{t("一起见面。", "for connection.")}</strong><span>{t("社交解锁 · Prezzee 课程合作", "Social Unlock · Prezzee collaboration")}</span></div></> :
          <img src={`./previews/${project.id}.jpg${project.id === "temu" ? "?v=zh" : ""}`} alt="" width="1280" height="720" decoding="async" />}
      </div>
      <div className="project-copy">
        <p className="eyebrow">{categories[project.category][index]}</p>
        <h3>{project.title[index]}</h3>
        <p>{project.description[index]}</p>
        <span className="project-action">{project.action[index]} {arrow}</span>
      </div>
    </a>
  </article>
}

function PageHead({ title, summary }: { title: string, summary: string }) {
  return <div className="page-head"><h1>{title}</h1><p>{summary}</p></div>
}

function Home({ language, t }: { language: Language, t: Translate }) {
  return <>
    <section className="home-hero" aria-labelledby="home-title">
      <div className="hero-copy">
        <p className="eyebrow">{t("商业信息系统 · 个人作品集", "Business information systems · Portfolio")}</p>
        <h1 id="home-title">{t("商业分析与", "Business analysis")}<br />{t("数字产品设计", "& digital product design")}</h1>
        <p>{t("我从用户需求和业务流程出发，用交互原型呈现方案，用商业模型分析增长与经营决策。", "I start with user needs and business processes, then build interactive prototypes and analyse decisions through business models.")}</p>
        <div className="actions"><a className="button primary" href="#projects">{t("浏览项目", "Explore projects")} {next}</a><a className="text-link" href="#about">{t("关于我", "About me")} {next}</a></div>
      </div>
      <div className="intro-mark">
        <span className="mark-axis" aria-hidden="true" />
        <div className="mark-text"><span>{t("悉尼大学", "University of Sydney")}</span><strong>{t("商业信息系统", "Business Information Systems")}</strong><span>{t("商学硕士方向", "Master of Commerce")}</span></div>
      </div>
    </section>
    <section className="selected" aria-labelledby="selected-title">
      <div className="section-head"><h2 id="selected-title">{t("项目选集", "Selected projects")}</h2><a className="text-link" href="#projects">{t("按类别浏览", "Browse by category")} {next}</a></div>
      <div className="work-grid">{projects.map(project => <ProjectCard key={project.id} project={project} language={language} />)}</div>
    </section>
  </>
}

function Projects({ category, language, t }: { category: Category, language: Language, t: Translate }) {
  const index = language === "zh" ? 0 : 1
  const items = category === "all" ? projects : projects.filter(project => project.category === category)
  return <>
    <PageHead title={t("项目", "Projects")} summary={t("从商业模式分析、用户研究到业务流程设计。", "Selected work in business model analysis, user research and workflow design.")} />
    <nav className="category-nav" aria-label={t("项目分类", "Project categories")}>
      {(Object.keys(categories) as Category[]).map(key => <a key={key} href={key === "all" ? "#projects" : "#projects/" + key} aria-current={category === key ? "page" : undefined}>{categories[key][index]} <span>{key === "all" ? projects.length : projects.filter(project => project.category === key).length}</span></a>)}
    </nav>
    <div className={`work-grid projects-view${items.length === 1 ? " single-project" : ""}`}>
      {items.map(project => <ProjectCard key={project.id} project={project} language={language} compact={items.length === 1} />)}
    </div>
  </>
}

function About({ language, t }: { language: Language, t: Translate }) {
  const index = language === "zh" ? 0 : 1
  return <>
    <PageHead title={t("关于我", "About me")} summary={t("把业务问题拆清楚，再做出可以体验、可以讨论的方案。", "Break down a business problem, then make a solution people can try and discuss.")} />
    <div className="about-layout">
      <section className="about-identity" aria-labelledby="about-name">
        <div className="monogram" aria-hidden="true">HZ</div>
        <h2 id="about-name">{t("朱汉天", "Hantian Zhu")}</h2>
        <p>{t("悉尼大学 · 商业信息系统", "University of Sydney · Business Information Systems")}</p>
        <a className="text-link" href="#resume">{t("查看履历", "View résumé")} {next}</a>
      </section>
      <section className="about-context" aria-labelledby="approach">
        <h2 id="approach">{t("我怎么做项目", "How I approach projects")}</h2>
        <p>{t("我在悉尼大学学习商业信息系统，作品涉及用户研究、信息系统设计与数字商业模式。做项目时，我会先弄清参与者的需求与限制，再用流程、模型或交互原型检验方案。", "I study Business Information Systems at the University of Sydney. My work spans user research, systems design and digital business models. I start by understanding what people need and what constrains them, then use a workflow, model or prototype to test the approach.")}</p>
        <dl className="capabilities">{capability.map(item => <div key={item.title[1]}><dt>{item.title[index]}</dt><dd>{item.detail[index]}</dd></div>)}</dl>
      </section>
    </div>
  </>
}

function Resume({ language, t }: { language: Language, t: Translate }) {
  const index = language === "zh" ? 0 : 1
  return <>
    <PageHead title={t("个人履历", "Résumé")} summary={t("朱汉天 · 商业分析与信息系统", "Hantian Zhu · Business analysis and information systems")} />
    <div className="resume">
      <section aria-labelledby="experience"><h2 id="experience">{t("实习经历", "Experience")}</h2>
        <article className="resume-entry"><p>{t("2026 年 12 月起", "From December 2026")}</p><div><h3>{t("立信会计师事务所", "BDO China")}</h3><strong>{t("能源与可持续发展咨询实习", "Energy & Sustainability Consulting Intern")}</strong><p>{t("参与行业资料调研、渠道核查和进口数据分析，整理证据并归纳业务建议。", "Research industry information, verify market channels and analyse import data to support business recommendations.")}</p></div></article>
      </section>
      <section aria-labelledby="education"><h2 id="education">{t("教育背景", "Education")}</h2>
        {education.map(item => <article className="resume-entry" key={item.title[1]}><p>{item.period[index]}</p><div><h3>{item.title[index]}</h3><p>{item.detail[index]}</p></div></article>)}
      </section>
      <section aria-labelledby="resume-projects"><h2 id="resume-projects">{t("相关项目", "Project work")}</h2>
        <ul className="resume-projects">{projects.map(project => <li key={project.id}><a href={projectHref(project.id, language)}>{project.title[index]} {arrow}</a></li>)}</ul>
      </section>
    </div>
  </>
}

function Contact({ t }: { t: Translate }) {
  return <>
    <PageHead title={t("联系我", "Contact")} summary={t("欢迎交流商业分析、产品设计与信息系统方面的岗位和项目。", "I’m open to discussing roles and projects in business analysis, product design and information systems.")} />
    <div className="contact-links">
      <a href={profile}><div><h2>{t("GitHub 个人主页", "GitHub profile")}</h2><p>{t("查看公开资料与项目动态", "View my public profile and project activity")}</p></div>{arrow}</a>
      <a href={repository + "/issues"}><div><h2>{t("项目反馈", "Project feedback")}</h2><p>{t("在 GitHub 公开讨论原型和案例", "Discuss prototypes and cases publicly on GitHub")}</p></div>{arrow}</a>
    </div>
    <a className="text-link" href="#resume">{t("查看个人履历", "View résumé")} {next}</a>
  </>
}

function App() {
  const [language, setLanguage] = useState<Language>(() => preference("portfolio-language") === "en" ? "en" : "zh")
  const [theme, setTheme] = useState(() => preference("portfolio-theme") === "light" ? "light" : "dark")
  const [{ page, category }, setRoute] = useState(readRoute)
  const index = language === "zh" ? 0 : 1
  const t: Translate = (zh, en) => language === "zh" ? zh : en

  useEffect(() => {
    const onHashChange = () => {
      setRoute(readRoute())
      window.scrollTo(0, 0)
      document.getElementById("content")?.focus({ preventScroll: true })
    }
    window.addEventListener("hashchange", onHashChange)
    return () => window.removeEventListener("hashchange", onHashChange)
  }, [])

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en"
    document.documentElement.dataset.theme = theme
    document.title = pages[page][index] + (language === "zh" ? " · 朱汉天作品集" : " · Hantian Zhu Portfolio")
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#141414" : "#f6f5f1")
    try {
      localStorage.setItem("portfolio-language", language)
      localStorage.setItem("portfolio-theme", theme)
    } catch { /* Preferences still work for the current visit. */ }
  }, [language, theme, page, index])

  return <>
    <a className="skip" href="#content" onClick={event => { event.preventDefault(); document.getElementById("content")?.focus() }}>{t("跳到正文", "Skip to content")}</a>
    <header className="mast">
      <div className="shell mast-inner">
        <a className="identity" href="#home"><span className="brand-dot" aria-hidden="true" />{t("作品集", "Portfolio")}</a>
        <nav aria-label={t("主导航", "Main navigation")}>
          {(Object.keys(pages) as Page[]).map(item => <a key={item} href={"#" + item} aria-current={page === item ? "page" : undefined}>{pages[item][index]}</a>)}
        </nav>
        <div className="preferences">
          <button type="button" onClick={() => setLanguage(language === "zh" ? "en" : "zh")} aria-label={t("切换英文", "Switch to Chinese")}>{t("EN", "中文")}</button>
          <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? t("切换浅色模式", "Switch to light mode") : t("切换深色模式", "Switch to dark mode")}><span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span> {theme === "dark" ? t("浅色", "Light") : t("深色", "Dark")}</button>
        </div>
      </div>
    </header>
    <main className="shell" id="content" tabIndex={-1}>
      {page === "home" && <Home language={language} t={t} />}
      {page === "projects" && <Projects category={category} language={language} t={t} />}
      {page === "about" && <About language={language} t={t} />}
      {page === "resume" && <Resume language={language} t={t} />}
      {page === "contact" && <Contact t={t} />}
    </main>
    <footer className="shell footer"><a href="#home">{t("个人作品集", "Personal portfolio")}</a><div><a href="#contact">{t("联系我", "Contact")}</a><a href={repository}>GitHub {arrow}</a></div></footer>
  </>
}

createRoot(document.getElementById("root")!).render(<App />)
