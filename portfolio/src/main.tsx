import { useEffect, useRef, useState } from "react"
import type { MouseEvent } from "react"
import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import "@fontsource/ibm-plex-sans/latin-400.css"
import "@fontsource/ibm-plex-sans/latin-500.css"
import "@fontsource/ibm-plex-sans/latin-600.css"
import "@fontsource-variable/noto-sans-sc"
import "@fontsource-variable/noto-serif-sc"
import "@fontsource/archivo-black/latin-400.css"
import "@fontsource/barlow-condensed/latin-700.css"
import { cases } from "./case-studies"
import { ProjectEvidence } from "./project-evidence"
import { CaseContent } from "./case-content"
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

type Project = typeof projects[number]
type ProjectId = Project["id"]

function readRoute(hash = window.location.hash) {
  const [section, filter] = hash.slice(1).split("/")
  const slug = section === "work" ? "projects" : section
  const page: Page = Object.hasOwn(pages, slug) ? slug as Page : "home"
  const category: Category = page === "projects" && Object.hasOwn(categories, filter) ? filter as Category : "all"
  const project = page === "projects" ? projects.find(item => item.id === filter) : undefined
  return { page, category, project }
}

const arrow = <span aria-hidden="true">↗</span>
const caseHref = (id: ProjectId) => "#projects/" + id
const projectHref = (id: ProjectId, language: Language) => `./${id}/${language === "en" && (id === "temu" || id === "space-reservation") ? "?lang=en" : ""}`

const evidenceLabels: Record<ProjectId, Copy> = {
  "zeekr-flow": ["充电协同", "Charging coordination"],
  "social-unlock": ["社交参与", "Social participation"],
  "temu": ["平台增长", "Marketplace growth"],
  "space-reservation": ["预约协同", "Reservation operations"],
}

function ProjectCard({ project, language }: { project: Project, language: Language }) {
  const index = language === "zh" ? 0 : 1
  const study = cases[project.id]
  return <article className={`project project-${project.id}`}>
    <a className="project-link" href={caseHref(project.id)}>
      <ProjectEvidence id={project.id} language={language} highlight />
      <div className="project-copy" data-motion="rule">
        <p className="eyebrow">{study.role[index]}</p>
        <h3>{study.name[index]}</h3>
        <p>{study.subtitle[index]}</p>
        <span className="open-mark" aria-hidden="true">↗</span>
      </div>
    </a>
  </article>
}

function PageHead({ title, summary, type }: { title: string, summary: string, type: string }) {
  return <header className={`page-head page-head-${type}`}><div className="shell page-head-inner"><h1>{title}</h1><p>{summary}</p></div></header>
}

function Home({ language, t }: { language: Language, t: Translate }) {
  const index = language === "zh" ? 0 : 1
  return <>
    <section className="home-hero" aria-labelledby="home-title">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">{t("商业信息系统 · 个人作品集", "BUSINESS INFORMATION SYSTEMS · PORTFOLIO")}</p>
          <h1 id="home-title">{t("朱汉天", "Hantian Zhu")}</h1>
          {language === "zh" && <p className="signature" lang="en">HANTIAN ZHU</p>}
          <p className="hero-descriptor">{t("商业分析", "Business analysis")}<br /><em>{t("与数字化实践", "& digital practice")}</em></p>
          <p className="hero-intro">{t("悉尼大学商学硕士 · 商业信息系统。用研究、业务流程与原型解释项目决策。", "Master of Commerce, University of Sydney. Research, business workflows and prototypes for better-informed decisions.")}</p>
          <div className="actions"><a className="button primary" href="#projects">{t("浏览项目", "Explore the work")} {arrow}</a><a className="inset-link" href="#about">{t("关于我", "About me")}</a></div>
        </div>
        <a className="hero-feature" href={caseHref("zeekr-flow")} aria-label={t("查看极氪 Flow 案例", "View the ZEEKR Flow case")}>
          <ProjectEvidence id="zeekr-flow" language={language} highlight eager />
          <span className="hero-feature-link">{t("公共充电信息共享与到站协同", "Public charging coordination")} {arrow}</span>
        </a>
      </div>
    </section>
    <nav className="project-band" aria-label={t("快速进入案例", "Case shortcuts")}>
      <div className="shell">{projects.map(project => <a key={project.id} href={caseHref(project.id)}>{evidenceLabels[project.id][index]} {arrow}</a>)}</div>
    </nav>
    <section className="shell selected" aria-labelledby="selected-title">
      <div className="section-head" data-motion="rule"><h2 id="selected-title">{t("项目选集", "Selected work")}</h2><p>{t("从产品原型到商业研究，看每个项目的判断和实现。", "Product prototypes and business research, with the decisions and evidence behind each.")}</p></div>
      <div className="work-grid">{projects.map(project => <ProjectCard key={project.id} project={project} language={language} />)}</div>
    </section>
    <section className="home-about">
      <div className="shell home-about-inner">
        <h2>{t("研究问题，", "Study the problem,")}<br /><em>{t("把方案做出来。", "then make the idea tangible.")}</em></h2>
        <div><p>{t("我的作品涉及平台增长、用户参与和业务流程。现在也在积累能源与可持续发展咨询的实习经验。", "My work spans platform growth, social participation and business workflows. I am also building experience through an energy and sustainability consulting internship.")}</p>
          <a className="button primary" href="#resume">{t("查看履历", "View résumé")} {arrow}</a></div>
      </div>
    </section>
  </>
}

