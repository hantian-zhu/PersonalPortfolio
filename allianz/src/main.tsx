import { useReducer, useState } from "react"
import { createRoot } from "react-dom/client"
import { Background, Controls, MarkerType, Position, ReactFlow } from "@xyflow/react"
import type { Edge, Node } from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { eventTypes, initial, tier, update, voucherCost } from "./model"
import type { EventType } from "./model"
import "./style.css"

const stages = [
  { id: "events", label: "Policy & activity events", position: { x: 0, y: 110 }, detail: "The demo emits a purchase, renewal or member activity event with a unique reference." },
  { id: "api", label: "Event API", position: { x: 225, y: 110 }, detail: "The conceptual event API passes validated events to the rules engine. A repeated reference cannot add points twice." },
  { id: "rules", label: "Points & tier rules", position: { x: 450, y: 110 }, detail: "The rules engine calculates points and tier changes. Demo tiers use cumulative earned points, while vouchers use the available balance." },
  { id: "account", label: "Account & redemption", position: { x: 675, y: 110 }, detail: "The account stores the points ledger and demo voucher events. Redeeming reduces the available balance." },
  { id: "notification", label: "Member notifications", position: { x: 900, y: 35 }, detail: "The interface shows local feedback when points are earned, tiers change or a voucher is issued." },
  { id: "crm", label: "CRM snapshot", position: { x: 900, y: 190 }, detail: "The prototype derives a member snapshot after each event. Synchronisation with a real CRM is represented in the design." },
]
const connections: Array<[string, string]> = [["events", "api"], ["api", "rules"], ["rules", "account"], ["account", "notification"], ["account", "crm"]]
const flowEdges: Edge[] = connections.map(([source, target]) => ({ id: source + "-" + target, source, target, markerEnd: { type: MarkerType.ArrowClosed } }))
const events = Object.keys(eventTypes) as EventType[]
const number = new Intl.NumberFormat("en-AU")

