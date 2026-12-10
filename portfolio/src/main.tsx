import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import "@fontsource-variable/inter"
import "@fontsource-variable/noto-serif-sc"
import "@fontsource-variable/noto-sans-sc"
import { cases } from "./case-studies"
import { CaseContent } from "./case-content"
import { JobSmartCover } from "./jobsmart-case"
import { HeroBackground } from "./hero-background"
import { AboutPage, ContactPage, EducationList, education } from "./profile-pages"
import "./recruiter.css"
import "./portfolio-motion.css"
import "./jobsmart.css"

type ProjectId = keyof typeof cases
type Page = "home" | "about" | "resume" | "contact" | "case"
type Language = 0 | 1
type Theme = "dark" | "light"
type Translate = (zh: string, en: string) => string
type Info = { t: Translate; lang: Language }

const work = [
  {
    id: "zeekr-flow",
    type: ["校企合作", "Industry collaboration"],
    headline: ["公共充电信息共享与到站协调","Public charging and arrival coordination"],
    summary: ["原型把站点的可用状态、预计耗时和其他车主的到站意向放在同一流程里，方便车主在出发前比较充电站。","The prototype brings together charger availability, estimated journey and charging time, and other drivers’ arrival intentions so drivers can compare stations before leaving."],
    contribution: ["我与吴世杰共同制作概念原型，将充电状态、预计耗时与到站意向做成可操作流程。", "Shijie Wu and I co-created a prototype that lets drivers check charging status, compare estimated duration and share arrival intent."],
    proof: ["打开充电协同原型", "Open charging prototype"],
  },
  {
    id: "social-unlock",
    type: ["校企合作", "Industry capstone"],
    headline: ["用团购、活动赠礼和陪伴降低参与门槛","Making social activities easier to join"],
    summary: ["原型通过团购价、赠送活动名额和可选的陪伴安排，让第一次参加的人可以从发现活动一路走到参加。","The prototype combines group pricing, gifted activity passes and optional buddy support to help first-time participants discover and attend an activity."],
    contribution: ["我参与梳理经济压力与社交参与的研究证据，帮助团队把问题聚焦到首次参与。", "I helped review research on financial pressure and social participation and narrow the team's focus to joining for the first time."],
    proof: ["打开活动原型", "Open activity prototype"],
  },
  {
    id: "temu",
    type: ["平台战略研究", "Platform strategy research"],
    headline: ["Temu 如何把低价获客转化为复购","How Temu can turn low-cost acquisition into repeat purchases"],
    summary: ["交互报告用精益画布和多边市场模型分析折扣、商品品类和交易治理，讨论它们怎样影响用户复购和对平台的信任。","The interactive report uses a Lean Canvas and a multi-sided market model to examine how discounts, assortment and marketplace governance could shape repeat purchases and trust."],
    contribution: ["我独立完成分析，用精益画布和多边市场模型比较补贴、品类扩张和交易治理。", "I independently used a Lean Canvas and a multi-sided market model to compare discounts, assortment and marketplace governance."],
    proof: ["打开交互报告", "Open interactive report"],
  },
  {
    id: "space-reservation",
    type: ["业务流程与系统设计", "Process and system design"],
    headline: ["顾客预约、店员审核与时段冲突校验","Booking requests, staff review and conflict checks"],
    summary: ["双端演示让顾客提交预约、店员审核。当店员尝试确认重复时段时，系统会提示冲突，顾客可以查看最新处理状态。","The two-sided demo lets guests submit bookings and staff review them. The system flags a conflict when staff attempt to confirm a duplicate slot, and guests can check the latest status."],
    contribution: ["我梳理顾客与店员流程，用同一预约编号连接两端，并在确认时校验时段冲突。", "I mapped the guest and staff workflows, linked them through one reservation ID and added a check for conflicts at confirmation."],
    proof: ["打开双端预约演示", "Open two-sided booking demo"],
  },
  {
    id: "jobsmart-pathway",
    type: ["职业服务研究", "Career service research"],
    headline: ["JobSmart 如何帮学生选对下一步？", "How can JobSmart help students choose their next step?"],
    summary: ["交互报告用用户画像和旅程分析职业服务的参与障碍，比较不同职业阶段需要什么支持，并展示从活动选择到反馈的流程。", "The interactive report uses personas and journey mapping to examine barriers, compare support needs by career stage, and trace the path from activity selection to feedback."],
    contribution: ["我参与整理用户画像和旅程证据，推动早期概念探索，并将研究证据整理成此交互报告。", "I helped consolidate persona and journey evidence, initiated early concept exploration and organised the findings into this interactive report."],
    proof: ["打开交互报告", "Open interactive report"],
  },
] as const satisfies readonly { id: ProjectId; type: readonly [string, string]; headline: readonly [string, string]; summary: readonly [string, string]; contribution: readonly [string, string]; proof: readonly [string, string] }[]

