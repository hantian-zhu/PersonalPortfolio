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
          <p className="overline">{t("独立商业分析 · Temu", "Independent business analysis · Temu")}</p>
          <h1>{t("平台增长与复购分析", "Platform Growth and Repeat Buying")}<br /><em>{t("交易治理的策略取舍", "Strategic Trade-offs in Marketplace Governance")}</em></h1>
          <div className="study-abstract">
            <p className="lead">{t("补贴和低价很容易带来首次尝试。规模扩大后，用户是否愿意再买一次，取决于交易是否可靠、履约与售后能不能建立信任。", "Promotions and low prices can win a first order. At scale, repeat buying depends on reliable fulfilment, product quality, and trust.")}</p>
            <a className="cta" href="#canvas">{t("阅读商业模型", "Explore the model")} <span aria-hidden="true">↓</span></a>
          </div>
          <dl className="study-questions">
            <div><dt><a href="#canvas">{t("问题 · 首购拉新 ↘", "Problem · First-order trial ↘")}</a></dt><dd>{t("低价与宽广选品驱动首单试水，但未自动转化为稳定留存。", "Discounts and breadth drive initial orders without guaranteeing repeat use.")}</dd></div>
            <div><dt><a href="#marketplace">{t("方案 · 多边联动 ↘", "Approach · Marketplace flywheel ↘")}</a></dt><dd>{t("用精益画布与多边市场模型拆解买家、商家与平台的相互强化逻辑。", "Lean Canvas and two-sided logic map buyer, merchant, and platform links.")}</dd></div>
            <div><dt><a href="#governance">{t("结果 · 治理与取舍 ↘", "Result · Governance trade-offs ↘")}</a></dt><dd>{t("对比折扣、扩品与治理三类策略取舍，提出可跟踪的复购与投诉指标。", "Compares discount, assortment, and governance choices with signals to track.")}</dd></div>
          </dl>
        </div>
      </section>
      <section id="canvas" className="shell section" aria-labelledby="canvas-heading">
        <div className="intro"><h2 id="canvas-heading">{t("问题与结构 · 用精益画布拆解商业模式", "Problem & structure · Mapping the model with a Lean Canvas")}</h2><p>{t("点开九个模块，查看 Temu 获客与撮合交易的运作方式，以及规模扩大后的主要承压假设。", "Open each block to inspect how acquisition and matching work—and which assumptions face pressure at scale.")}</p></div>
        <div className="grid gap-3 md:grid-cols-3 items-start">
          {model.map(([title, explanation, tension]) => <details key={title} className="card">
            <summary>{title}</summary>
            <p>{explanation}</p><p className="muted">{tension}</p>
          </details>)}
        </div>
      </section>
      <section id="marketplace" className="section dark" aria-labelledby="marketplace-heading">
        <div className="shell">
          <div className="intro"><h2 id="marketplace-heading">{t("方案视角 · 多边市场里的三方联动", "Approach lens · How the multi-sided market works")}</h2><p>{t("切换买家、平台与商家，查看三方在交易中的职责分工及相互传导机制。", "Switch between buyers, marketplace, and merchants to inspect each role and cross-side feedback loops.")}</p></div>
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
        <div className="intro"><h2 id="governance-heading">{t("方案取舍 · 折扣、扩品与治理策略对比", "Approach trade-offs · Discounts, assortment, and governance")}</h2><p>{t("切换三种策略情景，对比各自的运作机制、潜在成本，以及后续建议跟踪的检验指标。", "Compare three strategic choices—their mechanisms, trade-offs, and suggested metrics to track.")}</p></div>
        <div className="choices" role="group" aria-label={t("策略情景", "Strategy scenarios")}>
          {strategies.map((item, index) => <button key={item.title} aria-pressed={scenario === index} onClick={() => setScenario(index)}>{item.title}</button>)}
        </div>
        <article className="result risk" aria-live="polite">
          <div><h3>{selected.title}</h3><p>{selected.note}</p><p>{selected.mechanism}</p></div>
          <div><h4>{t("取舍", "Trade-off")}</h4><p>{selected.tradeoff}</p><h4>{t("建议跟踪指标", "Suggested metrics to track")}</h4><p>{selected.evidence}</p></div>
        </article>
      </section>
      <section className="shell section conclusion">
        <h2>{t("结果 · 基于公开资料的策略比较与验证指标", "Result · Strategy comparison and validation signals from public sources")}</h2>
        <p>{t("综合精益画布与多边市场分析，低价与广泛选品能持续带来首次下单；但要把首购真正变成复购，关键在于交易可靠性以及规模扩大后对商品和商家的治理投入。文中提到的指标均用于说明后续可验证的观察方向，报告未使用内部留存或单位经济数据。", "Low prices and broad assortment can keep drawing first-time buyers. Turning trial orders into repeat purchases depends on dependable transactions and sustained investment in seller and listing governance. All metrics listed here are proposed validation signals—no internal Temu cohort or unit-economics data is used.")}</p>
        <details className="card"><summary>{t("报告参考资料", "Selected report references")}</summary>
          <ul>{sources.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul>
        </details>
      </section>
    </main>
    <footer className="shell py-6">{t("朱汉天 · 独立商业分析 · 2026 年 4 月报告", "Hantian Zhu · Independent business analysis · April 2026 report")}</footer>
  </>
}

createRoot(document.getElementById("root")!).render(<App />)
