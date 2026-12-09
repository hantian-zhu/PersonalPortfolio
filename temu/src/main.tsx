import { useState } from "react"
import { createRoot } from "react-dom/client"
import { canvas, marketplace, scenarios, sources } from "./analysis"
import "./style.css"

function App() {
  const [lens, setLens] = useState(0)
  const [scenario, setScenario] = useState(0)
  const actor = marketplace[lens]
  const selected = scenarios[scenario]

  return <>
    <a href="#main" className="skip">Skip to analysis</a>
    <header className="border-b border-black/15">
      <div className="shell flex flex-wrap justify-between items-center gap-x-8 gap-y-3 py-5">
        <strong>Hantian Zhu · Case study</strong>
        <nav aria-label="Case sections" className="flex gap-5 flex-wrap">
          <a href="#canvas">Lean Canvas</a><a href="#marketplace">Marketplace</a><a href="#governance">Governance</a>
        </nav>
      </div>
    </header>
    <main id="main">
      <section className="hero">
        <div className="shell">
          <p className="overline">University of Sydney · INFS6016</p>
          <h1>Temu and the cost of <em>scale.</em></h1>
          <p className="lead">Low prices and broad assortment drive trial. Can a global marketplace turn that traffic into trusted, repeat purchases?</p>
          <a className="cta" href="#canvas">Explore the business model <span aria-hidden>↓</span></a>
        </div>
      </section>
      <section id="canvas" className="shell section" aria-labelledby="canvas-heading">
        <div className="intro"><h2 id="canvas-heading">Lean Canvas</h2><p>Open each part of the model to see what it contributes and where its assumptions may break.</p></div>
        <div className="grid gap-3 md:grid-cols-3 items-start">
          {canvas.map(([title, explanation, tension]) => <details key={title} className="card">
            <summary>{title}</summary>
            <p>{explanation}</p><p className="muted">{tension}</p>
          </details>)}
        </div>
      </section>
      <section id="marketplace" className="section dark" aria-labelledby="marketplace-heading">
        <div className="shell">
          <div className="intro"><h2 id="marketplace-heading">How the marketplace grows</h2><p>Follow the exchange from buyers to the platform to merchants. Select a participant for its role and the effect on the other side.</p></div>
          <div className="choices" role="group" aria-label="Marketplace participants">
            {marketplace.map((item, index) => <button key={item.title} aria-pressed={lens === index} onClick={() => setLens(index)}>{item.title}</button>)}
          </div>
          <article className="result" aria-live="polite">
            <div><p className="overline">{actor.title}</p><h3>{actor.headline}</h3><p>{actor.description}</p></div>
            <div><p className="overline">Network effect</p><p>{actor.effect}</p></div>
          </article>
        </div>
      </section>
      <section id="governance" className="shell section" aria-labelledby="governance-heading">
        <div className="intro"><h2 id="governance-heading">Growth and governance</h2><p>Compare three strategic choices. The scenarios apply the report’s framework qualitatively.</p></div>
        <div className="choices" role="group" aria-label="Strategy scenarios">
          {scenarios.map((item, index) => <button key={item.title} aria-pressed={scenario === index} onClick={() => setScenario(index)}>{item.title}</button>)}
        </div>
        <article className="result risk" aria-live="polite">
          <div><h3>{selected.title}</h3><p>{selected.note}</p><p>{selected.mechanism}</p></div>
          <div><h4>Trade-off</h4><p>{selected.tradeoff}</p><h4>What to measure</h4><p>{selected.evidence}</p></div>
        </article>
      </section>
      <section className="shell section conclusion">
        <h2>What makes growth durable?</h2>
        <p>The report finds that affordability and assortment can keep attracting new shoppers. Sustained advantage depends on dependable transactions, repeat purchases and the ability to govern listings and sellers as the marketplace expands.</p>
        <details className="card"><summary>Selected report references</summary>
          <ul>{sources.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul>
        </details>
      </section>
    </main>
    <footer className="shell py-6">Hantian Zhu · Independent student analysis · April 2026 report</footer>
  </>
}

createRoot(document.getElementById("root")!).render(<App />)
