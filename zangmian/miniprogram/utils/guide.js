const experiments = {
  ambition: ["把想法提前拿出来", "你愿意为看重的目标投入，但可能习惯把准备做完才开口。", "挑一个想推进的任务，用三句话写出目标、当前进度和需要谁拍板。", "把想法发给一位相关的人，记下对方问的第一件事。", "看反馈是否明确了下一步。若还模糊，把任务范围缩到一个交付物。"],
  engine: ["做一次可见的小推进", "你可能同时推动很多事，先验证哪一步能带来实际进展。", "选一个一直停着的任务，用 25 分钟做出可展示的第一版。", "请一位同学或同事指出最先该改的一处，留下前后两版。", "回看真正推动结果的动作，决定下一周只保留哪一步。"],
  seen: ["让努力有反馈", "如果成果总在最后才被看见，你可能得不到及时反馈。", "把一项已完成的工作整理成「问题、我的动作、结果」三句话。", "分享给一位了解背景的人，请他只说哪句话最能理解你的贡献。", "把反馈最清楚的那句话留作下一次汇报的开头。"],
  studio: ["拿一个草稿去验证", "如果你在意作品完整度，可以看看更早拿反馈是否省时间。", "用 30 分钟做一个小样，比如一屏设计或一张示意图。", "给两位目标读者看，记录他们第一眼以为它能做什么。", "比较两人的理解和你的意图。先改影响理解的那一处。"],
  expression: ["用一个具体例子表达", "你可能有不少想法，值得验证哪种表达最容易让别人理解。", "围绕一个问题写一段 100 字说明，配一个亲身例子。", "请读者用一句话复述重点，记下他遗漏或误解的地方。", "重写开头，把最能说明观点的例子放在前面。"],
  growth: ["练一项可以对比的技能", "你倾向把事情做得更扎实，可以用前后两次表现判断进步。", "找一个能在 20 分钟内完成的任务，记下第一次结果和卡住的位置。", "练习最卡的一个步骤，再做一次同等难度的任务。", "按用时或错误数对比两次表现，决定是否继续练这个步骤。"],
  freedom: ["用低成本试一次新方向", "你可能想切换环境或方向，小规模试做能帮你看清具体兴趣。", "选一个想探索的方向，找一项能在 30 分钟内完成的实际任务。", "完成后记下最想继续的环节和最不想重复的环节。", "用记录决定是否再试一次，或换一种任务验证。"],
  editor: ["给旧方案做一个对照版", "你容易发现不同做法，可以用小样验证哪条调整真有帮助。", "选一页已有材料，修改一个关键点，例如标题顺序或信息层级。", "让一位读者分别看两版，记下哪版更快找到关键信息。", "保留有反馈支持的改动，把其他想法留到下一轮。"],
  security: ["把不确定拆成能确认的事", "你重视可控性，提前查清一个未知项可能比多想更有效。", "写下一件还没决定的事，圈出最影响判断的一个未知项。", "用一份公开资料或一次简短询问核实它，标记证据来源。", "根据证据决定继续、暂缓，或先补哪一条信息。"],
  anchor: ["试一次可执行的边界", "你重视稳定节奏，可以验证一次明确边界是否减少反复沟通。", "遇到一个临时请求时，明确说出你能交付的部分和可用时间。", "记录双方是否一次确认，以及是否有额外来回。", "若沟通更顺畅，就把这句话改成你自己的常用模板。"],
  radar: ["把感觉变成一句确认", "你可能很快察觉别人没说清的地方，提问可以减少猜测。", "碰到一条模糊要求，先写下你理解的结果，再用一句话向对方确认。", "记下对方补充的内容，看看是否改变了你原先的做法。", "把有帮助的确认问题留在自己的工作记录里。"],
  collector: ["从细节里提一条判断", "你愿意收集线索，可以试着把它们变成一个别人能用的判断。", "选三条与同一问题有关的信息，为每条注明出处。", "写一句判断，并标出哪条信息最能支持它。", "请一位读者指出证据缺口。下次只补最影响判断的一条。"],
  recharge: ["找出最省力的开工方式", "你可能需要一段低干扰时间，才更愿意启动手头的事。", "选一个小任务，关掉消息 20 分钟，只做第一步。", "记下开始前卡在哪里，以及这 20 分钟实际完成了什么。", "下一次用平常方式开始同类任务，比较哪种开工方式更轻松。"],
  reset: ["在卡住时换一个起点", "遇到进度停滞时，换一个更小的起点可能比继续硬撑更有效。", "选一个卡住的任务，把目标改成一个 15 分钟内能完成的片段。", "记录开始前犹豫的原因和完成后的实际进展。", "若还是卡住，区分缺时间、缺信息还是任务范围太大。"],
  independentCore: ["保留主见，也做一次校验", "你倾向独立判断，可以试一次有边界的外部校验。", "先独立写出对一个小问题的判断和两个理由。", "让一位有经验的人指出一个盲点，记录他依据什么。", "说明你保留或修改了哪条判断，给出你的理由。"]
};

function buildGuide(result, questions) {
  const answers = Array.isArray(result.answers) ? result.answers : [];
  const signals = questions.flatMap((question, index) => {
    const option = question.options.find(item => item.value === answers[index]);
    return option ? [{ question: question.title, answer: option.text, outer: option.outer, inner: option.inner }] : [];
  });
  const evidence = [
    ["表层反应", result.outerShortName, "outer", result.outerType],
    ["内在偏好", result.innerShortName, "inner", result.innerType],
  ].map(([label, title, axis, type]) => {
    const matched = signals.filter(item => item[axis] === type);
    return { axis, label, title, count: matched.length, examples: matched.slice(0, 2) };
  });
  const [title, hypothesis, action, measure, review] = experiments[result.innerType] || experiments.growth;
  return {
    answered: signals.length,
    evidence,
    experiment: {
      title,
      hypothesis,
      steps: [
        { id: "try", title: "试一个动作", detail: action },
        { id: "observe", title: "留下观察", detail: measure },
        { id: "review", title: "回看结果", detail: review },
      ],
    },
  };
}

function normalizeSteps(value) {
  return Array.isArray(value) ? ["try", "observe", "review"].filter(id => value.includes(id)) : [];
}

module.exports = { buildGuide, normalizeSteps };
