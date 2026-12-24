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
    headline: ["公共充电 · 需求分析 · 到站协同 · 模拟排序 · 交互原型", "Public charging · Demand analysis · Arrival coordination · Simulated ranking · Interactive prototype"],
    summary: ["车主出发前难以判断公共充电站的排队等待时间。原型将行驶耗时、前车剩余时长与到达意向并排展示，并按总耗时模拟排序。我参与需求与协同流程梳理，并与团队共同完成本地可交互概念原型。", "Drivers cannot easily judge public charger wait times before setting off. The prototype displays driving time, current occupancy remaining, and arrival intent with simulated total-time ranking. I contributed to demand and coordination scoping and built the clickable local concept demo with the team."],
    contribution: ["我参与需求梳理与协同流程设计，并与团队共同完成交互概念原型，把站点状态、模拟排序、预计耗时与到站意向放进同一流程；全部车况与排序均为本地模拟。", "I contributed to demand scoping and coordination flow design and built the interactive concept prototype with the team—combining station status, simulated ranking, trip duration, and arrival intent using local demo data."],
    proof: ["打开充电协同原型", "Open charging prototype"],
  },
  {
    id: "social-unlock",
    type: ["校企合作", "Industry capstone"],
    headline: ["用户研究 · 首次参与 · 礼赠机制 · 交互原型", "User research · First-time participation · Gifting mechanics · Interactive prototype"],
    summary: ["报名费用与陌生感常使潜在参与者推迟首次线下活动。方案把团购价、礼赠名额与可选同行伙伴放进同一报名路径。我梳理了费用压力研究证据并协助收敛问题边界，团队共同完成可交互演示原型。", "Ticket costs and unfamiliarity often hold newcomers back from a first social outing. The concept puts group-unlocked pricing, gifted spots, and an optional buddy in one participation flow. I reviewed cost-barrier research evidence to narrow the scope and contributed to the team's interactive prototype."],
    contribution: ["作为小组研究员，我梳理了费用压力与社交参与的研究证据，协助团队把范围收窄到首次参加；团购价、赠礼与同行原型由团队共同完成。", "As team researcher, I reviewed evidence on cost barriers and social participation to help narrow our focus to first-time attendance; the team built the group-pricing, gifting, and buddy prototype."],
    proof: ["打开活动原型", "Open activity prototype"],
  },
  {
    id: "temu",
    type: ["平台战略研究", "Platform strategy research"],
    headline: ["平台增长 · 复购分析 · 精益画布 · 多边市场 · 交易治理", "Platform growth · Repeat-purchase analysis · Lean Canvas · Multi-sided markets · Marketplace governance"],
    summary: ["低价补贴能带来首次下单，却未必能自然转化为规模化复购。报告用精益画布与多边市场模型拆解供给、履约与治理取舍，并列出建议跟踪的复购及售后指标。独立完成基于公开资料的定性交互报告，未采用内部运营数据。", "Subsidies and low prices can win trial orders without automatically converting into repeat buying at scale. The study applies a Lean Canvas and multi-sided market model to compare pricing, assortment, and governance trade-offs with signals to track. Delivered independently as a qualitative interactive report from public sources."],
    contribution: ["我独立完成分析报告，用精益画布和多边市场模型比较折扣、扩品与治理取舍，并提出用于后续检验的观察指标。", "I completed the analysis independently, applying a Lean Canvas and a multi-sided market model to compare discounts, assortment, and governance trade-offs and propose signals to test."],
    proof: ["打开交互报告", "Open interactive report"],
  },
  {
    id: "space-reservation",
    type: ["业务流程与系统设计", "Process and system design"],
    headline: ["业务流程 · 状态流转 · 时段冲突校验 · 双端原型", "Business workflow · Status transitions · Slot conflict checks · Two-sided prototype"],
    summary: ["两位顾客预约同一空间与开始时间时，人工审核容易发生撞单且状态不同步。流程用唯一预约编号串联顾客申请与店员确认，并在确认环节校验同档冲突。个人独立完成双端交互演示，支持本地测试提交、冲突拦截与拒单原因回查。", "When two guests request the same room and start time, manual handling risks double-booking and out-of-sync updates. The workflow links guest requests and staff reviews under one reservation ID and checks for conflicts at confirmation. Built independently as a browser demo supporting submission, conflict blocking, and synced decline feedback."],
    contribution: ["个人独立项目。我梳理了顾客申请与店员审核流程，用同一预约编号连接两端状态，并在确认环节校验同空间、同日期、同开始时间的冲突。", "Personal project. I mapped the guest and staff workflow, linked both sides through one reservation ID, and added conflict checks at confirmation for matching room, date, and start time."],
    proof: ["打开双端预约演示", "Open two-sided booking demo"],
  },
  {
    id: "jobsmart-pathway",
    type: ["职业服务研究", "Career service research"],
    headline: ["用户访谈 · 用户旅程 · 三阶段服务路径 · 交互报告", "User interviews · User journey · Three-stage service pathway · Interactive report"],
    summary: ["学生知道职业支持存在，却常因入口分散难以确定适合当下阶段的第一步。团队根据访谈与用户旅程归纳出方向探索、求职准备与职场适应三阶段路径。我参与整理研究证据、推进早期概念探索并完成交互研究报告。", "Even when career support exists, students often struggle to identify a fitting first step for their stage. Drawing on interviews and journey mapping, the team structured support into Discover, Prepare, and Transition pathways. I helped synthesise research evidence, drove early concept exploration, and built the interactive report."],
    contribution: ["我参与整理访谈洞察与用户旅程证据，推进了早期概念探索，并将团队的 Discover / Prepare / Transition 三阶段路径整理成交互报告。", "I helped synthesise interview insights and journey evidence, drove early concept exploration, and built the team's Discover, Prepare, and Transition pathway into an interactive report."],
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
      <h2 id="work-title">{t("作品一览", "Selected work")}</h2>
      <p>{t("商业咨询、平台分析与业务流程设计", "Business consulting, platform analysis & workflow design")}</p>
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
          <p className="identity">{t("商业咨询 · 个人作品集", "Business Consulting · Portfolio")}</p>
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
      <div><dt>{t("业务问题", "Business problem")}</dt><dd>{study.question[lang]}</dd></div>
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
      <p className="page-subtitle">{t("朱汉天 · 商业咨询求职方向", "Hantian Zhu · Business Consulting")}</p>
      <p className="profile-intro">{t(
        "悉尼大学商业信息系统在读硕士，本科市场营销，求职方向为商业咨询。习惯先明确业务端要做的决定，再通过行业、渠道与用户证据对比方案取舍，必要时用流程图或原型把规则讲清楚。",
        "Master of Commerce student in Business Information Systems at the University of Sydney with a marketing undergraduate degree, targeting business consulting. I start from the decision on the table, compare options with industry, channel, and user evidence, and map workflows or prototypes when operational rules need testing.",
      )}</p>
    </header>
    <div className="shell resume">
      <section aria-labelledby="experience"><h2 id="experience">{t("实习经历", "Experience")}</h2>
        <article className="resume-entry">
          <p>{t("2026 年 12 月起", "From December 2026")}</p>
          <div>
            <h3>{t("立信会计师事务所 · BDO China", "BDO China (Shu Lun Pan CPAs)")}</h3>
            <p>{t("立信德豪管理咨询有限公司 · 能源与可持续发展咨询实习", "Lixin BDO Management Consulting Co., Ltd. · Energy & Sustainability Consulting Intern")}</p>
            <ul className="resume-internship">
              <li><b>{t("跨境关税与供应链路径建模", "Tariff Modelling & Supply Chain Routing")}</b><p>{t("针对中国茶饮原料出海欧洲的关税成本痛点，评估 14 款茶饮小料，用 Excel 对其中 11 款比较从中国直发与在格鲁吉亚加工后出口欧盟的关税成本。结合中格自贸协定与格欧 DCFTA 核验优惠原产地准入条件，并开展价格敏感性分析，提出优先询价品类以及下一步需要核实的加工条件。", "To optimise EU export tariff costs for Chinese beverage ingredients, assessed 14 products and modelled tariffs in Excel for 11, comparing direct shipments with processing in Georgia before export to the EU. Verified preferential origin rules under the China–Georgia FTA and EU–Georgia DCFTA, and ran price sensitivity analyses to recommend which products to price with suppliers first and identify processing assumptions to verify.")}</p></li>
              <li><b>{t("细分市场规模测算与数据口径清洗", "Market Sizing & Trade Data Cleansing")}</b><p>{t("针对目标市场苹果汁进口统计口径混杂的问题，精细拆解普通苹果汁与浓缩苹果汁海关税号（HS Code），扣除中国原产货物的复进口，估算境外来源的进口规模；据此分别针对瓶装零售与工业原料赛道提出商超采购价与加工厂需求的交叉验证方案。", "Addressed distorted import figures in the apple juice sector by analysing the apple juice and concentrate customs codes separately and excluding Chinese-origin re-imports to estimate imports from foreign suppliers. Defined distinct channel-validation plans targeting retail procurement pricing for bottled juice and industrial specs for concentrate.")}</p></li>
              <li><b>{t("农产品选品与市场进入策略", "Fresh Produce & Beverage Category Selection")}</b><p>{t("针对海外农产品选品缺乏量化标准的问题，拆解樱桃、蓝莓及桃类的进口增速、来源集中度与供货窗口期，结合供货季和来源集中度，建议有条件地保留格鲁吉亚蓝莓的细分机会；独立完成柠檬汁与混合果蔬汁的贸易、渠道及配料交叉核验，主推的甜菜根柠檬汁单品成功入选团队优先索样与市场测试清单。", "Evaluated import growth, supplier concentration, and seasonality across cherries, blueberries, and stone fruit, identifying a potential niche for Georgian blueberries, subject to market access, buyer demand and landed cost. Independently cross-checked trade, retail, and ingredient data across lemon and mixed fruit-vegetable juices; a beetroot-lemon SKU I recommended was selected for the team's priority sampling and China market-testing shortlist.")}</p></li>
            </ul>
          </div>
        </article>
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
