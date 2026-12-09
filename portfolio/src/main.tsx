import { useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import "./style.css"

const projects = [
  {
    id: "zeekr-flow", name: "ZEEKR Flow", palette: "zeekr", mark: "ZEEKR",
    label: ["Product design", "产品设计"],
    description: [
      "A co-created EV charging prototype that makes station availability and driver arrival intentions easier to coordinate.",
      "共同制作的电动汽车公共充电原型，演示车况共享、到达意向与社区激励。",
    ],
  },
  {
    id: "social-unlock", name: "Social Unlock", palette: "social", mark: "Social Unlock",
    label: ["User research and prototyping", "用户研究与产品原型"],
    description: [
      "A Prezzee course project exploring how group prices, gifted places and a welcoming first meeting can lower barriers to social participation.",
      "与 Prezzee 合作的课程概念项目，通过团购价格、赠送名额和陪伴伙伴，探索降低社交参与门槛。",
    ],
  },
  {
    id: "allianz", name: "Allianz Loyalty", palette: "allianz", mark: "Loyalty",
    label: ["Systems design", "信息系统设计"],
    description: [
      "An interactive loyalty concept showing how policy events become points, tier updates, vouchers and member records.",
      "用可操作的忠诚度原型演示保单事件如何触发积分、等级、优惠券与会员记录更新。",
    ],
  },
  {
    id: "temu", name: "Temu Platform Strategy", palette: "temu", mark: "Temu",
    label: ["Business model analysis", "商业模式分析"],
    description: [
      "An interactive analysis of the marketplace’s Lean Canvas, long-tail economics, network effects and governance trade-offs.",
      "通过可交互的 Lean Canvas、多边平台模型和策略情景，分析 Temu 的增长、长尾效应与平台治理。",
    ],
  },
] as const

const isChinesePreference = () => {
  try { return localStorage.getItem("portfolio-language") === "zh" } catch { return false }
}

function App() {
  const [chinese, setChinese] = useState(isChinesePreference)
  const index = chinese ? 1 : 0
  const choose = (en: string, zh: string) => chinese ? zh : en

  useEffect(() => {
    document.documentElement.lang = chinese ? "zh-CN" : "en"
    document.title = chinese ? "朱汉天 · 商业分析与产品作品集" : "Hantian Zhu · Business Analysis & Product Portfolio"
    try { localStorage.setItem("portfolio-language", chinese ? "zh" : "en") } catch { /* The current view works without storage. */ }
  }, [chinese])

  return <>
    <a className="skip" href="#main">{choose("Skip to content", "跳到正文")}</a>
    <header className="mast">
      <div className="shell flex flex-wrap justify-between items-center gap-3 py-5">
        <a className="identity" href="#main">{choose("Hantian Zhu", "朱汉天")}</a>
        <nav className="flex flex-wrap gap-5 items-center" aria-label={choose("Portfolio navigation", "作品集导航")}>
          <a href="#work">{choose("Projects", "项目")}</a>
          <a href="#about">{choose("About", "关于我")}</a>
          <button type="button" className="language" onClick={() => setChinese(current => !current)} aria-label={choose("Switch to Chinese", "切换至英文")}>{choose("中文", "English")}</button>
        </nav>
      </div>
    </header>
    <main id="main" className="shell">
      <section className="hero">
        <h1>{choose("Business analysis.", "商业分析。")}<br /><em>{choose("Product prototypes.", "产品原型。")}</em></h1>
        <div>
          <p className="lead">{choose("I turn research on customers, processes and digital platforms into business models and prototypes you can explore.", "我把用户、流程和数字平台的研究，转化成可以操作的产品原型与商业分析案例。")}</p>
          <a href="#work" className="jump">{choose("Explore my work", "查看项目")} <span aria-hidden>↓</span></a>
        </div>
      </section>
      <section id="work" className="work" aria-labelledby="work-heading">
        <h2 id="work-heading">{choose("Selected projects", "代表项目")}</h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map(project => <article key={project.id} className="project">
            <a href={`./${project.id}/`} className="project-link">
              <div className={`cover ${project.palette}`} aria-hidden="true"><span>{project.mark}</span></div>
              <div className="project-copy">
                <p className="discipline">{project.label[index]}</p>
                <h3>{project.name} <span aria-hidden>↗</span></h3>
                <p>{project.description[index]}</p>
              </div>
            </a>
          </article>)}
        </div>
      </section>
      <section id="about" className="about" aria-labelledby="about-heading">
        <h2 id="about-heading">{choose("About me", "关于我")}</h2>
        <p>{choose("I’m Hantian Zhu. My Master of Commerce studies in Business Information Systems at the University of Sydney connect business analysis with product and systems design. This portfolio brings together independent course work and team concepts.", "我是朱汉天，在悉尼大学 Master of Commerce 主修 Business Information Systems。我关注如何用商业分析、产品原型和系统设计，把业务问题转化成可以讨论和验证的方案。这里收录了我的课程分析与团队项目。")}</p>
      </section>
    </main>
    <footer className="shell footer"><span>{choose("Hantian Zhu", "朱汉天")}</span><a href="https://github.com/z1838716443-jpg/PersonalPortfolio">GitHub ↗</a></footer>
  </>
}

createRoot(document.getElementById("root")!).render(<App />)
