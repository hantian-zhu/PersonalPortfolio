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
    summary: ["针对公共充电排队盲区与桩位信息滞后，原型整合行驶耗时、前车剩余时长与到站意向，按并行去重总耗时排序。主导三方信息断点梳理与众包数据治理规则设计，协同团队交付 MVP 交互原型。", "Addresses public charger queue blindness by unifying drive time, occupant remaining charge, and ETA intent under deduplicated total-time ranking. Mapped three-party information gaps and crowd-data governance rules, co-delivering the MVP interactive prototype."],
    contribution: ["主导梳理“找桩车主—在充车主—场站”三方信息断点与并行耗时排序逻辑，配套设计众包数据分级核验规则，并协同团队交付端到端 MVP 交互概念原型。", "Mapped information gaps across incoming drivers, active chargers, and stations, defined parallel-time ranking and crowd-verification rules, and co-delivered the end-to-end MVP prototype."],
    proof: ["打开充电协同原型", "Open charging prototype"],
  },
  {
    id: "social-unlock",
    type: ["校企合作", "Industry capstone"],
    headline: ["用户研究 · 首次参与 · 礼赠机制 · 交互原型", "User research · First-time participation · Gifting mechanics · Interactive prototype"],
    summary: ["针对高价门槛与陌生感导致的首次参与流失，将团购解锁、礼赠名额与同行伙伴整合进同一转化路径。担任问题与机会分析负责人，主导小组假设审计并协同团队交付端到端交互原型。", "Tackles price and social friction blocking first-time attendance by uniting group pricing, gifted spots, and optional buddy support in one conversion path. Led problem framing and assumption auditing, co-delivering the end-to-end interactive prototype."],
    contribution: ["担任问题与机会分析模块负责人，整合研究证据将课题收敛至“首次参与门槛”，主导 5 人小组假设审计，并协同团队落地团购、礼赠与同行交互原型。", "Led problem and opportunity framing, synthesising evidence to focus on first-time barriers, audited team assumptions, and co-delivered the group-pricing, gifting, and buddy prototype."],
    proof: ["打开活动原型", "Open activity prototype"],
  },
  {
    id: "temu",
    type: ["平台战略研究", "Platform strategy research"],
    headline: ["平台增长 · 复购分析 · 精益画布 · 多边市场 · 交易治理", "Platform growth · Repeat-purchase analysis · Lean Canvas · Multi-sided markets · Marketplace governance"],
    summary: ["低价补贴能拉动首单转化，却未必能沉淀规模化复购。报告结合精益画布与多边市场模型，系统评估折扣、扩品与交易治理三项战略杠杆并构建可验证 KPI 体系，独立交付交互式战略报告。", "Subsidies drive trial orders without guaranteeing repeat buying at scale. Combines Lean Canvas and multi-sided market frameworks to evaluate discount, assortment, and governance trade-offs with testable KPIs, delivered independently as an interactive strategy report."],
    contribution: ["独立完成平台战略研究与交互报告，运用精益画布与多边市场框架拆解三方激励，量化界定补贴、扩品与治理三项杠杆的取舍与核心监控 KPI。", "Independently delivered the strategy report, applying Lean Canvas and multi-sided market frameworks to evaluate discounts, assortment, and governance levers alongside testable KPIs."],
    proof: ["打开交互报告", "Open interactive report"],
  },
  {
    id: "space-reservation",
    type: ["业务流程与系统设计", "Process and system design"],
    headline: ["业务流程 · 状态流转 · 时段冲突校验 · 双端原型", "Business workflow · Status transitions · Slot conflict checks · Two-sided prototype"],
    summary: ["针对同档并发预约撞单与双端状态错位，以唯一预约主键（RSV-ID）串联顾客提单与门店审批，并在确认期执行冲突拦截。独立完成业务流程重构（BPR）与双端可交互原型演示。", "Prevents concurrent slot double-booking and out-of-sync views by linking guest requests and staff approvals under one reservation ID with confirmation-time conflict blocking. Independently delivered the workflow redesign (BPR) and clickable two-sided demo."],
    contribution: ["独立完成业务流程重构（BPR）与状态机规则设计：以唯一预约主键（RSV-ID）串联双端状态，实现确认期同档并发冲突拦截与拒单原因实时回写。", "Independently redesigned the workflow and state-machine rules, linking both views under a unique reservation ID with confirmation-time conflict blocking and synced decline reasons."],
    proof: ["打开双端预约演示", "Open two-sided booking demo"],
  },
  {
    id: "jobsmart-pathway",
    type: ["职业服务研究", "Career service research"],
    headline: ["用户访谈 · 用户旅程 · 三阶段服务路径 · 交互报告", "User interviews · User journey · Three-stage service pathway · Interactive report"],
    summary: ["针对高校职业服务入口分散与阶段匹配断层，基于用户访谈与旅程映射重构“方向探索—求职准备—职场适应”三阶段路径。独立发起早期 React PoC 并推动产品定位转型，交付交互研究报告。", "Resolves fragmented university career services through user interviews and journey mapping, restructuring support into Discover, Prepare, and Transition stages. Built an early React PoC, drove the pivot from recruitment drills, and delivered the interactive report."],
    contribution: ["基于用户访谈与旅程映射定位流失节点，独立发起早期 React 概念验证（PoC），结合产品负责人反馈推动方案从单一招聘模拟转向三阶段职业发展路径，并完成交互研究报告。", "Synthesised interview and journey evidence, built an early React PoC, drove the pivot from recruitment drills to a three-stage pathway after PO feedback, and delivered the interactive report."],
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
      <p>{t("商业咨询、商业分析（BA）与业务流程设计", "Business consulting, business analysis (BA) & workflow design")}</p>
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
          <p className="identity">{t("商业咨询 & 商业分析（BA）· 个人作品集", "Business Consulting & Analysis (BA) · Portfolio")}</p>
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
      <p className="page-subtitle">{t("朱汉天 · 商业咨询 / 商业分析（BA） / 数字化咨询", "Hantian Zhu · Business Consulting, Business Analysis (BA) & Digital Consulting")}</p>
      <p className="profile-intro">{t(
        "悉尼大学商业信息系统在读硕士，本科市场营销，求职方向为商业咨询、商业分析 / 业务分析（BA）与数字化咨询。擅长从业务决策与需求拆解切入，通过量化建模、多源数据口径核验与行业/用户证据评估商业可行性，并借助流程重构（BPR）与交互原型把业务规则落到实处。",
        "Master of Commerce student in Business Information Systems at the University of Sydney with a marketing undergraduate degree, targeting business consulting, business analysis (BA), and digital consulting. I start from the business decision and requirements, evaluate feasibility via quantitative modelling, multi-source data reconciliation, and user evidence, and validate operational rules through BPR and interactive prototypes.",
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
              <li><b>{t("供应链与关税量化建模 · 商业可行性（Business Case）", "Supply Chain & Tariff Modelling · Business Case")}</b><p>{t("针对中国茶饮原料出海欧洲的关税成本痛点，搭建 14 款茶饮小料的供应链与关税量化模型，对 11 款产品建立“中国直发”与“格鲁吉亚加工转口欧盟”双路径成本测算；结合中格自贸协定与格欧 DCFTA 核验原产地规则并开展价格敏感性分析，为中转加工模式的商业可行性提供量化决策依据。", "Built a quantitative supply chain and tariff model across 14 beverage ingredients, comparing direct China-to-EU shipments against Georgia processing and re-export across 11 SKUs. Verified preferential origin rules under the China–Georgia FTA and EU–Georgia DCFTA and ran price sensitivity analyses to underpin the business case.")}</p></li>
              <li><b>{t("多源数据清洗、口径核验与市场规模测算（Market Sizing）", "Data Cleansing, Reconciliation & Market Sizing")}</b><p>{t("针对目标市场苹果汁进口口径混杂问题，按海关税号（HS Code）开展多源数据清洗与口径核验，拆分普通与浓缩苹果汁并剔除中国原产复进口干扰，完成真实境外供给的市场规模测算（Market Sizing）及零售/工业分渠道交叉验证。", "Conducted multi-source data cleansing and reconciliation by HS Code to separate regular and concentrated apple juice, stripping out Chinese-origin re-imports to size genuine foreign supply and design channel cross-validation across retail and industrial buyers.")}</p></li>
              <li><b>{t("市场进入策略（GTM）与选品渠道核验", "Go-To-Market (GTM) & Category Channel Validation")}</b><p>{t("围绕海外农产品市场进入策略（GTM）与品类机会分析，拆解樱桃、蓝莓及桃类的进口增速与供货窗口期，锁定格鲁吉亚蓝莓错峰切入机会；独立完成柠檬汁与混合果蔬汁的贸易数据与渠道核验，主推甜菜根柠檬汁入选优先索样与市场测试清单。", "Analysed import growth and supply windows across cherries, blueberries, and stone fruit to identify counter-seasonal GTM opportunities for Georgian blueberries. Independently cross-checked trade and channel data for lemon and mixed juices, with a recommended beetroot-lemon SKU selected for priority sampling and market testing.")}</p></li>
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