function Projects({ category, language, t }: { category: Category, language: Language, t: Translate }) {
  const index = language === "zh" ? 0 : 1
  const items = category === "all" ? projects : projects.filter(project => project.category === category)
  return <>
    <PageHead title={t("项目选集", "Selected work")} summary={t("四个案例，包含交互原型、商业分析和信息系统设计。", "Four cases spanning interactive prototypes, business analysis and information systems.")} type="projects" />
    <div className="shell projects-body">
      <nav className="category-nav" aria-label={t("项目分类", "Project categories")}>
        {(Object.keys(categories) as Category[]).map(key => <a key={key} href={key === "all" ? "#projects" : "#projects/" + key} aria-current={category === key ? "page" : undefined}>{categories[key][index]}</a>)}
      </nav>
      <div className={`work-grid projects-view${items.length === 1 ? " single-project" : ""}`}>
        {items.map(project => <ProjectCard key={project.id} project={project} language={language} />)}
      </div>
    </div>
  </>
}

function CasePage({ project, language, t }: { project: Project, language: Language, t: Translate }) {
  const index = language === "zh" ? 0 : 1
  const study = cases[project.id]
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length]
  return <article className={`case case-${project.id}`}>
    <header className="case-hero">
      <div className="shell case-hero-inner">
        <div className="case-intro">
          <a className="case-back" href="#projects">← {t("全部项目", "All projects")}</a>
          <p className="eyebrow">{study.role[index]}</p>
          <h1>{project.id === "space-reservation" && language === "zh" ? <><span className="title-phrase">门店预约管理</span><span className="title-phrase">与运营协同</span></> : study.name[index]}</h1>
          <p className="case-subtitle">{study.subtitle[index]}</p>
          <a className="button primary" href={projectHref(project.id, language)}>{project.action[index]} {arrow}</a>
        </div>
        <ProjectEvidence id={project.id} language={language} highlight eager />
      </div>
    </header>
    <CaseContent id={project.id} language={language} />
    <div className="case-end">
      <div className="shell case-end-inner"><a className="button primary" href={projectHref(project.id, language)}>{project.action[index]} {arrow}</a>
      <a className="next-case" href={caseHref(nextProject.id)}><span>{t("下一个案例", "Next case")}</span><strong>{cases[nextProject.id].name[index]}</strong>{arrow}</a></div>
    </div>
  </article>
}

