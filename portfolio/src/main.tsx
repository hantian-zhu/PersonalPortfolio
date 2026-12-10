import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { createRoot } from "react-dom/client"
import "@fontsource/ibm-plex-sans/latin-400.css"
import "@fontsource/ibm-plex-sans/latin-500.css"
import "@fontsource/ibm-plex-sans/latin-600.css"
import "@fontsource-variable/noto-sans-sc"
import { cases } from "./case-studies"
import { CaseContent } from "./case-content"
import { FlowField } from "./flow-field"
import "./recruiter.css"
import "./portfolio-motion.css"

type ProjectId = keyof typeof cases
type Language = 0 | 1
type Translate = (zh: string, en: string) => string
type Info = { t: Translate; lang: Language }

const work = [
  {
    id: "zeekr-flow",
    type: ["课程小组课题 · 原型共同制作", "Team coursework · Prototype co-creator"],
    headline: ["出发前，车主如何判断到站后要等多久？", "How can drivers anticipate the wait before they leave?"],
    contribution: ["我与吴世杰共同制作概念原型，将充电状态、预计耗时与到站意向做成可操作流程。", "Shijie Wu and I co-created a prototype that lets drivers check charging status, compare estimated duration and share arrival intent."],
    proof: ["打开充电协同原型", "Open charging prototype"],
  },
  {
    id: "social-unlock",
    type: ["校企合作 · 小组研究员", "Industry capstone · Team researcher"],
    headline: ["怎样降低第一次参加社交活动的门槛？", "How could we make joining a first social activity easier?"],
    contribution: ["我参与梳理经济压力与社交参与的研究证据，帮助团队把问题聚焦到首次参与。", "I helped review research on financial pressure and social participation and narrow the team's focus to joining for the first time."],
    proof: ["打开活动原型", "Open activity prototype"],
  },
  {
    id: "temu",
    type: ["个人研究 · 平台战略", "Individual research · Platform strategy"],
    headline: ["低价带来的首单，怎样变成复购？", "Can a discounted first order lead to repeat buying?"],
    contribution: ["我独立完成分析，用精益画布和多边市场模型比较补贴、品类扩张和交易治理。", "I independently used a Lean Canvas and a multi-sided market model to compare discounts, assortment and marketplace governance."],
    proof: ["打开交互报告", "Open interactive report"],
  },
  {
    id: "space-reservation",
    type: ["个人项目 · 业务流程设计", "Personal project · Business process design"],
    headline: ["同一时段收到两笔申请，怎样避免重复确认？", "How should staff handle two requests for the same slot?"],
    contribution: ["我梳理顾客与店员流程，用同一预约编号连接两端，并在确认时校验时段冲突。", "I mapped the guest and staff workflows, linked them through one reservation ID and added a check for conflicts at confirmation."],
    proof: ["打开双端预约演示", "Open two-sided booking demo"],
  },
] as const satisfies readonly { id: ProjectId; type: readonly [string, string]; headline: readonly [string, string]; contribution: readonly [string, string]; proof: readonly [string, string] }[]

type Project = typeof work[number]
const profile = "https://github.com/z1838716443-jpg"
const repository = profile + "/PersonalPortfolio"
const caseLink = (id: ProjectId) => "#projects/" + id
const demoLink = (id: ProjectId, lang: Language) =>
  `./${id}/${lang === 1 && (id === "temu" || id === "space-reservation") ? "?lang=en" : ""}`
const arrow = <span aria-hidden="true">↗</span>
const forward = <span aria-hidden="true">→</span>

function route(hash: string) {
  const [section, slug, detail] = hash.slice(1).split("/")
  const project = section === "projects" || section === "work" ? work.find(item => item.id === slug) : undefined
  const anchor = ["projects", "projects-return", "work"].includes(section) || slug === "projects"
    ? "projects" : section === "about" || section === "contact" ? section : "home"
  const cardId = section === "projects-return" ? slug : section === "home" && slug === "projects" ? detail : undefined
  const card = work.find(item => item.id === cardId)
  return { project, resume: section === "resume", anchor, card }
}

