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
        <div className="jobsmart-intro"><h2>{t("参与障碍", "Barriers to engagement")}</h2>
          <p>{t("Job Smart 已有简历辅导、招聘训练与实践项目。访谈和用户旅程显示，学生即使发现了这些活动，仍可能不确定哪项适合自己。六类画像归纳为三组，各自面临不同的参与障碍。", "Job Smart already offers CV support, recruitment practice and practical projects. Interviews and journey mapping show that students can discover those services and still be unsure which activity fits. Six personas were synthesised into three groups, each facing different barriers.")}</p>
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
          <div className="jobsmart-intro"><h2>{t("职业服务怎样匹配不同阶段", "How support fits each career stage")}</h2>
            <p>{t("选择一个阶段，查看学生要解决的问题、对应服务，以及怎样判断推荐是否有效。", "Select a stage to see the student’s need, the relevant support and how to assess the recommendation.")}</p>
          </div>
          <div className="jobsmart-choices" role="group" aria-label={t("职业阶段", "Career stages")}>
            {stages.map((item, n) => <button type="button" key={item.name} aria-pressed={selectedStage === n} onClick={() => setStage(n)}>{item.title[i]}</button>)}
          </div>
          <article className="jobsmart-result" aria-live="polite">
            <div><p className="jobsmart-overline">{stage.name}</p><h3>{stage.audience[i]}</h3><p>{stage.support[i]}</p></div>
            <div><p className="jobsmart-overline">{t("验证指标", "What to measure")}</p><p>{stage.signal[i]}</p></div>
          </article>
          <ol className="jobsmart-process" aria-label={t("服务流程", "Service process")}>
            {process.map((step, n) => <li key={step[1]}><span aria-hidden="true">0{n + 1}</span>{step[i]}</li>)}
          </ol>
        </div>
      </section>
      <section id="iteration" className="jobsmart-report-shell jobsmart-section">
        <div className="jobsmart-intro"><h2>{t("从招聘模拟到职业发展路径", "From recruitment simulation to a career pathway")}</h2>
          <p>{t("对照早期方案、访谈与产品负责人反馈，查看每次调整解决了什么问题。团队用 Trello 管理待办，结合 MoSCoW 和 Planning Poker 更新优先级。", "Compare the early concept with interview and product-owner feedback to see what each change addressed. The team used Trello, MoSCoW and Planning Poker to revise priorities.")}</p>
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
        <h2>{t("怎样让参与延续下去？", "What makes continued participation more likely?")}</h2>
        <p>{t("先给学生一项与当前需求有关的活动，再用反馈帮助他们选择下一步。团队的研究支持这一设计方向，是否能提升实际参与与持续使用，还需要通过实践验证。", "Give students an activity relevant to their current needs, then use feedback to help them choose what comes next. The team’s research supports this direction. Its effect on participation and retention remains to be tested.")}</p>
        <details className="jobsmart-card"><summary>{t("研究依据与贡献", "Evidence and contribution")}</summary>
          <p>{t("研究依据：访谈、六类画像、用户旅程、产品负责人反馈及团队报告。", "Research evidence: interviews, six personas, the journey map, product-owner feedback and the team report.")}</p>
          <p>{t("我参与整理画像和用户旅程，并推动早期概念探索。三阶段服务路径由团队共同提出。", "I helped consolidate personas and the user journey and initiated early concept exploration. The three-stage pathway was developed as a team.")}</p>
        </details>
      </section>
    </main>
    <footer className="jobsmart-report-shell jobsmart-footer">{t("朱汉天 · 职业服务研究 · 2026", "Hantian Zhu · Career service research · 2026")}</footer>
  </div>
}

createRoot(document.getElementById("root")!).render(<Report />)