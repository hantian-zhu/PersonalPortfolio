import { useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource/ibm-plex-sans/latin-400.css"
import "@fontsource/ibm-plex-sans/latin-500.css"
import "@fontsource/ibm-plex-sans/latin-600.css"
import "@fontsource-variable/noto-sans-sc"
import "./style.css"

const projects = [
  {
    id: "zeekr-flow", title: "ZEEKR Flow", preview: "zeekr",
    label: ["EV charging coordination", "公共充电协同"],
    description: [
      "An interactive prototype for sharing charging status, coordinating arrivals and rewarding contributions.",
      "通过车况共享、预计到达与积分激励，让车主更容易协调公共充电。",
    ],
    role: ["Co-created prototype", "共同制作 · 朱汉天 & 吴世杰"],
    action: ["Explore prototype", "查看原型"],
  },
  {
    id: "social-unlock", title: "Social Unlock", preview: "social",
    label: ["Prezzee course collaboration", "Prezzee 课程合作项目"],
    description: [
      "Group prices, gifted places and optional buddies make it easier to say yes to a social invitation.",
      "用团购价、赠送名额和可选陪伴伙伴，降低第一次参与社交活动的门槛。",
    ],
    role: ["Group researcher and portfolio prototype", "小组研究员 · 交互原型"],
    action: ["Explore prototype", "体验原型"],
  },
  {
    id: "allianz", title: "Allianz Loyalty", preview: "allianz",
    label: ["Information systems design", "信息系统设计"],
    description: [
      "A policy-event simulator that lets you follow points, tier upgrades and voucher redemptions through to the member record.",
      "从保单事件出发，追踪积分到账、等级变化与优惠券兑换。",
    ],
    role: ["Course prototype", "课程原型 · 规则与流程"],
    action: ["Run simulation", "体验流程"],
  },
  {
    id: "temu", title: "Temu Platform Strategy", preview: "temu",
    label: ["Digital business model", "数字商业模式分析"],
    description: [
      "An interactive Lean Canvas and marketplace analysis of growth, network effects and governance trade-offs.",
      "结合 Lean Canvas 和多边市场模型，分析增长、留存与治理之间的取舍。",
    ],
    role: ["Individual analysis", "个人报告 · 交互案例"],
    action: ["Explore case", "查看案例"],
  },
] as const

const savedLanguage = () => {
  try { return localStorage.getItem("portfolio-language") !== "en" } catch { return true }
}

const socialArtwork = new URL("social-unlock-preview.jpg", document.baseURI).href

function ProjectPreview({ type }: { type: typeof projects[number]["preview"] }) {
  if (type === "social") return <div className="preview preview-social" aria-hidden="true">
    <img src={socialArtwork} alt="" width="1440" height="960" />
    <div className="social-caption"><strong>Make room<br />for connection.</strong><span>Social Unlock · Prezzee concept</span></div>
  </div>

  if (type === "zeekr") return <div className="preview preview-zeekr" aria-hidden="true">
    <div className="zeekr-copy"><span>CHARGING SESSION</span><strong>62<span>%</span></strong><div className="charge-meter"><i /></div><small>Battery state of charge</small></div>
    <div className="zeekr-board">
      <div className="board-header">PEER NET <span>SIMULATION</span></div>
      <div><span className="point active-point" /> Bondi Junction <b>Stall A4</b></div>
      <div><span className="point" /> Eastgardens <b>Stall B1</b></div>
      <div><span className="point" /> Rose Bay <b>Stall 1</b></div>
    </div>
  </div>

  if (type === "allianz") return <div className="preview preview-allianz" aria-hidden="true">
    <div className="allianz-window"><div className="mini-title">MEMBER ACCOUNT</div><div className="member-stats">
      <div><span>Available points</span><strong>300</strong></div><div><span>Member tier</span><strong>Silver</strong></div>
    </div><div className="mini-path"><span>Policy event</span><i /><span>Points rules</span><i /><span>Account</span></div></div>
  </div>

  return <div className="preview preview-temu" aria-hidden="true">
    <div className="temu-window"><div className="mini-title">LEAN CANVAS</div><div className="canvas-grid">
      <span>Problem</span><span>Solution</span><span>Customer segments</span><span>Cost structure</span><span>Key metrics</span><span>Revenue logic</span>
    </div></div>
  </div>
}

function App() {
  const [chinese, setChinese] = useState(savedLanguage)
  const language = chinese ? 1 : 0
  const choose = (en: string, zh: string) => chinese ? zh : en

  useEffect(() => {
    document.documentElement.lang = chinese ? "zh-CN" : "en"
    document.title = chinese ? "Hantian Zhu 朱汉天 · 个人作品集" : "Hantian Zhu · Business Analysis & Product Portfolio"
    try { localStorage.setItem("portfolio-language", chinese ? "zh" : "en") } catch { /* The current view works without storage. */ }
  }, [chinese])

  return <>
    <a className="skip" href="#main">{choose("Skip to content", "跳到正文")}</a>
    <header className="mast">
      <div className="shell mast-inner">
        <a className="identity" href="#main">Hantian Zhu</a>
        <nav aria-label={choose("Portfolio navigation", "作品集导航")}>
          <a href="#about">{choose("About", "关于我")}</a>
          <a href="#work">{choose("Projects", "项目")}</a>
          <button type="button" className="language" onClick={() => setChinese(current => !current)} aria-label={choose("Switch to Chinese", "切换至英文")}>{choose("中文", "EN")}</button>
        </nav>
      </div>
    </header>
    <main id="main" className="shell">
      <section id="about" className="intro" aria-labelledby="portfolio-title">
        <div className="intro-identity">
          <p className="name-secondary">{choose("朱汉天", "Hantian Zhu")}</p>
          <h1 id="portfolio-title">{choose("Hantian Zhu", "朱汉天")}</h1>
          <p className="subject">{choose("Business analysis & product design", "商业分析与产品设计")}</p>
          <a className="work-link" href="#work">{choose("Browse projects", "浏览项目")} <span aria-hidden="true">↓</span></a>
        </div>
        <div className="intro-bio">
          <h2>{choose("About me", "关于我")}</h2>
          <p>{choose("Master of Commerce, Business Information Systems at the University of Sydney.", "悉尼大学商学硕士，商业信息系统方向。")}</p>
          <p>{choose("I use research and process modelling to understand business problems, then build prototypes to test how a product might solve them.", "我用用户研究和流程建模分析业务问题，再做成交互原型，看看方案能否解决实际需求。")}</p>
        </div>
      </section>
      <section id="work" className="work" aria-labelledby="work-heading">
        <h2 id="work-heading">{choose("Selected projects", "项目选集")}</h2>
        <div className="projects">
          {projects.map(project => <article key={project.id} className="project">
            <a href={`./${project.id}/`} className="project-link">
              <ProjectPreview type={project.preview} />
              <div className="project-copy">
                <p className="discipline">{project.label[language]}</p>
                <h3>{project.title}</h3>
                <p className="description">{project.description[language]}</p>
                <div className="project-meta"><span>{project.role[language]}</span><span className="project-action">{project.action[language]} <span aria-hidden="true">↗</span></span></div>
              </div>
            </a>
          </article>)}
        </div>
      </section>
    </main>
    <footer className="shell footer"><span>Hantian Zhu · 朱汉天</span><a href="https://github.com/z1838716443-jpg/PersonalPortfolio">GitHub <span aria-hidden="true">↗</span></a></footer>
  </>
}

createRoot(document.getElementById("root")!).render(<App />)
