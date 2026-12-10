import { useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import "@fontsource-variable/inter"
import "@fontsource-variable/noto-sans-sc"
import { JobSmartIterations, JobSmartStages } from "./jobsmart-case"
import "./recruiter.css"
import "./jobsmart.css"

const researchGroups = [
  { title: ["在读学生", "Current students"], examples: ["计划从学术转向行业的博士生、探索职业方向的在读大学生", "A PhD student moving towards industry and an undergraduate or postgraduate student exploring career direction"], design: ["让学生先认识自己的优势，再找到可以行动的入口。", "Help students reflect on strengths and identify a first action."] },
  { title: ["求职者", "Job seekers"], examples: ["工作经验有限的国际硕士生、正在找工作的近期毕业生", "An international master’s student with limited experience and a recent graduate looking for work"], design: ["在实际申请节点提供简历、面试及雇主期望方面的帮助。", "Offer CV, interview and employer-expectation support at the relevant application stage."] },
  { title: ["已工作的毕业生", "Working graduates"], examples: ["已进入职场的国际毕业生、有一定经验的毕业生", "An international graduate in work and an experienced graduate"], design: ["把支持延伸到入职沟通、适应和长期发展。", "Extend support to workplace communication, adjustment and development."] },
] as const

const flow = [
  ["识别阶段和目标", "Identify stage and goal", "了解学生正在探索、申请，还是过渡到工作。", "Establish whether the student is exploring, applying or transitioning into work."],
  ["匹配路径与活动", "Map to a pathway and activity", "根据当前障碍推荐对应的活动，并解释推荐理由。", "Suggest relevant activities for the current barrier and explain why they fit."],
  ["完成活动并收集反馈", "Complete an activity and gather feedback", "把完成情况、反馈和待练习的能力连起来。", "Connect completion, feedback and the next capability to practise."],
  ["回顾并选择下一步", "Reflect and choose what comes next", "学生可继续当前路径，也可随目标变化切换。", "Continue the current pathway or change direction as goals evolve."],
] as const

function Report() {
  const [language, setLanguage] = useState<"zh" | "en">(
    () => new URLSearchParams(location.search).get("lang") === "en" ? "en" : "zh"
  )
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try { return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark" } catch { return "dark" }
  })
  const i = language === "zh" ? 0 : 1
  const t = (zh: string, en: string) => i === 0 ? zh : en

  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en"
    document.title = language === "zh" ? "JobSmart Pathway · 研究报告 · 朱汉天" : "JobSmart Pathway · Research report · Hantian Zhu"
  }, [language])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try { localStorage.setItem("portfolio-theme", theme) } catch { /* Theme still works within this page. */ }
  }, [theme])

  function toggleLanguage() {
    const next = language === "zh" ? "en" : "zh"
    const url = new URL(location.href)
    if (next === "en") url.searchParams.set("lang", "en")
    else url.searchParams.delete("lang")
    history.replaceState(null, "", url)
    setLanguage(next)
  }

  return <div className="jobsmart-report theme-jobsmart-pathway">
    <a className="skip-link" href="#report-main">{t("跳到正文", "Skip to report")}</a>
    <header className="jobsmart-header">
      <div className="shell">
        <a href="../#projects/jobsmart-pathway">{t("← 返回案例", "← Back to case study")}</a>
        <div className="jobsmart-controls">
          <button type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? t("浅色", "Light") : t("深色", "Dark")}</button>
          <button type="button" onClick={toggleLanguage}>{t("English", "中文")}</button>
        </div>
      </div>
    </header>
    <main id="report-main" className="shell" tabIndex={-1}>
      <section className="jobsmart-report-hero" aria-labelledby="report-title">
        <p className="jobsmart-kicker">{t("悉尼大学 INFS6032 · 2026 小组研究", "University of Sydney INFS6032 · 2026 team research")}</p>
        <h1 id="report-title">JobSmart Pathway</h1>
        <p className="jobsmart-deck">{t("怎样让大学生找到适合自己职业阶段的下一步？", "How can students find the next step that fits their career stage?")}</p>
        <p className="jobsmart-tagline">Know yourself. Build your path. Move forward.</p>
        <nav aria-label={t("报告目录", "Report contents")} className="jobsmart-report-nav">
          <a href="#research">{t("用户研究", "Research")}</a><a href="#pathway">{t("流程设计", "Pathway")}</a><a href="#iteration">{t("敏捷迭代", "Iteration")}</a><a href="#contribution">{t("贡献与验证", "Contribution and validation")}</a>
        </nav>
      </section>
      <section className="jobsmart-report-section" id="research">
        <p className="jobsmart-kicker">01 / {t("研究", "Research")}</p>
        <h2>{t("为什么学生有时找不到适合的支持？", "Why is the right support hard to find?")}</h2>
        <p>{t("Job Smart 已经提供职业训练和实践项目。小组通过访谈、画像和用户旅程追踪学生在尝试参加前后的困惑。发现活动只是第一步，学生还需要知道适合谁、先做什么，以及完成后如何用到真实求职或工作中。", "Job Smart already offered career development and practical projects. Interviews, personas and journey mapping surfaced uncertainty both before and after joining. Finding an activity is one step; students also need to know who it is for, what to do first and how to apply what they learn.")}</p>
        <div className="jobsmart-research" aria-label={t("六类画像归纳为三组", "Six personas synthesised into three groups")}>
          {researchGroups.map((group, index) => <details key={group.title[1]} open={index === 0}>
            <summary>{group.title[i]}</summary>
            <p>{group.examples[i]}</p><p>{group.design[i]}</p>
          </details>)}
        </div>
      </section>
      <section className="jobsmart-report-section" id="pathway">
        <p className="jobsmart-kicker">02 / {t("流程设计", "Pathway design")}</p>
        <h2>Identity-led Engagement Pathway</h2>
        <p>{t("把现有职业服务组织成三个入口。学生可从自己的职业阶段开始，再随目标变化调整。", "Organise existing services around three entry points. Students can start at the stage that fits and adjust as their goals change.")}</p>
        <JobSmartStages language={language} />
        <h3 className="jobsmart-flow-title">{t("从识别需求到选择下一步", "From identifying a need to choosing a next step")}</h3>
        <ol className="jobsmart-flow">
          {flow.map(step => <li key={step[1]}><strong>{step[i]}</strong><span>{step[i + 2]}</span></li>)}
        </ol>
        <p className="jobsmart-note">{t("上方流程根据小组报告和早期设计记录整理，用于解释服务逻辑。", "The flow summarises service logic from the team report and early design records.")}</p>
      </section>
      <section className="jobsmart-report-section" id="iteration">
        <p className="jobsmart-kicker">03 / {t("敏捷迭代", "Agile iteration")}</p>
        <h2>{t("从招聘模拟到职业发展路径", "From recruitment simulation to a career pathway")}</h2>
        <JobSmartIterations language={language} />
        <p>{t("小组在 Trello 维护 To Do、In Play、Done。通过 Sprint 规划、站会、MoSCoW 和 Planning Poker，在访谈及 PO 反馈后调整优先级。", "The team tracked work in Trello across To Do, In Play and Done. Sprint planning, stand-ups, MoSCoW and Planning Poker helped revise priorities after interviews and product-owner feedback.")}</p>
      </section>
      <section className="jobsmart-report-section jobsmart-scope" id="contribution">
        <p className="jobsmart-kicker">04 / {t("贡献与验证", "Contribution and validation")}</p>
        <h2>{t("团队做了什么，我参与了什么", "Team deliverables and my contribution")}</h2>
        <dl>
          <div><dt>{t("小组成果", "Team work")}</dt><dd>{t("访谈、画像归纳、用户旅程、三阶段服务概念和演示分镜。", "Interviews, persona synthesis, journey mapping, the three-stage service concept and a demonstration storyboard.")}</dd></div>
          <div><dt>{t("我的贡献", "My contribution")}</dt><dd>{t("参与整理设计思维、画像与用户旅程材料，发起并推进早期 React 概念探索。此页由我根据小组材料整理成作品集报告。", "I helped consolidate design-thinking, persona and journey evidence and initiated early React concept exploration. I prepared this portfolio report from the team materials.")}</dd></div>
          <div><dt>{t("验证范围", "Scope of validation")}</dt><dd>{t("团队通过研究和 PO 反馈改进方案。实际参与率、持续使用和就业成效仍有待验证。", "The team refined the proposal through research and product-owner feedback. Effects on participation, continued use and employment remain to be measured.")}</dd></div>
        </dl>
      </section>
    </main>
    <footer className="shell jobsmart-report-footer"><span>{t("朱汉天 · 个人作品集", "Hantian Zhu · Portfolio")}</span><a href="../#projects/jobsmart-pathway">{t("返回 JobSmart 案例", "Back to the JobSmart case")}</a></footer>
  </div>
}

createRoot(document.getElementById("root")!).render(<Report />)
