import { useReducer, useState } from "react"
import { createRoot } from "react-dom/client"
import { Background, Controls, MarkerType, Position, ReactFlow } from "@xyflow/react"
import type { Edge, Node } from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { eventTypes, initial, tier, update, voucherCost } from "./model"
import type { EventType } from "./model"
import "./style.css"

const chinese = new URLSearchParams(window.location.search).get("lang") !== "en"
const t = (zh: string, en: string) => chinese ? zh : en
document.documentElement.lang = chinese ? "zh-CN" : "en"
document.title = t("安联会员积分系统 · 作品集", "Allianz loyalty system · Portfolio")

const stageCopy = [["保单与活动事件","演示会生成带有唯一编号的购买、续保或会员活动事件。"],["事件接口","接口将通过校验的事件传给规则引擎。相同编号的事件只会入账一次。"],["积分与等级规则","规则引擎计算积分与等级变化。会员等级按累计积分计算，优惠券兑换使用可用积分。"],["账户与兑换","账户记录积分流水与优惠券。兑换后可用积分相应减少。"],["会员通知","界面反馈积分入账、等级变化与优惠券发放。"],["CRM 快照","原型按最新事件生成会员快照，流程图展示与实际 CRM 同步的设计。"]] as const
const tierName = { Silver: "银卡", Gold: "金卡", Platinum: "白金卡" }
const eventName: Record<EventType, string> = { purchase: "购买保单", renewal: "保单续期", engagement: "会员活动" }