function About({ language, t }: { language: Language, t: Translate }) {
  const index = language === "zh" ? 0 : 1
  return <>
    <section className="about-intro">
      <div className="shell about-intro-inner">
        <div><p className="eyebrow">{t("关于我", "ABOUT")}</p><h1>{t("朱汉天", "Hantian Zhu")}</h1><p className="about-english" lang="en">{language === "zh" && "HANTIAN ZHU"}</p></div>
        <div className="about-bio"><h2>{t("商业信息系统", "Business information systems")}</h2><p>{t("我在悉尼大学学习商业信息系统，做过平台研究、产品原型与业务流程设计。分析一个问题时，我先厘清参与者和限制，再用模型或原型把判断讲清楚。", "I study Business Information Systems at the University of Sydney. I start by understanding the people and constraints, then turn a decision into a model or prototype people can discuss.")}</p><a className="button primary" href="#resume">{t("查看履历", "View résumé")} {arrow}</a></div>
      </div>
    </section>
    <section className="shell practice">
      <h2>{t("我的工作方法", "How I work")}</h2>
      <dl>{capability.map(item => <div key={item.title[1]}><dt>{item.title[index]}</dt><dd>{item.detail[index]}</dd></div>)}</dl>
    </section>
  </>
}

function Resume({ language, t }: { language: Language, t: Translate }) {
  const index = language === "zh" ? 0 : 1
  return <>
    <PageHead title={t("个人履历", "Résumé")} summary={t("朱汉天 · 商业分析与信息系统", "Hantian Zhu · Business analysis and information systems")} type="resume" />
    <div className="shell resume">
      <section aria-labelledby="experience"><h2 id="experience">{t("实习经历", "Experience")}</h2>
        <article className="resume-entry"><p>{t("2026 年 12 月起", "From December 2026")}</p><div><h3>{t("立信会计师事务所", "BDO China")}</h3><strong>{t("能源与可持续发展咨询实习", "Energy & Sustainability Consulting Intern")}</strong><p>{t("参与行业资料调研、渠道核查和进口数据分析，整理证据并归纳业务建议。", "Research industry information, verify market channels and analyse import data to support business recommendations.")}</p></div></article>
      </section>
      <section aria-labelledby="education"><h2 id="education">{t("教育背景", "Education")}</h2>
        {education.map(item => <article className="resume-entry" key={item.title[1]}><p>{item.period[index]}</p><div><h3>{item.title[index]}</h3><p>{item.detail[index]}</p></div></article>)}
      </section>
      <section aria-labelledby="resume-projects"><h2 id="resume-projects">{t("相关项目", "Project work")}</h2>
        <ul className="resume-projects">{projects.map(project => <li key={project.id}><a href={caseHref(project.id)}>{cases[project.id].name[index]} {arrow}</a></li>)}</ul>
      </section>
    </div>
  </>
}

function Contact({ t }: { t: Translate }) {
  return <div className="contact-page">
    <PageHead title={t("联系我", "Contact")} summary={t("欢迎交流商业分析、数字化咨询与信息系统相关的岗位和项目。", "Get in touch about business analysis, digital consulting and information systems roles or projects.")} type="contact" />
    <div className="shell contact-links">
      <a href={profile}><div><h2>{t("GitHub 个人主页", "GitHub profile")}</h2><p>{t("查看公开资料与项目动态", "View my public profile and project activity")}</p></div>{arrow}</a>
      <a href={repository + "/issues"}><div><h2>{t("项目反馈", "Project feedback")}</h2><p>{t("通过仓库讨论原型和案例", "Discuss a prototype or case in the repository")}</p></div>{arrow}</a>
      <a href="#resume"><div><h2>{t("个人履历", "Résumé")}</h2><p>{t("教育、实习与项目经历", "Education, experience and project work")}</p></div>{arrow}</a>
    </div>
  </div>
}