type Project = typeof work[number]
const caseLink = (id: ProjectId) => "#projects/" + id
const demoLink = (id: ProjectId, lang: Language) =>
  `./${id}/${lang === 1 && (id === "temu" || id === "space-reservation" || id === "jobsmart-pathway") ? "?lang=en" : ""}`
const arrow = <span aria-hidden="true">↗</span>
const forward = <span aria-hidden="true">→</span>

function route(hash: string) {
  const [section, slug, detail] = hash.slice(1).split("/")
  const project = section === "projects" || section === "work" ? work.find(item => item.id === slug) : undefined
  const anchor = ["projects", "projects-return", "work"].includes(section) || slug === "projects"
    ? "projects" : "home"
  const page: Page = project ? "case" : section === "about" || section === "resume" || section === "contact" ? section : "home"
  const cardId = section === "projects-return" ? slug : section === "home" && slug === "projects" ? detail : undefined
  const card = work.find(item => item.id === cardId)
  return { page, project, anchor, card }
}

const evidence = {
  "zeekr-flow": [
    { file: "previews/zeekr-flow.jpg", width: 1280, height: 720, alt: ["ZEEKR Flow 实际原型首页与充电协同入口", "ZEEKR Flow prototype landing screen and charging coordination entry"] },
  ],
  "social-unlock": [
    { file: "evidence/prezzee-activity.jpg", width: 543, height: 552, alt: ["活动详情原型和首次见面提示", "Activity details and what to expect on arrival"] },
    { file: "evidence/prezzee-invite.jpg", width: 547, height: 573, alt: ["赠送活动名额原型和邀请留言", "The gift-a-place form and invitation note"] },
  ],
  temu: [
    { file: "previews/temu.jpg", width: 1280, height: 720, alt: ["Temu 交互报告首页，涵盖低价获客、规模与复购、信任与治理", "The Temu report introduces acquisition, repeat buying and marketplace governance"] },
  ],
  "space-reservation": [
    { file: "evidence/booking-conflict.jpg", width: 1106, height: 448, alt: ["店员确认时收到冲突提示，旁边是顾客预约状态", "Staff see a slot conflict alongside the guest's reservation status"] },
  ],
} as const

function WorkVisual({ id, lang, eager = false }: { id: ProjectId; lang: Language; eager?: boolean }) {
  if (id === "jobsmart-pathway") return <JobSmartCover language={lang === 0 ? "zh" : "en"} />
  return <div className={`work-visual visual-${id}`}>
    {evidence[id].map(proof => <img key={proof.file} src={`./${proof.file}`} alt={proof.alt[lang]} width={proof.width} height={proof.height} loading={eager ? "eager" : "lazy"} decoding="async" />)}
  </div>
}

