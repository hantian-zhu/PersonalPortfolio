(() => {
  "use strict";
  const { questions, calculateResult, buildGuide, normalizeSteps } = window.Zangmian;
  const key = "zangmian.portfolio.v9";
  const main = document.querySelector("main");
  const letters = ["A", "B", "C", "D", "E"];
  const exampleAnswers = questions.map(question => question.options[0].value);
  const safe = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
  const read = () => {
    try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
  };
  const saved = read();
  let answers = Array.isArray(saved.answers) ? questions.map((q, i) =>
    q.options.some(item => item.value === saved.answers[i]) ? saved.answers[i] : null
  ) : Array(questions.length).fill(null);
  let completed = saved.completed === true && answers.every(Boolean);
  let checked = completed ? normalizeSteps(saved.checked) : [];
  let exampleChecked = [];
  let screen = "home";
  let sample = false;
  let index = Math.max(0, answers.findIndex(answer => !answer));

  function persist() {
    try { localStorage.setItem(key, JSON.stringify({ answers, completed, checked })); } catch { /* The current session continues. */ }
  }

  function show(next) {
    screen = next;
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
    main.querySelector("h1").focus({ preventScroll: true });
  }

  function home() {
    const hasDraft = !completed && answers.some(Boolean);
    return `<section class="hero">
      <div class="hero-copy">
        <p class="kicker">情境测评 · 本地作答</p>
        <h1 tabindex="-1">你的一面，<br>还有另一面。</h1>
        <p class="hero-description">通过 20 个生活情境，看看你习惯怎样回应，以及哪些内在偏好可能影响了这些选择。</p>
        <div class="actions">
          <button class="primary" data-action="${completed ? "report" : "start"}">${completed ? "打开我的报告" : hasDraft ? "继续答题" : "开始测评"} <span aria-hidden="true">→</span></button>
          <button class="secondary" data-action="sample">看示例报告</button>
        </div>
      </div>
      <div class="split-art" role="img" aria-label="表层反应和内在偏好，示例身份为冷静管理员与省电模式本体">
        <div class="face front"><span>表层反应</span><strong>表</strong><span>冷静管理员</span></div>
        <div class="face back"><span>内在偏好</span><strong>里</strong><span>省电模式本体</span></div>
      </div>
    </section>
    <section class="flow" aria-label="体验包含的步骤">
      <div><strong>情境选择</strong><p>回想真实反应，随时返回改答案。</p></div>
      <div><strong>查看依据</strong><p>每个身份都有对应的选项和命中数。</p></div>
      <div><strong>试一次</strong><p>带走一个小实验，观察结果再做判断。</p></div>
    </section>`;
  }

  function quiz() {
    const question = questions[index];
    return `<section class="quiz">
      <div class="quiz-meter">
        <span>情境 ${String(index + 1).padStart(2, "0")} / ${questions.length}</span>
        <span>已答 ${answers.filter(Boolean).length} 题</span>
      </div>
      <progress value="${index + 1}" max="${questions.length}" aria-label="答题进度"></progress>
      <h1 tabindex="-1">${safe(question.title)}</h1>
      <fieldset>
        <legend class="sr-only">选择最接近你的反应</legend>
        ${question.options.map((option, position) => `<label class="option">
          <input type="radio" name="answer" value="${safe(option.value)}" ${answers[index] === option.value ? "checked" : ""}>
          <span class="option-letter" aria-hidden="true">${letters[position]}</span><span>${safe(option.text)}</span>
        </label>`).join("")}
      </fieldset>
      <div class="actions quiz-actions">
        <button class="secondary" data-action="previous">${index === 0 ? "返回首页" : "上一题"}</button>
        <button class="primary" data-action="next" ${answers[index] ? "" : "disabled"}>${index === questions.length - 1 ? "生成报告" : "下一题"} <span aria-hidden="true">→</span></button>
      </div>
    </section>`;
  }

  function report() {
    const result = calculateResult(questions, sample ? exampleAnswers : answers);
    const guide = buildGuide(result, questions);
    const steps = sample ? exampleChecked : checked;
    return `<section class="report">
      <p class="kicker">${sample ? "示例报告" : "你的测评报告"}</p>
      <h1 tabindex="-1">${safe(result.comboName)}</h1>
      <p class="lede">${safe(result.tagline)}</p>
      <div class="profiles">
        ${guide.evidence.map((signal, position) => `<article class="profile ${position ? "inner" : "outer"}">
          <p class="profile-label">${signal.label}</p>
          <h2>${safe(signal.title)}</h2>
          <p>${safe(position ? result.innerShortText : result.outerShortText)}</p>
          <div class="profile-count">对应答案 <strong>${signal.count} / ${guide.answered}</strong></div>
        </article>`).join("")}
      </div>
      <div class="report-grid">
        <section class="evidence" aria-labelledby="evidence-heading">
          <h2 id="evidence-heading">结果从哪来</h2>
          <p class="muted">下面是与你的两个结果标签对应的实际选项。</p>
          ${guide.evidence.map(signal => `<details ${signal.axis === "outer" ? "open" : ""}>
            <summary>${signal.label} · ${safe(signal.title)}</summary>
            ${signal.examples.map(item => `<blockquote><p>${safe(item.question)}</p><strong>${safe(item.answer)}</strong></blockquote>`).join("") || "<p>这轮没有可显示的对应答案。</p>"}
          </details>`).join("")}
          <p class="method">标签按原项目规则排序。命中数是选项的归类计数，仅供自我探索参考。</p>
        </section>
        <section class="experiment" aria-labelledby="experiment-heading">
          <p class="kicker">给自己做一次小实验</p>
          <h2 id="experiment-heading">${safe(guide.experiment.title)}</h2>
          <p class="muted">${safe(guide.experiment.hypothesis)}</p>
          <div class="task-status" role="status">已完成 ${steps.length} / ${guide.experiment.steps.length} 步</div>
          <div class="tasks">
            ${guide.experiment.steps.map(item => `<label class="task">
              <input type="checkbox" data-step="${item.id}" ${steps.includes(item.id) ? "checked" : ""}>
              <span><strong>${safe(item.title)}</strong><span>${safe(item.detail)}</span></span>
            </label>`).join("")}
          </div>
        </section>
      </div>
      <div class="actions report-actions">
        <button class="primary" data-action="${sample ? "start" : "restart"}">${sample ? "试试自己的报告" : "重新测评"}</button>
        ${sample ? "" : '<button class="secondary" data-action="edit">修改我的答案</button>'}
        <button class="plain" data-action="home">回到首页</button>
      </div>
    </section>`;
  }

  function render() {
    main.innerHTML = screen === "home" ? home() : screen === "quiz" ? quiz() : report();
  }

  function openQuiz() {
    sample = false;
    const missing = answers.findIndex(answer => !answer);
    if (completed) { show("report"); return; }
    index = missing < 0 ? questions.length - 1 : missing;
    show("quiz");
  }

  main.addEventListener("change", event => {
    const input = event.target;
    if (input.name === "answer" && screen === "quiz") {
      answers[index] = input.value;
      if (completed) {
        completed = false;
        checked = [];
      }
      persist();
      main.querySelector('[data-action="next"]').disabled = false;
    }
    if (input.dataset.step && screen === "report") {
      const current = sample ? exampleChecked : checked;
      const next = normalizeSteps(input.checked ? [...current, input.dataset.step] : current.filter(id => id !== input.dataset.step));
      if (sample) exampleChecked = next;
      else { checked = next; persist(); }
      main.querySelector(".task-status").textContent = `已完成 ${next.length} / 3 步`;
    }
  });

  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-action]");
    if (!trigger) return;
    const action = trigger.dataset.action;
    if (action === "home") { show("home"); return; }
    if (action === "sample") { sample = true; exampleChecked = []; show("report"); return; }
    if (action === "report" && completed) { sample = false; show("report"); return; }
    if (action === "start") { openQuiz(); return; }
    if (action === "restart") {
      if (!window.confirm("重新测评会清除这次答案和行动进度。继续吗？")) return;
      answers = Array(questions.length).fill(null);
      completed = false;
      checked = [];
      persist();
      openQuiz();
      return;
    }
    if (action === "edit") { index = 0; show("quiz"); return; }
    if (screen !== "quiz") return;
    if (action === "previous") {
      if (index === 0) show("home");
      else { index -= 1; show("quiz"); }
      return;
    }
    if (action === "next" && answers[index]) {
      if (index < questions.length - 1) { index += 1; show("quiz"); return; }
      const missing = answers.findIndex(answer => !answer);
      if (missing >= 0) { index = missing; show("quiz"); return; }
      completed = true;
      sample = false;
      persist();
      show("report");
    }
  });

  render();
})();