function App() {
  const [language, setLanguage] = useState<Language>(() => preference("portfolio-language") === "en" ? "en" : "zh")
  const [theme, setTheme] = useState(() => preference("portfolio-editorial-theme") === "dark" ? "dark" : "light")
  const [route, setRoute] = useState(readRoute)
  const activeTransition = useRef<ViewTransition | null>(null)
  const { page, category, project } = route
  const index = language === "zh" ? 0 : 1
  const t: Translate = (zh, en) => language === "zh" ? zh : en
  const routeKey = page + (project?.id ?? category)

  useEffect(() => {
    const onHashChange = () => {
      activeTransition.current?.skipTransition()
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
    document.title = (project ? cases[project.id].name[index] : pages[page][index]) + (language === "zh" ? " · 朱汉天作品集" : " · Hantian Zhu Portfolio")
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#211a16" : "#f5e8d5")
    try {
      localStorage.setItem("portfolio-language", language)
      localStorage.setItem("portfolio-editorial-theme", theme)
    } catch { /* Preferences still work for the current visit. */ }
  }, [language, theme, page, project, index])

  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add("in-view")
        observer.unobserve(entry.target)
      }
    }, { threshold: .3 })
    document.querySelectorAll("[data-motion]").forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [routeKey])


  function navigate(event: MouseEvent<HTMLDivElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    if (!(event.target instanceof Element)) return
    const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]')
    const hash = link?.getAttribute("href")
    if (!hash || hash === "#content") return
    event.preventDefault()
    if (window.location.hash === hash) {
      window.scrollTo(0, 0)
      return
    }

    const target = readRoute(hash)
    activeTransition.current?.skipTransition()
    const selector = target.project ? `[data-cover="${target.project.id}"]` : undefined
    const oldCover = selector ? link?.querySelector<HTMLElement>(selector) : undefined
    history.pushState(null, "", hash)

    function update(sharedImage: boolean) {
      if (window.location.hash !== hash) return
      flushSync(() => setRoute(target))
      window.scrollTo(0, 0)
      document.getElementById("content")?.focus({ preventScroll: true })
      if (sharedImage && selector) {
        const newCover = document.querySelector<HTMLElement>(".case-hero " + selector)
        if (newCover) newCover.style.viewTransitionName = "case-cover"
      }
    }

    if (!oldCover || !document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      update(false)
      return
    }
    oldCover.style.viewTransitionName = "case-cover"
    const transition = document.startViewTransition(() => update(true))
    activeTransition.current = transition
    const reset = () => {
      if (activeTransition.current !== transition) return
      document.querySelectorAll<HTMLElement>('[data-cover]').forEach(cover => { cover.style.viewTransitionName = "" })
      activeTransition.current = null
    }
    void transition.finished.then(reset, reset)
  }

  return <div className="site" onClick={navigate}>
    <a className="skip" href="#content" onClick={event => { event.preventDefault(); document.getElementById("content")?.focus() }}>{t("跳到正文", "Skip to content")}</a>
    <header className="mast">
      <div className="shell mast-inner">
        <a className="identity" href="#home"><span aria-hidden="true" className="brand">HZ<span>.</span></span><span>{t("朱汉天", "Hantian Zhu")}</span></a>
        <nav aria-label={t("主导航", "Main navigation")}>
          {(Object.keys(pages) as Page[]).map(item => <a key={item} href={"#" + item} aria-current={page === item ? "page" : undefined}>{pages[item][index]}</a>)}
        </nav>
        <div className="preferences">
          <button type="button" onClick={() => setLanguage(language === "zh" ? "en" : "zh")} aria-label={t("切换英文", "Switch to Chinese")}>{t("EN", "中文")}</button>
          <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? t("切换浅色模式", "Switch to light mode") : t("切换深色模式", "Switch to dark mode")}><span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span></button>
        </div>
      </div>
    </header>
    <main className={`route route-${page}${project ? " route-case" : ""}`} id="content" tabIndex={-1} key={routeKey}>
      {page === "home" && <Home language={language} t={t} />}
      {page === "projects" && (project ? <CasePage project={project} language={language} t={t} /> : <Projects category={category} language={language} t={t} />)}
      {page === "about" && <About language={language} t={t} />}
      {page === "resume" && <Resume language={language} t={t} />}
      {page === "contact" && <Contact t={t} />}
    </main>
    <footer className="footer">
      <div className="shell footer-inner">
        <div><a className="footer-name" href="#home">{t("朱汉天", "Hantian Zhu")}</a><p>{t("商业分析与数字化实践", "Business analysis & digital practice")}</p></div>
        <nav aria-label={t("页脚导航", "Footer navigation")}><a href="#projects">{t("项目", "Projects")}</a><a href="#about">{t("关于我", "About")}</a><a href="#resume">{t("履历", "Résumé")}</a><a href="#contact">{t("联系我", "Contact")}</a><a href={repository}>GitHub {arrow}</a></nav>
      </div>
    </footer>
  </div>
}

createRoot(document.getElementById("root")!).render(<App />)
