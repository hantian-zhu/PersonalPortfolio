type Language = "zh" | "en"

const stages = [
  { name: "Discover", title: ["探索方向", "Explore direction"], audience: ["在读学生", "Current students"], need: ["不确定职业方向，也不知道从哪项活动开始。", "Unsure about career direction and which activity to start with."], support: ["梳理优势与兴趣，明确职业目标，再选一项入门活动。", "Reflect on strengths and interests, set a goal and select a first activity."] },
  { name: "Prepare", title: ["准备求职", "Prepare to apply"], audience: ["求职者", "Job seekers"], need: ["需要练习在真实招聘环节中表达自己的能力。", "Needs practice communicating their skills in a real hiring process."], support: ["按申请阶段安排简历反馈、面试练习或测评中心模拟。", "Map CV feedback, interview practice and assessment-centre simulations to the application stage."] },
  { name: "Transition", title: ["过渡职场", "Transition to work"], audience: ["获得录用或已工作的毕业生", "Graduates with an offer or in work"], need: ["入职后需要理解职场沟通方式、团队规范和实际工作要求。", "Needs to understand workplace communication, team norms and expectations after starting."], support: ["连接导师、实践项目、职业社交与职场沟通练习。", "Connect mentoring, practical projects, networking and workplace communication practice."] },
] as const

const iterations = [
  { label: ["早期方案", "Early direction"], title: ["招聘流程模拟", "Recruitment simulation"], body: ["团队从简历、面试及招聘测评等环节切入，以模拟任务提升实用性。", "The team began with simulations covering applications, interviews and recruitment assessments."] },
  { label: ["第一轮 PO 反馈", "First product-owner review"], title: ["把学生到职场的转变放在中心", "Focus on the transition from study to work"], body: ["PO 认为模拟训练有价值，但应进一步回应已有服务怎样帮助不同阶段的学生，以及学生怎样适应入职初期。团队重新把画像、困难和资源对应到三段路径。", "The product owner saw value in simulation and asked how existing support served students at different stages and helped them navigate their first months at work. The team mapped personas, barriers and resources to three stages."] },
  { label: ["后续 PO 反馈", "Later product-owner review"], title: ["让演示从学生的困惑开始", "Begin the demo with the student's uncertainty"], body: ["团队把功能介绍改成一段可追踪的学生旅程：不知道从哪里开始，尝试活动，得到反馈，然后找到下一步。", "The team replaced a feature tour with a student journey: uncertainty, participation, feedback and a clearer next step."] },
] as const

export function JobSmartCover({ language }: { language: Language }) {
  const i = language === "zh" ? 0 : 1
  return <div className="work-visual visual-jobsmart-pathway">
    <div className="jobsmart-cover">
      <p className="jobsmart-kicker">USYD / INFS6032</p>
      <p className="jobsmart-cover-title">{i === 0 ? "从大学走向职场" : "From study to work"}</p>
      <ol aria-label={i === 0 ? "三个职业发展阶段" : "Three career development stages"}>
        {stages.map(stage => <li key={stage.name}><strong>{stage.name}</strong><span>{stage.title[i]}</span></li>)}
      </ol>
    </div>
  </div>
}

export function JobSmartCase({ language }: { language: Language }) {
  const t = (zh: string, en: string) => language === "zh" ? zh : en
  return <>
    <section className="case-question">
      <div className="shell question-layout">
        <p className="eyebrow">{t("研究起点", "Research brief")}</p>
        <div>
          <h2>{t("有职业服务，然后呢？", "Career support exists. What comes next?")}</h2>
          <p>{t("我们用访谈、六类画像和用户旅程定位参与障碍。学生的困惑贯穿找到活动、选择第一步和完成后的应用。团队将已有服务整理成可以按职业阶段进入的路径。", "Interviews, six personas and a journey map helped the team locate barriers to engagement. Students faced uncertainty when discovering activities, choosing a first step and applying what they learned. We organised existing support into a pathway with different entry points.")}</p>
        </div>
      </div>
    </section>
    <section className="shell jobsmart-case-section" aria-labelledby="jobsmart-case-stages">
      <div className="case-section-head">
        <h2 id="jobsmart-case-stages">{t("职业支持的三个阶段", "Three stages of career support")}</h2>
        <p>{t("团队方案 · Identity-led Engagement Pathway", "Team proposal · Identity-led Engagement Pathway")}</p>
      </div>
      <JobSmartStages language={language} />
    </section>
    <section className="shell jobsmart-case-section" aria-labelledby="jobsmart-case-feedback">
      <h2 id="jobsmart-case-feedback">{t("PO 反馈怎样改变方案", "How product-owner feedback changed the design")}</h2>
      <JobSmartIterations language={language} />
    </section>
  </>
}

export function JobSmartStages({ language }: { language: Language }) {
  const i = language === "zh" ? 0 : 1
  return <ol className="jobsmart-stages">
    {stages.map((stage, index) => <li key={stage.name}>
      <p className="jobsmart-kicker">0{index + 1} / {stage.name}</p>
      <h3>{stage.title[i]}</h3>
      <p className="jobsmart-audience">{stage.audience[i]}</p>
      <p>{stage.need[i]}</p>
      <p>{stage.support[i]}</p>
    </li>)}
  </ol>
}

export function JobSmartIterations({ language }: { language: Language }) {
  const i = language === "zh" ? 0 : 1
  return <ol className="jobsmart-iterations">
    {iterations.map(iteration => <li key={iteration.label[1]}>
      <p className="jobsmart-kicker">{iteration.label[i]}</p>
      <div><h3>{iteration.title[i]}</h3><p>{iteration.body[i]}</p></div>
    </li>)}
  </ol>
}