const evidence = {
  "zeekr-flow": [
    { file: "evidence/zeekr-peer.jpg", width: 289, height: 352, alt: ["站点选择原型，比较预计耗时和充电桩状态", "The station selector compares estimated duration and charger status"] },
    { file: "evidence/zeekr-eta.jpg", width: 288, height: 342, alt: ["到站意向原型，显示可选时间与模拟队列", "The arrival-intent prototype shows time options and the simulated queue"] },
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
  return <div className={`work-visual visual-${id}`}>
    {evidence[id].map(proof => <img key={proof.file} src={`./${proof.file}`} alt={proof.alt[lang]} width={proof.width} height={proof.height} loading={eager ? "eager" : "lazy"} decoding="async" />)}
  </div>
}

function ProjectList({ t, lang }: Info) {
  return <section className="shell project-section" id="projects" tabIndex={-1} aria-labelledby="work-title">
    <div className="section-heading">
      <h2 id="work-title">{t("精选作品", "Selected work")}</h2>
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
            <p className="work-contribution">{project.contribution[lang]}</p>
            <div className="work-links">
              <a className="text-link" href={caseLink(project.id)} aria-label={t(`阅读 ${study.name[lang]} 案例`, `Read the ${study.name[lang]} case study`)}>{t("阅读案例", "Read case study")} {forward}</a>
              <a className="quiet-link" href={demoLink(project.id, lang)}>{project.proof[lang]} {arrow}</a>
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
      <FlowField t={t} />
      <div className="shell hero">
        <div className="hero-main">
          <p className="identity">{t("朱汉天", "Hantian Zhu")}{lang === 0 && <span lang="en">Hantian Zhu</span>}<span className="identity-kind">{t("个人作品集", "Portfolio")}</span></p>
          <h1>{t("商业分析与数字化咨询", "Business analysis & digital consulting")}</h1>
          <p className="hero-summary">{t("这份作品集收录我在平台增长、社交参与与门店运营上的研究和原型。每个案例都附有分析报告或可操作的演示。", "This portfolio brings together my research and prototypes on platform growth, social participation and store operations. Each case includes an analysis or an interactive demo.")}</p>
          <div className="actions"><a className="button" href="#projects">{t("浏览作品", "Browse work")} <span aria-hidden="true">↓</span></a><a className="button secondary" href="#resume">{t("查看履历", "View résumé")} {forward}</a></div>
        </div>
        <dl className="hero-facts">
          <div><dt>{t("教育背景", "Education")}</dt><dd>{t("悉尼大学", "University of Sydney")}<small>{t("商学硕士 · 商业信息系统", "Master of Commerce · Business Information Systems")}</small></dd></div>
        </dl>
      </div>
    </section>
    <ProjectList t={t} lang={lang} />
    <div className="shell profile-band">
      <section id="about" tabIndex={-1}><h2>{t("关于我", "About")}</h2><p>{t("我习惯先厘清参与者、业务规则和需要做的决定，再选用模型或原型，让团队能够围绕同一个问题讨论。", "I start by identifying the people, the business rules and the decision at hand. Then I choose a model or prototype that gives the team something concrete to discuss.")}</p><a className="text-link" href="#resume">{t("教育与实习经历", "Education and experience")} {forward}</a></section>
      <section id="contact" tabIndex={-1}><h2>{t("联系我", "Contact")}</h2><p>{t("欢迎交流商业分析、数字化咨询和信息系统方向的岗位与项目。", "I'm interested in discussing roles and projects in business analysis, digital consulting and information systems.")}</p><div className="work-links"><a className="text-link" href={profile}>{t("GitHub 个人主页", "GitHub profile")} {arrow}</a><a className="quiet-link" href={repository + "/issues"}>{t("作品反馈", "Project feedback")} {arrow}</a></div></section>
    </div>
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
      <p className="page-subtitle">{t("朱汉天 · 商业分析与信息系统", "Hantian Zhu · Business analysis and information systems")}</p>
    </header>
    <div className="shell resume">
      <section aria-labelledby="experience"><h2 id="experience">{t("实习经历", "Experience")}</h2>
        <article className="resume-entry"><p>{t("2026 年 12 月起", "From December 2026")}</p><div><h3>{t("立信会计师事务所", "BDO China")}</h3><p>{t("能源与可持续发展咨询实习", "Energy & Sustainability Consulting Intern")}</p><p>{t("参与行业资料调研、渠道核查和进口数据分析，整理证据并归纳业务建议。", "Research industry information, verify market channels and analyse import data to support business recommendations.")}</p></div></article>
      </section>
      <section aria-labelledby="education"><h2 id="education">{t("教育背景", "Education")}</h2>
        <article className="resume-entry"><p>{t("2025 年 8 月起", "From August 2025")}</p><div><h3>{t("悉尼大学", "University of Sydney")}</h3><p>{t("商学硕士 · 商业信息系统", "Master of Commerce · Business Information Systems")}</p></div></article>
        <article className="resume-entry"><p>{t("本科", "Undergraduate")}</p><div><h3>{t("纽卡斯尔大学", "University of Newcastle")}</h3><p>{t("经新加坡 PSB Academy 修读", "Studied through PSB Academy, Singapore")}</p></div></article>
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

      const pageChanged = from.project !== to.project || from.resume !== to.resume
      if (!pageChanged || motion.matches || !document.startViewTransition) {
        setHash(nextHash)
        return
      }
      root.dataset.pageTransition = to.project || to.resume ? "forward" : "return"
      const sharedWork = !from.resume && !to.resume && (!from.project || !to.project)
        ? from.project ?? to.project
        : undefined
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
    if (lastHash.current === hash) return
    const previous = lastHash.current
    lastHash.current = hash
    const previousProject = previous ? route(previous).project : undefined
    const focusProject = current.card ?? (current.anchor === "projects" ? previousProject : undefined)
    const target = document.getElementById(current.project || current.resume ? "page-start" : focusProject ? `project-${focusProject.id}` : current.anchor)
    if (!target) return

    // Keep the reading position on language changes and restore the card on returning.
    const withinHome = previous !== null && !route(previous).project && !route(previous).resume && !current.project && !current.resume
    const canAnimate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (current.project || current.resume || current.anchor === "home" && !focusProject) {
      window.scrollTo({ top: 0, behavior: "instant" })
    } else {
      target.scrollIntoView({ block: "start", behavior: withinHome && canAnimate ? "smooth" : "instant" })
    }
    if (previous !== null) {
      const focus = focusProject ? target.querySelector<HTMLAnchorElement>("h3 a") : target
      focus?.focus({ preventScroll: true })
    }
  }, [hash, current.anchor, current.project, current.resume, current.card])

  useEffect(() => {
    const pageTitle = current.project ? cases[current.project.id].name[lang] : current.resume ? t("履历", "Résumé") : t("商业分析与数字化咨询作品集", "Business analysis & digital consulting portfolio")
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
          <a href="#about" aria-current={current.anchor === "about" ? "location" : undefined}>{t("关于", "About")}</a>
          <a href="#resume" aria-current={current.resume ? "page" : undefined}>{t("履历", "Résumé")}</a>
          <a href="#contact" aria-current={current.anchor === "contact" ? "location" : undefined}>{t("联系", "Contact")}</a>
        </nav>
        <button className="language" type="button" onClick={() => setLang(lang === 0 ? 1 : 0)} aria-label={t("Switch to English", "切换到中文")}>{t("EN", "中文")}</button>
      </div>
      <div className="page-progress" aria-hidden="true" />
    </header>
    <main id="main-content" tabIndex={-1}>
      {current.project ? <CasePage project={current.project} t={t} lang={lang} /> : current.resume ? <Resume t={t} lang={lang} /> : <Home t={t} lang={lang} />}
    </main>
    <footer className="shell site-footer"><span>{t("朱汉天", "Hantian Zhu")}</span><a className="quiet-link" href={profile}>GitHub {arrow}</a><a className="quiet-link" href="#home">{t("返回首页", "Back to home")} ↑</a></footer>
  </>
}

createRoot(document.getElementById("root")!).render(<App />)
