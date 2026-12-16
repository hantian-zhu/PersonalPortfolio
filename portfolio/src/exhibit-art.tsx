import { EvidencePhoto } from "./project-evidence"
import type { ProjectId } from "./project-evidence"

type Props = { id: ProjectId, language: "zh" | "en", eager?: boolean }

export function ExhibitArt({ id, language, eager }: Props) {
  const zh = language === "zh"
  const t = (a: string, b: string) => zh ? a : b
  if (id === "zeekr-flow") return <div className="exhibit-art art-zeekr" data-cover={id}>
    <div className="art-mast"><strong>ZEEKR FLOW</strong><span>{t("公共充电协同 · 模拟示例", "Public charging · Simulated example")}</span></div>
    <div className="zeekr-focus">
      <figure className="art-station">
        <EvidencePhoto id={id} language={language} subject="peer" eager={eager} />
        <figcaption>{t("候选桩位 · 原型画面", "Candidate station · Prototype")}</figcaption>
      </figure>
      <div className="charge-decision">
        <p>{t("到站及完成充电的预计总用时", "Estimated trip and charging time")}</p>
        <div className="charge-total"><strong>34</strong><span>min</span></div>
        <dl>
          <div><dt>{t("行驶", "Drive")}</dt><dd>6 min</dd></div>
          <div><dt>{t("前车剩余", "Wait")}</dt><dd>12 min</dd></div>
          <div><dt>{t("充电", "Charge")}</dt><dd>22 min</dd></div>
        </dl>
        <p className="charge-note">{t("前车剩余与行驶可同时发生，按较长的一项计入。", "The drive overlaps the wait, so only the longer of the two counts.")}</p>
      </div>
    </div>
    <div className="art-foot"><span>PEER NET</span><span>{t("到达意向 → SOFT QUEUE", "Arrival intent → SOFT QUEUE")}</span></div>
  </div>
  if (id === "social-unlock") return <div className="exhibit-art art-social" data-cover={id}>
    <div className="art-mast"><strong>PREZZEE SOCIAL UNLOCK</strong><span>{t("合作课题 · 交互原型", "Industry capstone · Interactive concept")}</span></div>
    <div className="social-diptych">
      <figure className="social-image"><EvidencePhoto id={id} language={language} subject="event" eager={eager} /></figure>
      <figure className="social-gift"><EvidencePhoto id={id} language={language} subject="gift" eager={eager} /><figcaption>{t("把一个活动名额送给别人", "Gift someone a place")}</figcaption></figure>
    </div>
    <div className="social-route" aria-label={t("参加活动的三种设计要素", "Three parts of the participation design")}>
      <span>{t("团体价格", "Group price")}</span><span>{t("赠送名额", "Gifted place")}</span><span>{t("可选同行", "Optional buddy")}</span>
    </div>
  </div>
  if (id === "temu") return <div className="exhibit-art art-temu" data-cover={id}>
    <div className="art-mast"><strong>TEMU</strong><span>{t("独立研究 · 2026", "Independent research · 2026")}</span></div>
    <div className="report-art">
      <p className="report-title">{t("低价之后，", "After the first order,")}<br /><em>{t("复购依赖交易信任", "repeat buying relies on trust")}</em></p>
      <ol className="report-route" aria-label={t("分析框架", "Analysis framework")}>
        <li><span>{t("首购", "Acquisition")}</span><small>{t("低价与折扣", "Price and discounts")}</small></li>
        <li><span>{t("交易", "Transaction")}</span><small>{t("交付与售后", "Delivery and support")}</small></li>
        <li><span>{t("复购", "Repeat buying")}</span><small>{t("信任与交易质量", "Trust and transaction quality")}</small></li>
      </ol>
    </div>
    <div className="art-foot"><span>{t("多边市场与交易治理", "Multi-sided market and governance")}</span><span>{t("定性分析", "Qualitative analysis")}</span></div>
  </div>
  return <div className="exhibit-art art-booking" data-cover={id}>
    <div className="art-mast"><strong>{t("预约管理与运营协同", "RESERVATION OPERATIONS")}</strong><span>{t("流程原型 · 示例数据", "Workflow prototype · Sample data")}</span></div>
    <div className="booking-art-block">
      <p className="booking-art-title">{t("同一时段，只确认一笔。", "One confirmed booking per slot.")}</p>
      <EvidencePhoto id={id} language={language} subject="conflict" eager={eager} />
    </div>
    <div className="booking-art-status"><span><strong>RSV-001</strong> {t("已确认", "Confirmed")}</span><span><strong>RSV-002</strong> {t("待确认 · 同档冲突", "Pending · Slot conflict")}</span></div>
  </div>
}