function App() {
  const [state, dispatch] = useReducer(update, initial)
  const [selected, setSelected] = useState<EventType>("purchase")
  const [reference, setReference] = useState("POL-001")
  const [stage, setStage] = useState(stages[0])
  const flowNodes: Node[] = stages.map(item => ({
    id: item.id, position: item.position, data: { label: item.label },
    sourcePosition: Position.Right, targetPosition: Position.Left,
    selected: item.id === stage.id,
  }))
  const currentTier = tier(state.earned)
  const vouchers = state.entries.filter(entry => entry.points < 0).length

  return <>
    <a className="skip" href="#main">Skip to prototype</a>
    <header className="masthead"><div className="shell flex flex-wrap items-center justify-between gap-4 py-4">
      <strong>Hantian Zhu · Systems design</strong>
      <nav className="flex flex-wrap gap-5" aria-label="Case sections"><a href="#demo">Prototype</a><a href="#architecture">Architecture</a></nav>
    </div></header>
    <main id="main">
      <section className="hero"><div className="shell">
        <p className="overline">University of Sydney · INFS5002</p>
        <h1>Allianz loyalty<br />system concept</h1>
        <p className="lead">Explore how a policy or engagement event becomes a points reward, a tier update and a member notification.</p>
        <a className="cta" href="#demo">Run the simulation <span aria-hidden>↓</span></a>
      </div></section>
      <section id="demo" className="shell section" aria-labelledby="demo-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div><h2 id="demo-heading">Member &amp; operator demo</h2><p className="muted">Simulated member, policy events and vouchers.</p></div>
          <button className="secondary" onClick={() => { dispatch({ type: "reset" }); setSelected("purchase"); setReference("POL-001") }}>Reset demo</button>
        </div>
        <div className="dashboard">
          <section className="panel" aria-labelledby="emit-heading">
            <h3 id="emit-heading">Send an event</h3>
            <p className="muted">Submit the same reference twice to see duplicate handling.</p>
            <form onSubmit={event => { event.preventDefault(); dispatch({ type: "event", event: selected, ref: reference }) }}>
              <label>Event type<select value={selected} onChange={event => setSelected(event.target.value as EventType)}>
                {events.map(event => <option value={event} key={event}>{eventTypes[event].title} · +{eventTypes[event].points} points</option>)}
              </select></label>
              <label>Event reference<input required maxLength={40} value={reference} onChange={event => setReference(event.target.value)} /></label>
              <button className="cta" type="submit">Process event</button>
            </form>
          </section>
          <section className="panel account" aria-labelledby="account-heading">
            <h3 id="account-heading">Member account</h3>
            <dl>
              <div><dt>Available points</dt><dd>{number.format(state.balance)}</dd></div>
              <div><dt>Member tier</dt><dd>{currentTier}</dd></div>
              <div><dt>Points earned</dt><dd>{number.format(state.earned)}</dd></div>
            </dl>
            <button className="cta" disabled={state.balance < voucherCost} onClick={() => dispatch({ type: "redeem" })}>Redeem A$10 demo voucher</button>
            <p className="muted">1,000 available points per voucher. {vouchers} issued in this session.</p>
          </section>
        </div>
        <p className="notice" role="status">{state.message}</p>
        <div className="dashboard">
          <section className="panel" aria-labelledby="history-heading"><h3 id="history-heading">Points ledger</h3>
            {state.entries.length === 0 ? <p className="muted">Process an event to see a ledger entry.</p> :
              <ol className="ledger">{state.entries.map(entry => <li key={entry.id}><span>{entry.label}</span><strong>{entry.points > 0 ? "+" : ""}{number.format(entry.points)}</strong></li>)}</ol>}
          </section>
          <section className="panel" aria-labelledby="crm-heading"><h3 id="crm-heading">CRM snapshot</h3>
            <p className="muted">Latest state derived from the local ledger.</p>
            <dl className="snapshot"><dt>Member</dt><dd>DEMO-MEMBER</dd><dt>Tier</dt><dd>{currentTier}</dd><dt>Voucher count</dt><dd>{vouchers}</dd><dt>Balance</dt><dd>{number.format(state.balance)}</dd></dl>
          </section>
        </div>
        <details className="panel rules">
          <summary>Simulation rules</summary>
          <p>The starting account has 300 points. The demo awards 400 for purchase, 700 for renewal and 150 for activity. Silver starts at enrolment, Gold at 1,000 earned points and Platinum at 2,500. Tier thresholds and earning rates are prototype assumptions. Redeeming points reduces the available balance while preserving the earned total.</p>
        </details>
      </section>
      <section id="architecture" className="section architecture" aria-labelledby="architecture-heading">
        <div className="shell">
          <h2 id="architecture-heading">From event to account</h2>
          <p className="muted">Select a stage to read the intended responsibility.</p>
          <div className="stage-controls" role="group" aria-label="System stages">
            {stages.map(item => <button className="secondary" key={item.id} aria-pressed={stage.id === item.id} onClick={() => setStage(item)}>{item.label}</button>)}
          </div>
          <div className="graph">
            <ReactFlow nodes={flowNodes} edges={flowEdges} fitView fitViewOptions={{ padding: 0.15 }} minZoom={0.18} nodesDraggable={false} nodesConnectable={false} zoomOnScroll={false}
              onNodeClick={(_, node) => { const item = stages.find(candidate => candidate.id === node.id); if (item) setStage(item) }}>
              <Background /><Controls showInteractive={false} />
            </ReactFlow>
          </div>
          <article className="panel stage" aria-live="polite"><h3>{stage.label}</h3><p>{stage.detail}</p></article>
        </div>
      </section>
    </main>
    <footer className="shell">Independent student concept by Hantian Zhu. All records and events are local simulations.</footer>
  </>
}

createRoot(document.getElementById("root")!).render(<App />)