function ProjectList({ t, lang }: Info) {
  return <section className="shell project-section" id="projects" tabIndex={-1} aria-labelledby="work-title">
    <div className="section-heading">
      <h2 id="work-title">{t("作品一览", "Portfolio work")}</h2>
      <p>{t("商业分析、用户研究与业务流程", "Business analysis, user research and workflows")}</p>
    </div>
    <div className="project-list">
      {work.map(project => {
        const study = cases[project.id]
        return <article id={`project-${project.id}`} key={project.id} className={`work-card theme-${project.id}`} aria-labelledby={`title-${project.id}`}>
          <a className="work-cover-link" href={caseLink(project.id)} tabIndex={-1} aria-label={t(`打开 ${study.name[lang]} 作品封面`, `Open ${study.name[lang]} from the cover`)}>
            <WorkVisual id={project.id} lang={lang} />
          </a>
          <div className="work-copy">
            <p className="work-type">{project.type[lang]}</p>
            <h3 id={`title-${project.id}`}><a href={caseLink(project.id)}>{study.name[lang]}</a></h3>
            <p className="work-question">{project.headline[lang]}</p>
            <p className="work-summary">{project.summary[lang]}</p>
            <div className="work-links">
              <a className="work-action work-action--case" href={caseLink(project.id)} aria-label={t(`阅读 ${study.name[lang]} 案例`, `Read the ${study.name[lang]} case study`)}>
                <span className="work-action-label">{t("阅读案例", "Read case study")}</span>
                <span className="work-action-icon" aria-hidden="true"><span className="work-action-glyph">→</span></span>
              </a>
              <a className="work-action work-action--demo" href={demoLink(project.id, lang)}>
                <span className="work-action-label">{project.proof[lang]}</span>
                <span className="work-action-icon" aria-hidden="true"><span className="work-action-glyph">↗</span></span>
              </a>
            </div>
          </div>
        </article>
      })}
    </div>
  </section>
}


function Home({ t, lang }: Info) {
  return <>
    <section className="hero-stage" id="home" tabIndex={-1}>
      <HeroBackground t={t} />
      <div className="shell hero">
        <div className="hero-main">
          <p className="identity">{t("个人作品集", "Portfolio")}</p>
          <h1>{t("朱汉天", "Hantian Zhu")}</h1>
          {lang === 0 && <p className="hero-english" lang="en">Hantian Zhu</p>}
        </div>
        <section className="hero-facts" aria-labelledby="hero-education">
          <h2 id="hero-education">{t("教育背景", "Education")}</h2>
          <ul className="hero-schools">
            {education.map(item => <li key={item.school[1]}>
              <strong>{item.school[lang]}</strong>
              <span>{item.degree[lang]}</span>
            </li>)}
          </ul>
        </section>
      </div>
    </section>
    <ProjectList t={t} lang={lang} />
  </>
}

function CasePage({ project, t, lang }: Info & { project: Project }) {
  const study = cases[project.id]
  const next = work[work.indexOf(project) + 1]
  return <div className={`case-page theme-${project.id}`}>
    <header className="shell page-head case-hero" id="page-start" tabIndex={-1}>
      <div>
        <a className="quiet-link back" href={`#home/projects/${project.id}`}><span aria-hidden="true">←</span> {t("返回作品集", "Back to selected work")}</a>
        <p className="work-type">{project.type[lang]}</p>
        <h1>{study.name[lang]}</h1>
        <p className="page-subtitle">{study.subtitle[lang]}</p>
        <div className="actions"><a className="button" href={demoLink(project.id, lang)}>{project.proof[lang]} {arrow}</a></div>
      </div>
      <WorkVisual id={project.id} lang={lang} eager />
    </header>
    <dl className="shell case-summary">
      <div><dt>{t("业务问题", "Business question")}</dt><dd>{study.question[lang]}</dd></div>
      <div><dt>{t("我的贡献", "My contribution")}</dt><dd>{project.contribution[lang]}</dd></div>
      <div><dt>{t("交付物与范围", "Deliverable and scope")}</dt><dd>{study.validation[lang]}</dd></div>
    </dl>
    <CaseContent id={project.id} language={lang === 0 ? "zh" : "en"} />
    <div className="shell case-end">
      <a className="quiet-link" href={`#home/projects/${project.id}`}>← {t("返回作品集", "Back to selected work")}</a>
      {next && <a className="text-link" href={caseLink(next.id)}>{t("下一个案例", "Next case")} · {cases[next.id].name[lang]} {forward}</a>}
    </div>
  </div>
}