const stages = [
  { id: "events", label: "Policy & activity events", position: { x: 0, y: 110 }, detail: "The demo emits a purchase, renewal or member activity event with a unique reference." },
  { id: "api", label: "Event API", position: { x: 225, y: 110 }, detail: "The conceptual event API passes validated events to the rules engine. A repeated reference cannot add points twice." },
  { id: "rules", label: "Points & tier rules", position: { x: 450, y: 110 }, detail: "The rules engine calculates points and tier changes. Demo tiers use cumulative earned points, while vouchers use the available balance." },
  { id: "account", label: "Account & redemption", position: { x: 675, y: 110 }, detail: "The account stores the points ledger and demo voucher events. Redeeming reduces the available balance." },
  { id: "notification", label: "Member notifications", position: { x: 900, y: 35 }, detail: "The interface shows local feedback when points are earned, tiers change or a voucher is issued." },
  { id: "crm", label: "CRM snapshot", position: { x: 900, y: 190 }, detail: "The prototype derives a member snapshot after each event. Synchronisation with a real CRM is represented in the design." },
].map((item, index) => ({ ...item, label: t(stageCopy[index][0], item.label), detail: t(stageCopy[index][1], item.detail) }))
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
  const displayTier = t(tierName[currentTier], currentTier)
  const vouchers = state.entries.filter(entry => entry.points < 0).length

  return <>
    <a className="skip" href="#main">{t("跳到原型", "Skip to prototype")}</a>
    <header className="masthead"><div className="shell case-nav">
      <a href="../#projects/systems" className="case-back"><span aria-hidden="true">←</span> {t("作品集", "Portfolio")}</a>
      <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label={t("案例导航", "Case sections")}><a href="#demo">{t("积分模拟", "Simulation")}</a><a href="#architecture">{t("系统流程", "Architecture")}</a><a aria-label={t("切换英文", "Switch to Chinese")} href={chinese ? "?lang=en" : "./"}>{t("EN", "中文")}</a></nav>
    </div></header>
    <main id="main">
      <section className="hero"><div className="shell system-overview">
        <div>
          <p className="overline">{t("安联 · 信息系统原型", "Allianz · Information systems prototype")}</p>
          <h1>{t("安联会员积分系统", "Allianz loyalty system")}</h1>
          <p className="lead">{t("从保单购买或续保出发，查看积分到账、会员升等和兑换如何在同一套系统中联动。", "Follow a purchase or renewal through points allocation, tier changes and voucher redemption.")}</p>
          <a className="cta" href="#demo">{t("开始模拟", "Run the simulation")} <span aria-hidden="true">↓</span></a>
        </div>
        <section className="member-preview" aria-labelledby="member-preview-title">
          <div className="member-header"><h2 id="member-preview-title">{t("模拟会员账户", "Demo member account")}</h2><span>DEMO-MEMBER</span></div>
          <dl className="member-metrics">
            <div><dt>{t("可用积分", "Available points")}</dt><dd>{number.format(state.balance)}</dd></div>
            <div><dt>{t("会员等级", "Member tier")}</dt><dd>{displayTier}</dd></div>
          </dl>
          <ul className="member-steps" aria-label={t("积分处理流程", "Points processing steps")}>
            {[t("保单事件", "Policy event"), t("积分规则", "Points rules"), t("账户更新", "Account update")].map(step => <li key={step}>{step}</li>)}
          </ul>
        </section>
      </div></section>
      <section id="demo" className="shell section" aria-labelledby="demo-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div><h2 id="demo-heading">{t("会员与运营端模拟", "Member & operator demo")}</h2><p className="muted">{t("模拟会员账户、保单事件和优惠券。", "Simulated member, policy events and vouchers.")}</p></div>
          <button className="secondary" onClick={() => { dispatch({ type: "reset" }); setSelected("purchase"); setReference("POL-001") }}>{t("重置演示", "Reset demo")}</button>
        </div>
        <div className="dashboard">
          <section className="panel" aria-labelledby="emit-heading">
            <h3 id="emit-heading">{t("提交保单或活动事件", "Send an event")}</h3>
            <p className="muted">{t("用同一编号提交两次，查看系统如何处理重复事件。", "Submit the same reference twice to see duplicate handling.")}</p>
            <form onSubmit={event => { event.preventDefault(); dispatch({ type: "event", event: selected, ref: reference }) }}>
              <label>{t("事件类型", "Event type")}<select value={selected} onChange={event => setSelected(event.target.value as EventType)}>
                {events.map(event => <option value={event} key={event}>{t(eventName[event], eventTypes[event].title)} · +{eventTypes[event].points} {t("积分", "points")}</option>)}
              </select></label>
              <label>{t("事件编号", "Event reference")}<input required maxLength={40} value={reference} onChange={event => setReference(event.target.value)} /></label>
              <button className="cta" type="submit">{t("处理事件", "Process event")}</button>
            </form>
          </section>
          <section className="panel account" aria-labelledby="account-heading">
            <h3 id="account-heading">{t("会员账户", "Member account")}</h3>
            <dl>
              <div><dt>{t("可用积分", "Available points")}</dt><dd>{number.format(state.balance)}</dd></div>
              <div><dt>{t("会员等级", "Member tier")}</dt><dd>{displayTier}</dd></div>
              <div><dt>{t("累计积分", "Points earned")}</dt><dd>{number.format(state.earned)}</dd></div>
            </dl>
            <button className="cta" disabled={state.balance < voucherCost} onClick={() => dispatch({ type: "redeem" })}>{t("兑换 10 澳元演示券", "Redeem A$10 demo voucher")}</button>
            <p className="muted">{t(`每张优惠券需 1,000 可用积分。本次已发放 ${vouchers} 张。`, `1,000 available points per voucher. ${vouchers} issued in this session.`)}</p>
          </section>
        </div>
        <p className="notice" role="status" lang={chinese ? "en" : undefined}>{state.message}</p>
        <div className="dashboard">
          <section className="panel" aria-labelledby="history-heading"><h3 id="history-heading">{t("积分流水", "Points ledger")}</h3>
            {state.entries.length === 0 ? <p className="muted">{t("处理一笔事件后，此处会显示积分流水。", "Process an event to see a ledger entry.")}</p> :
              <ol className="ledger">{state.entries.map(entry => <li key={entry.id}><span lang={chinese ? "en" : undefined}>{entry.label}</span><strong>{entry.points > 0 ? "+" : ""}{number.format(entry.points)}</strong></li>)}</ol>}
          </section>
          <section className="panel" aria-labelledby="crm-heading"><h3 id="crm-heading">{t("CRM 快照", "CRM snapshot")}</h3>
            <p className="muted">{t("根据当前积分流水更新会员记录。", "Latest state derived from the local ledger.")}</p>
            <dl className="snapshot"><dt>{t("会员", "Member")}</dt><dd>DEMO-MEMBER</dd><dt>{t("等级", "Tier")}</dt><dd>{displayTier}</dd><dt>{t("优惠券数量", "Voucher count")}</dt><dd>{vouchers}</dd><dt>{t("可用余额", "Balance")}</dt><dd>{number.format(state.balance)}</dd></dl>
          </section>
        </div>
        <details className="panel rules">
          <summary>{t("模拟规则", "Simulation rules")}</summary>
          <p>{t("账户初始有 300 积分。购买保单、续保和参加会员活动分别获得 400、700 和 150 积分。加入时为银卡，累计达到 1,000 和 2,500 积分分别升为金卡和白金卡。等级门槛与积分规则均为原型假设。兑换只扣除可用积分。", "The starting account has 300 points. The demo awards 400 for purchase, 700 for renewal and 150 for activity. Silver starts at enrolment, Gold at 1,000 earned points and Platinum at 2,500. Tier thresholds and earning rates are prototype assumptions. Redeeming points reduces the available balance while preserving the earned total.")}</p>
        </details>
      </section>
      <section id="architecture" className="section architecture" aria-labelledby="architecture-heading">
        <div className="shell">
          <h2 id="architecture-heading">{t("从事件到会员账户", "From event to account")}</h2>
          <p className="muted">{t("选择一个节点查看它在系统中的职责。", "Select a stage to read the intended responsibility.")}</p>
          <div className="stage-controls" role="group" aria-label={t("系统流程节点", "System stages")}>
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
    <footer className="shell">{t("朱汉天的独立课程原型。所有记录与事件均在本地模拟。", "Independent student concept by Hantian Zhu. All records and events are local simulations.")}</footer>
  </>
}

createRoot(document.getElementById("root")!).render(<App />)
