import { useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import { iterations, JobSmartHero, stages } from "./jobsmart-case"
import type { JobSmartLanguage } from "./jobsmart-case"
import "./jobsmart.css"

const process = [
  ["确认阶段和目标", "Identify the stage and goal"],
  ["匹配活动并说明理由", "Recommend an activity and explain why"],
  ["完成活动并获得反馈", "Complete an activity and receive feedback"],
  ["回顾进度、选择下一步", "Review progress and choose the next step"],
] as const

function Report() {
  const [language, setLanguage] = useState<JobSmartLanguage>(() => new URLSearchParams(location.search).get("lang") === "en" ? "en" : "zh")
  const [selectedStage, setStage] = useState(0)
  const [selectedIteration, setIteration] = useState(0)
  const i = language === "zh" ? 0 : 1
  const t = (zh: string, en: string) => i === 0 ? zh : en
  const stage = stages[selectedStage]
  const iteration = iterations[selectedIteration]

  useEffect(() => {
    document.documentElement.lang = t("zh-CN", "en")
    document.title = t("JobSmart Pathway · 职业服务研究 · 朱汉天", "JobSmart Pathway · Career service research · Hantian Zhu")
  }, [language])

  function toggleLanguage() {
    const next = language === "zh" ? "en" : "zh"
    const url = new URL(location.href)
    if (next === "en") url.searchParams.set("lang", "en")
    else url.searchParams.delete("lang")
    history.replaceState(null, "", url)
    setLanguage(next)
  }

  return <div className="jobsmart-report-surface jobsmart-report">
    <a className="jobsmart-skip" href="#report-main">{t("跳到分析", "Skip to analysis")}</a>
    <header className="jobsmart-report-header">
      <div className="jobsmart-report-shell jobsmart-report-nav">
        <a className="jobsmart-back" href="../#projects/jobsmart-pathway">← {t("作品集", "Portfolio")}</a>
        <nav aria-label={t("报告目录", "Report contents")}>
          <a href="#research">{t("用户研究", "Research")}</a>
          <a href="#pathway">{t("服务路径", "Service pathway")}</a>
          <a href="#iteration">{t("方案迭代", "Iteration")}</a>
          <button type="button" onClick={toggleLanguage} aria-label={t("切换到英文", "Switch to Chinese")}>{t("EN", "中文")}</button>
        </nav>
      </div>
    </header>
    <main id="report-main" tabIndex={-1}>
      <JobSmartHero language={language} />
      <section id="research" className="jobsmart-report-shell jobsmart-section">
        <div className="jobsmart-intro"><h2>{t("问题 · 职业服务入口分散与阶段匹配困难", "Problem · Fragmented career services and stage-matching friction")}</h2>
          <p>{t("Job Smart 已有简历辅导、招聘训练与实践项目，但访谈和用户旅程显示，很多学生即使看得到列表，依然难以判断哪项适合当前的自己。团队把访谈提炼出的六类画像归纳为三组典型需求。", "Job Smart already offers CV reviews, hiring drills, and practical projects. Yet interviews and journey mapping showed students still struggle to match options to their current stage. The team grouped six interview personas into three needs.")}</p>
        </div>
        <div className="jobsmart-research-grid">
          {stages.map(item => <details key={item.name} className="jobsmart-card">
            <summary>{item.audience[i]}</summary>
            <p>{item.evidence[i]}</p><p>{item.question[i]}</p>
          </details>)}
        </div>
      </section>
      <section id="pathway" className="jobsmart-section jobsmart-section-dark">
        <div className="jobsmart-report-shell">
          <div className="jobsmart-intro"><h2>{t("方案 · 按三个职业阶段重构服务入口", "Approach · Three-stage service entry framework")}</h2>
            <p>{t("切换不同阶段，查看访谈暴露的核心需求、建议匹配的服务，以及后续可跟踪的观察指标。", "Switch stages to compare the user need, suggested support, and follow-up signals to track.")}</p>
          </div>
          <div className="jobsmart-choices" role="group" aria-label={t("职业阶段", "Career stages")}>
            {stages.map((item, n) => <button type="button" key={item.name} aria-pressed={selectedStage === n} onClick={() => setStage(n)}>{item.title[i]}</button>)}
          </div>
          <article className="jobsmart-result" aria-live="polite">
            <div><p className="jobsmart-overline">{stage.name}</p><h3>{stage.audience[i]}</h3><p>{stage.support[i]}</p></div>
            <div><p className="jobsmart-overline">{t("建议跟踪指标", "Suggested signals")}</p><p>{stage.signal[i]}</p></div>
          </article>
          <ol className="jobsmart-process" aria-label={t("服务流程", "Service process")}>
            {process.map((step, n) => <li key={step[1]}><span aria-hidden="true">0{n + 1}</span>{step[i]}</li>)}
          </ol>
        </div>
      </section>
      <section id="iteration" className="jobsmart-report-shell jobsmart-section">
        <div className="jobsmart-intro"><h2>{t("方案演进 · 从招聘模拟到三阶段服务路径", "Approach iteration · From hiring drills to a three-stage pathway")}</h2>
          <p>{t("对照早期概念探索、访谈发现与产品负责人反馈，记录团队如何使用 Trello、MoSCoW 与 Planning Poker 调整优先级并改出最终路径。", "Trace how interview findings and product-owner feedback—prioritised by the team with Trello, MoSCoW, and Planning Poker—reshaped the concept.")}</p>
        </div>
        <div className="jobsmart-choices" role="group" aria-label={t("方案阶段", "Design iterations")}>
          {iterations.map((item, n) => <button type="button" key={item.label[1]} aria-pressed={selectedIteration === n} onClick={() => setIteration(n)}>{item.label[i]}</button>)}
        </div>
        <article className="jobsmart-result jobsmart-result-paper" aria-live="polite">
          <div><h3>{iteration.title[i]}</h3><p>{iteration.body[i]}</p></div>
          <div><h4>{t("取舍与验证", "Trade-off and validation")}</h4><p>{iteration.tradeoff[i]}</p></div>
        </article>
      </section>
      <section className="jobsmart-report-shell jobsmart-section jobsmart-conclusion">
        <h2>{t("结果 · 三阶段服务路径与交互研究报告", "Result · Three-stage service pathway and interactive report")}</h2>
        <p>{t("先给出贴合当下阶段的一小步活动，再用反馈把学生引向下一项支持。团队的研究支持这一路径设计，但对实际参与率和留存的影响仍有待后续试点验证。", "Offer one timely activity tied to the student's current stage, then use feedback to guide the next step. Research supports this structure; real uptake and retention still require live testing.")}</p>
        <details className="jobsmart-card"><summary>{t("研究依据与分工", "Evidence and contribution")}</summary>
          <p>{t("研究依据：用户访谈、六类人物画像、用户旅程图、产品负责人反馈与团队研究报告。", "Evidence base: user interviews, six personas, journey mapping, product-owner feedback, and the team report.")}</p>
          <p>{t("我的工作：参与整理访谈洞察与用户旅程、推进早期概念探索，并将团队研究成果整理成可交互报告；Discover / Prepare / Transition 三阶段路径由团队共同设计。", "My role: helped synthesise interview and journey evidence, drove early concept exploration, and built the findings into this interactive report; the Discover / Prepare / Transition pathway was designed by the team.")}</p>
        </details>
      </section>
    </main>
    <footer className="jobsmart-report-shell jobsmart-footer">{t("朱汉天 · 职业服务研究 · 2026", "Hantian Zhu · Career service research · 2026")}</footer>
  </div>
}

createRoot(document.getElementById("root")!).render(<Report />)