function Resume({ t, lang }: Info) {
  return <>
    <header className="shell page-head" id="page-start" tabIndex={-1}>
      <a className="quiet-link back" href="#home">← {t("返回首页", "Back to home")}</a>
      <h1>{t("个人履历", "Résumé")}</h1>
      <p className="page-subtitle">{t("朱汉天 · 商业咨询与业务分析", "Hantian Zhu · Business consulting and analysis")}</p>
      <p className="profile-intro">{t(
        "擅长拆解业务问题、核查行业与经营数据，并比较不同方案的收益、投入和可行性。能把分析转成有依据的建议，用报告、流程图或交互原型讲清楚下一步怎么做。",
        "I frame business problems, check market and operating data, and compare options on benefits, effort and feasibility. I translate findings into evidence-based recommendations and use reports, workflows or prototypes to make the next steps clear.",
      )}</p>
    </header>
    <div className="shell resume">
      <section aria-labelledby="experience"><h2 id="experience">{t("实习经历", "Experience")}</h2>
        <article className="resume-entry"><p>{t("2026 年 12 月起", "From December 2026")}</p><div><h3>{t("立信会计师事务所", "BDO China")}</h3><p>{t("能源与可持续发展咨询实习", "Energy & Sustainability Consulting Intern")}</p><p>{t("参与行业资料调研、渠道核查和进口数据分析，整理证据并归纳业务建议。", "Research industry information, verify market channels and analyse import data to support business recommendations.")}</p></div></article>
      </section>
      <section aria-labelledby="education"><h2 id="education">{t("教育背景", "Education")}</h2>
        <EducationList lang={lang} />
      </section>
      <section aria-labelledby="resume-work"><h2 id="resume-work">{t("相关作品", "Project work")}</h2><ul className="resume-projects">
        {work.map(project => <li key={project.id}><a className="text-link" href={caseLink(project.id)}>{cases[project.id].name[lang]} {forward}</a><span>{project.type[lang]}</span></li>)}
      </ul></section>
    </div>
  </>
}

