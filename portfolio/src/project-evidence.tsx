import type { ReactNode } from "react"
import type { cases } from "./case-studies"

export type ProjectId = keyof typeof cases
type Language = "zh" | "en"

const evidenceRoot = "./evidence/"

function Image({ file, alt, width, height, eager }: { file: string, alt: string, width: number, height: number, eager?: boolean }) {
  return <img src={evidenceRoot + file + ".jpg"} width={width} height={height} decoding="async" loading={eager ? "eager" : "lazy"} alt={alt} />
}

export function EvidencePhoto({ id, language, subject, eager }: { id: ProjectId, language: Language, subject: string, eager?: boolean }) {
  const zh = language === "zh"
  if (id === "zeekr-flow" && subject === "peer") return <Image file="zeekr-peer" width={289} height={352} eager={eager} alt={zh ? "极氪模拟站点卡，展示到达、前车剩余、充电与总耗时" : "ZEEKR prototype station card with arrival, occupant, charging and total times"} />
  if (id === "zeekr-flow") return <Image file="zeekr-eta" width={288} height={342} eager={eager} alt={zh ? "极氪原型预计到站时间选择和登记后的队列" : "ZEEKR prototype arrival choices and the local arrival queue"} />
  if (id === "social-unlock" && subject === "event") return <Image file="prezzee-activity" width={543} height={552} eager={eager} alt={zh ? "Social Unlock 桌游活动详情，显示主办人和可选陪伴伙伴" : "Social Unlock activity detail with host and optional buddy information"} />
  if (id === "social-unlock") return <Image file="prezzee-invite" width={547} height={573} eager={eager} alt={zh ? "Social Unlock 模拟赠送名额，选择活动并填写赠礼留言" : "Social Unlock gift-a-place form with activity selection and an invitation note"} />
  return <Image file="booking-conflict" width={1106} height={448} eager={eager} alt={zh ? "预约原型双端画面，第一笔已确认，第二笔仍待确认，显示同档冲突提示" : "Guest and staff views with one confirmation and a conflict message on the second request"} />
}

function EvidenceCaption({ children }: { children: ReactNode }) {
  return <div className="evidence-caption">{children}</div>
}

export function ProjectEvidence({ id, language, eager = false, highlight }: { id: ProjectId, language: Language, eager?: boolean, highlight?: boolean }) {
  const zh = language === "zh"
  if (id === "zeekr-flow") return <div className="evidence evidence-zeekr" data-cover={highlight ? id : undefined}>
    <div className="evidence-eyebrow"><span>ZEEKR FLOW</span><span>{zh ? "模拟原型截面" : "PROTOTYPE DETAIL"}</span></div>
    <div className="zeekr-panels">
      <figure><div className="photo-window"><EvidencePhoto id={id} language={language} subject="peer" eager={eager} /></div><figcaption>{zh ? "比较站点耗时" : "Compare station times"}</figcaption></figure>
      <figure><div className="photo-window"><EvidencePhoto id={id} language={language} subject="eta" eager={eager} /></div><figcaption>{zh ? "登记预计到站" : "Share arrival intent"}</figcaption></figure>
    </div>
    <EvidenceCaption><span>PEER NET</span><span aria-hidden="true">→</span><span>SOFT QUEUE</span></EvidenceCaption>
  </div>

  if (id === "social-unlock") return <div className="evidence evidence-prezzee" data-cover={highlight ? id : undefined}>
    <div className="evidence-eyebrow"><span>SOCIAL UNLOCK</span><span>{zh ? "原型界面" : "CONCEPT SCREENS"}</span></div>
    <div className="prezzee-panels">
      <figure><div className="photo-window"><EvidencePhoto id={id} language={language} subject="event" eager={eager} /></div></figure>
      <figure><div className="photo-window"><EvidencePhoto id={id} language={language} subject="gift" eager={eager} /></div></figure>
    </div>
    <EvidenceCaption><span>{zh ? "参加活动" : "Join an activity"}</span><span>{zh ? "赠送名额" : "Gift a place"}</span><span>{zh ? "选择同行" : "Choose a buddy"}</span></EvidenceCaption>
  </div>

  if (id === "temu") return <div className="evidence evidence-temu" data-cover={highlight ? id : undefined}>
    <div className="evidence-eyebrow"><span>TEMU</span><span>{zh ? "个人研究 · 2026" : "INDIVIDUAL STUDY · 2026"}</span></div>
    <div className="temu-summary"><p className="temu-cover-title">{zh ? "低价之后，" : "After the first order,"}<br /><strong>{zh ? "复购靠履约与信任" : "repeat buying relies on trust"}</strong></p>
    <ol className="temu-path" aria-label={zh ? "平台增长分析链条" : "Marketplace growth analysis"}>
      <li><span>{zh ? "首购" : "Acquisition"}</span><small>{zh ? "低价与折扣" : "Price & promotions"}</small></li>
      <li><span>{zh ? "交易" : "Fulfilment"}</span><small>{zh ? "可靠性与信任" : "Reliability & trust"}</small></li>
      <li><span>{zh ? "复购" : "Repeat buying"}</span><small>{zh ? "用户是否回来" : "Whether buyers return"}</small></li>
    </ol></div>
    <EvidenceCaption><span>{zh ? "商业模式与交易治理" : "Business model & governance"}</span><span>{zh ? "定性分析" : "Qualitative analysis"}</span></EvidenceCaption>
  </div>

  return <div className="evidence evidence-booking" data-cover={highlight ? id : undefined}>
    <div className="evidence-eyebrow"><span>{zh ? "一条预约，两端可查" : "ONE REQUEST, TWO VIEWS"}</span><span>{zh ? "示例数据" : "SAMPLE DATA"}</span></div>
    <div className="booking-interface"><EvidencePhoto id={id} language={language} subject="conflict" eager={eager} /></div>
    <div className="booking-result" aria-label={zh ? "演示中的预约状态" : "Reservation states from the demo"}>
      <span className="booking-confirmed"><strong>RSV-001</strong> {zh ? "已确认" : "Confirmed"}</span>
      <span className="booking-pending"><strong>RSV-002</strong> {zh ? "待确认 · 同档冲突" : "Pending · Slot conflict"}</span>
    </div>
  </div>
}
