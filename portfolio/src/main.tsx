import { useEffect, useRef, useState } from "react"
import type { MouseEvent } from "react"
import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import "@fontsource/ibm-plex-sans/latin-400.css"
import "@fontsource/ibm-plex-sans/latin-500.css"
import "@fontsource/ibm-plex-sans/latin-600.css"
import "@fontsource-variable/noto-sans-sc"
import "@fontsource-variable/noto-serif-sc"
import { cases } from "./case-studies"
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
const next = <span aria-hidden="true">↗</span>
const caseHref = (id: ProjectId) => "#projects/" + id
const projectHref = (id: ProjectId, language: Language) => `./${id}/${language === "en" && (id === "temu" || id === "space-reservation") ? "?lang=en" : ""}`

function Cover({ project, priority = false }: { project: Project, priority?: boolean }) {
  const social = project.id === "social-unlock"
  const src = social ? "./social-unlock-preview.jpg" : `./previews/${project.id}.jpg`
  return <figure className={`cover cover-${project.id}`} data-cover={project.id}>
    <img src={src} alt="" width={social ? 1440 : 1280} height={social ? 960 : 720} loading={priority ? "eager" : "lazy"} decoding="async" />
  </figure>
}

function ProjectCard({ project, language }: { project: Project, language: Language }) {
  const index = language === "zh" ? 0 : 1
  const study = cases[project.id]
  return <article className={`project project-${project.id}`} data-reveal>
    <a className="project-link" href={caseHref(project.id)}>
      <Cover project={project} />
      <div className="project-copy">
        <p className="eyebrow">{categories[project.category][index]}</p>
        <h3>{study.name[index]}</h3>
        <p>{study.subtitle[index]}</p>
      </div>
      <span className="open-mark" aria-hidden="true">↗</span>
    </a>
  </article>
}

function PageHead({ title, summary }: { title: string, summary: string }) {
  return <header className="page-head"><div className="shell"><h1>{title}</h1><p>{summary}</p></div></header>
}

function Home({ language, t }: { language: Language, t: Translate }) {
  const index = language === "zh" ? 0 : 1
  return <>
    <section className="home-hero" aria-labelledby="home-title">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <p className="eyebrow">{t("朱汉天 · 个人作品集", "Hantian Zhu · Portfolio")}</p>
          <h1 id="home-title">{t("商业分析", "Business analysis")}<br /><span>{t("数字化实践", "Digital practice")}</span></h1>
          <p>{t("我从用户需求和业务流程出发，用研究、商业模型和交互原型解释方案。", "I use research, business models and interactive prototypes to explain how a solution works.")}</p>
          <div className="actions"><a className="button primary" href="#projects">{t("浏览项目", "Explore projects")} {next}</a><a className="hero-text-link" href="#about">{t("关于我", "About me")}</a></div>
        </div>
        <div className="hero-stage" aria-label={t("精选案例", "Featured cases")}>
          {projects.slice(0,2).map(project => <a key={project.id} className={`hero-print hero-print-${project.id}`} href={caseHref(project.id)}>
            <Cover project={project} priority />
            <span className="print-caption">{cases[project.id].name[index]} {arrow}</span>
          </a>)}
        </div>
      </div>
    </section>
    <section className="shell selected" aria-labelledby="selected-title">
      <div className="section-head"><h2 id="selected-title">{t("项目选集", "Selected projects")}</h2><a className="text-link" href="#projects">{t("查看全部", "All projects")} {next}</a></div>
      <div className="work-grid">{projects.map(project => <ProjectCard key={project.id} project={project} language={language} />)}</div>
    </section>
    <section className="home-about" data-reveal>
      <div className="shell home-about-inner">
        <h2>{t("关于我", "About me")}</h2>
        <div><p>{t("悉尼大学商学硕士，主修商业信息系统。我的项目涉及用户研究、平台商业模式和业务流程设计。", "Master of Commerce at the University of Sydney, specialising in Business Information Systems. My projects span user research, platform strategy and workflow design.")}</p>
        <a className="text-link" href="#resume">{t("查看履历", "View résumé")} {next}</a></div>
      </div>
    </section>
  </>
}