function App() {
  const [hash, setHash] = useState(window.location.hash)
  const [lang, setLang] = useState<Language>(() => {
    try { return localStorage.getItem("portfolio-language") === "en" ? 1 : 0 } catch { return 0 }
  })
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === "light" ? "light" : "dark")
  const current = route(hash)
  const lastHash = useRef<string | null>(null)
  const t = (zh: string, en: string) => lang === 0 ? zh : en

  useEffect(() => {
    const root = document.documentElement
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const desktop = window.matchMedia("(min-width: 761px)")
    let previousHash = window.location.hash
    let active: ViewTransition | undefined

    const clear = () => {
      delete root.dataset.pageTransition
      delete root.dataset.matchedWork
    }
    const handleHash = () => {
      const nextHash = window.location.hash
      const from = route(previousHash)
      const to = route(nextHash)
      previousHash = nextHash
      active?.skipTransition()
      active = undefined
      clear()

      const pageChanged = from.page !== to.page || from.project !== to.project
      if (!pageChanged || motion.matches || !document.startViewTransition) {
        setHash(nextHash)
        return
      }
      root.dataset.pageTransition = to.page === "home" ? "return" : "forward"
      const sharedWork = from.page === "home" ? to.project : to.page === "home" ? from.project : undefined
      if (desktop.matches && sharedWork) root.dataset.matchedWork = sharedWork.id

      const transition = document.startViewTransition(() => {
        if (window.location.hash === nextHash) flushSync(() => setHash(nextHash))
      })
      active = transition
      void transition.ready.catch(() => {})
      const finish = () => {
        if (active !== transition) return
        active = undefined
        clear()
      }
      void transition.finished.then(finish, finish)
    }

    const handleMotion = () => {
      if (motion.matches) active?.skipTransition()
    }
    window.addEventListener("hashchange", handleHash)
    motion.addEventListener("change", handleMotion)
    return () => {
      active?.skipTransition()
      active = undefined
      clear()
      window.removeEventListener("hashchange", handleHash)
      motion.removeEventListener("change", handleMotion)
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 0 ? "zh-CN" : "en"
    try { localStorage.setItem("portfolio-language", lang === 1 ? "en" : "zh") } catch { /* Presentation works without storage. */ }
  }, [lang])

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#f5f6f0" : "#161818")
    try { localStorage.setItem("portfolio-theme", theme) } catch { /* The toggle works without storage. */ }
  }, [theme])

  useLayoutEffect(() => {
    if (lastHash.current === hash) return
    const previous = lastHash.current
    lastHash.current = hash
    const previousRoute = previous === null ? undefined : route(previous)
    const focusProject = current.page === "home" && current.anchor === "projects"
      ? current.card ?? previousRoute?.project
      : undefined
    const target = document.getElementById(current.page !== "home" ? "page-start" : focusProject ? `project-${focusProject.id}` : current.anchor)
    if (!target) return

    // Keep the reading position on language changes and restore the card on returning.
    const withinHome = previousRoute?.page === "home" && current.page === "home"
    const canAnimate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (current.page !== "home" || current.anchor === "home") {
      window.scrollTo({ top: 0, behavior: "instant" })
    } else {
      target.scrollIntoView({ block: "start", behavior: withinHome && canAnimate ? "smooth" : "instant" })
    }
    if (previous !== null) {
      const focus = focusProject ? target.querySelector<HTMLAnchorElement>("h3 a") : target
      focus?.focus({ preventScroll: true })
    }
  }, [hash, current.anchor, current.page, current.card])

  useEffect(() => {
    const titles = { home: t("个人作品集", "Portfolio"), about: t("关于我", "About me"), resume: t("履历", "Résumé"), contact: t("联系我", "Contact"), case: "" }
    const pageTitle = current.project ? cases[current.project.id].name[lang] : titles[current.page]
    document.title = `${pageTitle} · ${t("朱汉天", "Hantian Zhu")}`
  }, [hash, lang])

  return <>
    <a className="skip" href="#main-content" onClick={event => {
      event.preventDefault()
      document.getElementById("main-content")?.focus()
    }}>{t("跳到正文", "Skip to content")}</a>
    <header className="site-header">
      <div className="shell topbar">
        <a className="wordmark" href="#home">{t("朱汉天", "Hantian Zhu")}</a>
        <nav aria-label={t("主导航", "Main navigation")}>
          <a href="#projects" aria-current={current.project || current.anchor === "projects" ? "location" : undefined}>{t("作品", "Work")}</a>
          <a href="#about" aria-current={current.page === "about" ? "page" : undefined}>{t("关于", "About")}</a>
          <a href="#resume" aria-current={current.page === "resume" ? "page" : undefined}>{t("履历", "Résumé")}</a>
          <a href="#contact" aria-current={current.page === "contact" ? "page" : undefined}>{t("联系", "Contact")}</a>
        </nav>
        <div className="topbar-actions">
          <button className="language theme-toggle" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={theme === "dark" ? t("切换到浅色", "Switch to light theme") : t("切换到深色", "Switch to dark theme")}>
            <span className="theme-icon" aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span>
            <span className="theme-label">{theme === "dark" ? t("浅色", "Light") : t("深色", "Dark")}</span>
          </button>
          <button className="language" type="button" onClick={() => setLang(lang === 0 ? 1 : 0)} aria-label={t("Switch to English", "切换到中文")}>{t("EN", "中文")}</button>
        </div>
      </div>
      <div className="page-progress" aria-hidden="true" />
    </header>
    <main id="main-content" tabIndex={-1}>
      {current.page === "home" && <Home t={t} lang={lang} />}
      {current.project && <CasePage project={current.project} t={t} lang={lang} />}
      {current.page === "about" && <AboutPage t={t} lang={lang} />}
      {current.page === "resume" && <Resume t={t} lang={lang} />}
      {current.page === "contact" && <ContactPage t={t} />}
    </main>
    <footer className="shell site-footer"><span>{t("朱汉天", "Hantian Zhu")}</span><a className="quiet-link" href="#home">{t("返回首页", "Back to home")} ↑</a></footer>
  </>
}

createRoot(document.getElementById("root")!).render(<App />)
