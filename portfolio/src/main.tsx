import { useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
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
    role: ["Group researcher and portfolio prototype", "小组研究员 · 交互原型展示"],
    action: ["Explore prototype", "体验原型"],
  },
  {
    id: "allianz", title: "Allianz Loyalty", preview: "allianz",
    label: ["Information systems design", "信息系统设计"],
    description: [
      "A policy-event simulator that lets you follow points, tier upgrades and voucher redemptions through to the member record.",
      "用模拟保单事件追踪积分、等级和优惠券兑换，并查看会员记录如何更新。",
    ],
    role: ["Course prototype", "课程原型 · 规则与流程"],
    action: ["Run simulation", "体验流程"],
  },
  {
    id: "temu", title: "Temu Platform Strategy", preview: "temu",
    label: ["Digital business model", "数字商业模式分析"],
    description: [
      "An interactive Lean Canvas and marketplace analysis of growth, network effects and governance trade-offs.",
      "用 Lean Canvas、多边市场和策略情景，分析平台如何增长，以及规模扩大带来的治理取舍。",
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
          <a href="#work">{choose("Projects", "项目")}</a>
          <a href="#about">{choose("About", "关于")}</a>
          <button type="button" className="language" onClick={() => setChinese(current => !current)} aria-label={choose("Switch to Chinese", "切换至英文")}>{choose("中文", "EN")}</button>
        </nav>
      </div>
    </header>
    <main id="main" className="shell">
      <section className="intro" aria-labelledby="portfolio-title">
        <div>
          <p className="subject">{choose("Business analysis & product design", "商业分析与产品设计")}</p>
          <h1 id="portfolio-title">{choose("Hantian Zhu", "朱汉天")} <span>{choose("朱汉天", "Hantian Zhu")}</span></h1>
          <p className="lead">{choose("Selected work in product design, platform strategy and information systems.", "这里收录了我的产品设计、平台分析和信息系统原型。")}</p>
        </div>
        <a className="work-link" href="#work">{choose("Browse projects", "浏览项目")} <span aria-hidden="true">↓</span></a>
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
      <section id="about" className="about" aria-labelledby="about-heading">
        <h2 id="about-heading">{choose("About", "关于我")}</h2>
        <div><p>{choose("I’m Hantian Zhu. My Master of Commerce studies at the University of Sydney focus on Business Information Systems.", "我是朱汉天（Hantian Zhu），在悉尼大学 Master of Commerce 主修 Business Information Systems。")}</p><p>{choose("My work combines user research, business models and process design with interactive prototypes.", "我做的项目涉及用户研究、商业模式分析和流程设计，也会把方案做成交互原型，让人可以实际操作。")}</p></div>
      </section>
    </main>
    <footer className="shell footer"><span>Hantian Zhu · 朱汉天</span><a href="https://github.com/z1838716443-jpg/PersonalPortfolio">GitHub <span aria-hidden="true">↗</span></a></footer>
  </>
}

createRoot(document.getElementById("root")!).render(<App />)
