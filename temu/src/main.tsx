import { useState } from "react"
import { createRoot } from "react-dom/client"
import { canvas, canvasZh, marketplace, marketplaceZh, scenarios, scenariosZh, sources } from "./analysis"
import "./style.css"

const chinese = new URLSearchParams(window.location.search).get("lang") !== "en"
const t = (zh: string, en: string) => chinese ? zh : en
document.documentElement.lang = chinese ? "zh-CN" : "en"
document.title = t("Temu 平台增长与治理 · 作品集", "Temu platform strategy · Portfolio")

function App() {
  const [lens, setLens] = useState(0)
  const [scenario, setScenario] = useState(0)
  const model = chinese ? canvasZh : canvas
  const participants = chinese ? marketplaceZh : marketplace
  const strategies = chinese ? scenariosZh : scenarios
  const actor = participants[lens]
  const selected = strategies[scenario]

  return <>
    <a href="#main" className="skip">{t("跳到分析", "Skip to analysis")}</a>
    <header className="border-b border-black/15">
      <div className="shell case-nav">
        <a href="../#projects/analysis" className="case-back"><span aria-hidden="true">←</span> {t("作品集", "Portfolio")}</a>
        <nav aria-label={t("案例导航", "Case sections")} className="flex gap-x-5 gap-y-2 flex-wrap">
          <a href="#canvas">{t("精益画布", "Lean Canvas")}</a><a href="#marketplace">{t("市场结构", "Marketplace")}</a><a href="#governance">{t("平台治理", "Governance")}</a><a aria-label={t("切换英文", "Switch to Chinese")} href={chinese ? "?lang=en" : "./"}>{t("EN", "中文")}</a>
        </nav>
      </div>
    </header>
    <main id="main">
      <section className="hero">
        <div className="shell study-overview">
          <p className="overline">{t("商业模式分析 · Temu", "Business model analysis · Temu")}</p>
          <h1>{t("Temu 如何把低价获客", "After the first order,")}<br /><em>{t("转化为长期复购？", "what brings shoppers back?")}</em></h1>
          <div className="study-abstract">
            <p className="lead">{t("低价与丰富的商品选择能吸引首购。平台能否持续增长，还取决于交易是否可靠、用户是否愿意再次购买。", "Low prices and broad assortment can win the first order. Growth depends on reliable transactions and shoppers returning.")}</p>
            <a className="cta" href="#canvas">{t("阅读商业模型", "Explore the model")} <span aria-hidden="true">↓</span></a>
          </div>
          <dl className="study-questions">
            <div><dt><a href="#canvas">{t("低价获客 ↘", "Acquisition ↘")}</a></dt><dd>{t("低价如何推动首次下单？", "How do low prices encourage the first purchase?")}</dd></div>
            <div><dt><a href="#marketplace">{t("规模与复购 ↘", "Scale and repeat buying ↘")}</a></dt><dd>{t("消费者与商家如何互相带动？", "How do buyers and sellers attract each other?")}</dd></div>
            <div><dt><a href="#governance">{t("信任与治理 ↘", "Trust and governance ↘")}</a></dt><dd>{t("规模扩大后，如何维护交易质量？", "How can a growing marketplace maintain transaction quality?")}</dd></div>
          </dl>
        </div>
      </section>
      <section id="canvas" className="shell section" aria-labelledby="canvas-heading">
        <div className="intro"><h2 id="canvas-heading">{t("精益画布", "Lean Canvas")}</h2><p>{t("展开各个模块，查看它在商业模式中的作用与假设。", "Open each part of the model to see what it contributes and where its assumptions may break.")}</p></div>
        <div className="grid gap-3 md:grid-cols-3 items-start">
          {model.map(([title, explanation, tension]) => <details key={title} className="card">
            <summary>{title}</summary>
            <p>{explanation}</p><p className="muted">{tension}</p>
          </details>)}
        </div>
      </section>
      <section id="marketplace" className="section dark" aria-labelledby="marketplace-heading">
        <div className="shell">
          <div className="intro"><h2 id="marketplace-heading">{t("多边市场如何增长", "How the marketplace grows")}</h2><p>{t("切换消费者、平台与商家，查看各自在交易中的作用，以及如何影响其他参与者。", "Follow the exchange from buyers to the platform to merchants. Select a participant for its role and the effect on the other side.")}</p></div>
          <div className="choices" role="group" aria-label={t("市场参与者", "Marketplace participants")}>
            {participants.map((item, index) => <button key={item.title} aria-pressed={lens === index} onClick={() => setLens(index)}>{item.title}</button>)}
          </div>
          <article className="result" aria-live="polite">
            <div><p className="overline">{actor.title}</p><h3>{actor.headline}</h3><p>{actor.description}</p></div>
            <div><p className="overline">{t("网络效应", "Network effect")}</p><p>{actor.effect}</p></div>
          </article>
        </div>
      </section>
      <section id="governance" className="shell section" aria-labelledby="governance-heading">
        <div className="intro"><h2 id="governance-heading">{t("增长与平台治理", "Growth and governance")}</h2><p>{t("比较三种策略，了解每种策略的作用、取舍和衡量方式。", "Compare three strategic choices. The scenarios apply the report’s framework qualitatively.")}</p></div>
        <div className="choices" role="group" aria-label={t("策略情景", "Strategy scenarios")}>
          {strategies.map((item, index) => <button key={item.title} aria-pressed={scenario === index} onClick={() => setScenario(index)}>{item.title}</button>)}
        </div>
        <article className="result risk" aria-live="polite">
          <div><h3>{selected.title}</h3><p>{selected.note}</p><p>{selected.mechanism}</p></div>
          <div><h4>{t("取舍", "Trade-off")}</h4><p>{selected.tradeoff}</p><h4>{t("衡量指标", "What to measure")}</h4><p>{selected.evidence}</p></div>
        </article>
      </section>
      <section className="shell section conclusion">
        <h2>{t("什么能让增长持续？", "What makes growth durable?")}</h2>
        <p>{t("报告认为，低价与丰富的商品能不断吸引新客。持续的竞争优势还依赖可靠的交易、复购，以及规模扩大后对商品和商家的治理能力。", "The report finds that affordability and assortment can keep attracting new shoppers. Sustained advantage depends on dependable transactions, repeat purchases and the ability to govern listings and sellers as the marketplace expands.")}</p>
        <details className="card"><summary>{t("报告参考资料", "Selected report references")}</summary>
          <ul>{sources.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul>
        </details>
      </section>
    </main>
    <footer className="shell py-6">{t("朱汉天 · 独立课程分析 · 2026 年 4 月报告", "Hantian Zhu · Independent student analysis · April 2026 report")}</footer>
  </>
}

createRoot(document.getElementById("root")!).render(<App />)