function Projects({ category, language, t }: { category: Category, language: Language, t: Translate }) {
  const index = language === "zh" ? 0 : 1
  const items = category === "all" ? projects : projects.filter(project => project.category === category)
  return <>
    <PageHead title={t("项目", "Projects")} summary={t("从商业模式分析、用户研究到业务流程设计。", "Selected work in business model analysis, user research and workflow design.")} />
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
          <h1>{study.name[index]}</h1>
          <p className="case-subtitle">{study.subtitle[index]}</p>
          <a className="button primary" href={projectHref(project.id, language)}>{project.action[index]} {arrow}</a>
        </div>
        <Cover project={project} priority />
      </div>
    </header>
    <section className="shell case-context" aria-labelledby="case-question">
      <h2 id="case-question">{t("为什么做", "The question")}</h2>
      <p>{study.question[index]}</p>
    </section>
    <section className="case-method" aria-labelledby="case-approach">
      <div className="shell">
        <h2 id="case-approach" data-reveal>{project.category === "analysis" ? t("分析思路", "How I analysed it") : t("方案设计", "The design")}</h2>
        <div className="decision-grid">
          {study.decisions.map(item => <section key={item.title[1]} data-reveal><h3>{item.title[index]}</h3><p>{item.body[index]}</p></section>)}
        </div>
      </div>
    </section>
    <section className="shell case-context case-validation" aria-labelledby="case-validation">
      <h2 id="case-validation">{project.category === "analysis" ? t("判断与依据", "Evidence and implications") : t("原型展示", "The prototype")}</h2>
      <div><p>{study.validation[index]}</p><a className="text-link" href={projectHref(project.id, language)}>{project.action[index]} {arrow}</a></div>
    </section>
    <div className="case-next">
      <a className="shell case-next-inner" href={caseHref(nextProject.id)}>
        <span>{t("下一个项目", "Next project")}</span><strong>{cases[nextProject.id].name[index]}</strong>{arrow}
      </a>
    </div>
  </article>
}

function About({ language, t }: { language: Language, t: Translate }) {
  const index = language === "zh" ? 0 : 1
  return <>
    <PageHead title={t("关于我", "About me")} summary={t("把业务问题拆清楚，再做出可以体验、可以讨论的方案。", "Break down a business problem, then make a solution people can try and discuss.")} />
    <div className="about-layout">
      <section className="about-identity" aria-labelledby="about-name">
        <p className="about-mark" aria-hidden="true">HZ</p>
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
        <ul className="resume-projects">{projects.map(project => <li key={project.id}><a href={caseHref(project.id)}>{project.title[index]} {arrow}</a></li>)}</ul>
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
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#121316" : "#f6f2e9")
    try {
      localStorage.setItem("portfolio-language", language)
      localStorage.setItem("portfolio-theme", theme)
    } catch { /* Preferences still work for the current visit. */ }
  }, [language, theme, page, project, index])

  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.animate([{ opacity: .55, transform: "translateY(22px)" }, { opacity: 1, transform: "translateY(0)" }], {
          duration: 410,
          easing: "cubic-bezier(.24,.74,.24,1)",
        })
        observer.unobserve(entry.target)
      }
    }, { threshold: .12 })
    document.querySelectorAll("[data-reveal]").forEach(element => observer.observe(element))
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
      <div className="shell footer-inner"><a className="footer-name" href="#home">{t("朱汉天", "Hantian Zhu")}</a>
        <div><a href="#projects">{t("项目", "Projects")}</a><a href="#contact">{t("联系我", "Contact")}</a><a href={repository}>GitHub {arrow}</a></div></div>
    </footer>
  </div>
}

createRoot(document.getElementById("root")!).render(<App />)
