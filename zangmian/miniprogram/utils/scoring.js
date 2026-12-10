const {
  outerTypes,
  innerTypes,
  comboRules,
  parallelLives,
  contrastLevels
} = require('../data/results')

const variantByInner = {
  ambition: '暗线版',
  engine: '暗燃版',
  seen: '发光版',
  studio: '出片版',
  expression: '作品版',
  growth: '硬核版',
  freedom: '转场版',
  editor: '改剪版',
  security: '筑底版',
  anchor: '锚点版',
  radar: '感知版',
  collector: '细节版',
  recharge: '省电版',
  reset: '重启版',
  independentCore: '门禁版'
}

const variantByOuter = {
  reliable: '冷静表层',
  chill: '低电量表层',
  slow: '门禁表层',
  social: '营业表层',
  compliant: '配合表层',
  lowkey: '背景板表层',
  studious: '标准答案表层',
  delicate: '观察表层',
  independent: '旁观表层',
  abstract: '乱码表层',
  dominant: '接管表层',
  list: '清单表层',
  ghost: '隐身表层',
  filter: '筛选表层',
  burst: '急救表层'
}

function addScore(target, key, value) {
  if (!target[key]) target[key] = 0
  target[key] += value
}

function sortTypes(weightedScores, rawScores, recencyScores, signatureScores) {
  return Object.keys(weightedScores).sort((a, b) => {
    const weightedDiff = weightedScores[b] - weightedScores[a]
    if (Math.abs(weightedDiff) > 0.0001) return weightedDiff

    const rawDiff = (rawScores[b] || 0) - (rawScores[a] || 0)
    if (rawDiff !== 0) return rawDiff

    const recencyDiff = (recencyScores[b] || 0) - (recencyScores[a] || 0)
    if (recencyDiff !== 0) return recencyDiff

    const signatureDiff = (signatureScores[b] || 0) - (signatureScores[a] || 0)
    if (signatureDiff !== 0) return signatureDiff

    return a.localeCompare(b)
  })
}

function getContrastLevel(index) {
  for (let i = 0; i < contrastLevels.length; i += 1) {
    const level = contrastLevels[i]
    if (index >= level.min && index <= level.max) return level
  }
  return contrastLevels[contrastLevels.length - 1]
}

function getOptionIndex(optionValue) {
  const code = String(optionValue || 'A').charCodeAt(0) - 65
  if (code < 0 || code > 4) return 0
  return code
}

function buildDefaultCombo(outerMeta, innerMeta) {
  return {
    name: `${outerMeta.shortName}外壳，${innerMeta.shortName}隐藏身份`,
    tagline: `你的表层身份像「${outerMeta.shortName}」，隐藏身份更接近「${innerMeta.shortName}」。`,
    contrastPoint: `你的表层身份和隐藏身份并不完全一样。别人容易先看到你「${outerMeta.shortName}」的一面，但真正推动你行动的，是更深层的「${innerMeta.shortName}」。`
  }
}

function buildMisunderstanding(outerMeta, innerMeta) {
  return `别人可能会误会你：以为你就是表层那个「${outerMeta.shortName}」。但其实你的隐藏身份更接近「${innerMeta.shortName}」。你不是故意隐藏自己，只是很多真正重要的部分，需要合适的场景才会显露出来。`
}

function buildComparison(outerMeta, innerMeta, parallelLife) {
  return {
    current: `现在的你：别人更容易看到你的表层身份「${outerMeta.shortName}」，你也习惯先用这个状态和世界相处。`,
    parallel: `平行人生里的你：你会逐渐释放隐藏身份「${innerMeta.shortName}」，走向「${parallelLife.title}」。`,
    turningPoint: `转折点：不是等一切准备完美，而是先做一个能在 7 天内完成的小行动。`,
    keep: `需要保留：你的「${outerMeta.shortName}」表层身份，它是你和世界相处的方式。`,
    letGo: `需要放下：担心别人误会你、看见你正在努力，或者过早评价你的真实想法。`
  }
}

function getVariantName(secondOuterType, secondInnerType, contrastIndex, signature) {
  const label = variantByInner[secondInnerType] || variantByOuter[secondOuterType] || '分支版'

  if (contrastIndex >= 82) return `高反差${label}`
  if (contrastIndex <= 48) return `低调${label}`

  return label
}

function buildRarity(comboKey, contrastIndex, signature, outerType, innerType) {
  const raw = (signature * 7 + contrastIndex * 5 + comboKey.length * 11 + outerType.length * 13 + innerType.length * 17) % 142
  const percent = (5.4 + raw / 10).toFixed(1)
  let label = '中等稀有'
  if (Number(percent) <= 8) label = '较少见'
  else if (Number(percent) <= 12) label = '中高反差'
  else if (Number(percent) >= 17) label = '比较常见'

  return {
    percent,
    label,
    text: `在本测试的娱乐化身份卡中，这类组合属于「${label}」区间，约 ${percent}% 的结果会落在相近的反差结构。`
  }
}

function buildFriendMisread(outerMeta, innerMeta) {
  return {
    title: '朋友最容易误会你的地方',
    text: `朋友可能会以为你只是「${outerMeta.shortName}」，但你的隐藏身份其实更接近「${innerMeta.shortName}」。越是不熟的人，越容易只看到你的第一层；越了解你的人，越能发现你真正没说出口的那一面。`,
    shareHint: `适合发给那个总觉得你是「${outerMeta.shortName}」的人看看。`
  }
}

function buildSeenThrough(contrastIndex, outerMeta, innerMeta) {
  const difficulty = Math.min(96, Math.max(32, Math.round(contrastIndex * 0.78 + outerMeta.shortName.length * 2 + innerMeta.shortName.length)))
  let label = '容易被看穿'
  if (difficulty >= 80) label = '很难被看穿'
  else if (difficulty >= 65) label = '熟人才看得穿'
  else if (difficulty >= 48) label = '相处后会露出'

  return {
    difficulty,
    label,
    text: `你的隐藏身份不是完全看不出来，但需要足够熟悉的人，才更容易从细节里看见。`
  }
}


function buildSevenDayPlan(innerType) {
  const plans = {
    ambition: [
      'Day 1：写下一个你其实很想做、但一直没开始的小目标',
      'Day 2：把目标缩小到 7 天内能完成的版本',
      'Day 3：找 3 个参考案例，别急着追求完美',
      'Day 4：完成第一个粗糙版本',
      'Day 5：发给一个信任的人看',
      'Day 6：根据反馈改一版',
      'Day 7：复盘：这件事有没有让你更接近真实的自己'
    ],
    engine: [
      'Day 1：写下你最想暗中加速的一个方向',
      'Day 2：找一个 30 分钟就能开始的训练动作',
      'Day 3：完成一次最小训练，不发朋友圈也可以',
      'Day 4：记录今天比昨天多推进了什么',
      'Day 5：把训练结果整理成一个小成果',
      'Day 6：给一个可信任的人看',
      'Day 7：决定下一周要不要正式加速'
    ],
    seen: [
      'Day 1：写下你最想被别人看见的一个能力',
      'Day 2：找一个能展示它的小形式',
      'Day 3：完成一个最小版本',
      'Day 4：发给一个朋友看',
      'Day 5：记录对方最真实的反馈',
      'Day 6：修改并补充细节',
      'Day 7：决定是否把它公开发布'
    ],
    studio: [
      'Day 1：打开你的“小宇宙工坊”，写下 5 个想法',
      'Day 2：选一个最有感觉的想法',
      'Day 3：做成一个粗糙版本',
      'Day 4：补一个标题或封面',
      'Day 5：发给一个信任的人看',
      'Day 6：根据反馈修一下',
      'Day 7：决定是否继续做成系列'
    ],
    freedom: [
      'Day 1：写下你最想逃离的不是哪里，而是什么状态',
      'Day 2：列出 3 个低成本新体验',
      'Day 3：选择其中一个预约或执行',
      'Day 4：换一个环境完成一次学习/工作',
      'Day 5：记录这次变化带来的感觉',
      'Day 6：判断它是否值得继续',
      'Day 7：给自己设计下一次小转场'
    ],
    editor: [
      'Day 1：写下最近最想剪掉的一个消耗剧情',
      'Day 2：判断它是任务、关系还是期待',
      'Day 3：删掉一个最小环节',
      'Day 4：把省下来的时间给自己',
      'Day 5：记录少掉这件事后的感受',
      'Day 6：重排一个更舒服的日程',
      'Day 7：决定下一刀剪哪里'
    ],
    security: [
      'Day 1：列出最近最让你不安的 3 件事',
      'Day 2：选一个最能被行动改善的点',
      'Day 3：拆成一个 30 分钟小任务',
      'Day 4：完成它并记录结果',
      'Day 5：整理一个更稳定的日程',
      'Day 6：减少一个无效消耗',
      'Day 7：复盘什么最能让你稳下来'
    ],
    anchor: [
      'Day 1：写下你现在最需要稳住的底座',
      'Day 2：给这个底座找一个最小行动',
      'Day 3：完成一次可见的小推进',
      'Day 4：减少一个会让你飘走的干扰',
      'Day 5：整理一个能重复执行的节奏',
      'Day 6：检查它有没有让你更安心',
      'Day 7：把这个节奏保留到下一周'
    ],
    radar: [
      'Day 1：记录今天让你印象最深的 3 个细节',
      'Day 2：选一个细节写成 100 字观察',
      'Day 3：找一个相关案例',
      'Day 4：把观察扩展成一段内容',
      'Day 5：发给一个信任的人看',
      'Day 6：记录反馈，不把反馈当成否定',
      'Day 7：整理你的“观察力素材库”'
    ],
    collector: [
      'Day 1：记录今天你收藏到的 3 个细节',
      'Day 2：给每个细节写一句判断',
      'Day 3：选一个细节展开成小观察',
      'Day 4：把观察发给一个朋友讨论',
      'Day 5：整理对方反馈',
      'Day 6：把细节变成一个小结论',
      'Day 7：开始你的“细节收藏夹”'
    ],
    recharge: [
      'Day 1：先做一件能让空间变清爽的小事',
      'Day 2：减少一个让你低电量的信息源',
      'Day 3：睡够一次，不用为休息内疚',
      'Day 4：完成一个 15 分钟轻任务',
      'Day 5：给自己安排一个安静时段',
      'Day 6：恢复一个简单规律',
      'Day 7：选一个最小目标重新启动'
    ],
    reset: [
      'Day 1：承认你现在最需要重启的不是人生，而是状态',
      'Day 2：清理一个让你卡住的小任务',
      'Day 3：给自己安排一次轻启动',
      'Day 4：完成 20 分钟不被打扰的行动',
      'Day 5：记录状态有没有变轻',
      'Day 6：减少一个重复消耗',
      'Day 7：给下周设置一个重启按钮'
    ],
    expression: [
      'Day 1：选一个你愿意表达的主题',
      'Day 2：找 3 个同类参考',
      'Day 3：写下 10 个小选题',
      'Day 4：做出第一个小作品',
      'Day 5：发给一个朋友收反馈',
      'Day 6：修改并完成第二版',
      'Day 7：决定下周是否继续'
    ],
    growth: [
      'Day 1：选择一个硬技能方向',
      'Day 2：找一个最小练习题',
      'Day 3：完成第一次练习',
      'Day 4：整理你的学习笔记',
      'Day 5：做一个小案例',
      'Day 6：请一个人给反馈',
      'Day 7：制定下一个 7 天训练目标'
    ],
    independentCore: [
      'Day 1：写下最近一次你想拒绝但没拒绝的事',
      'Day 2：想一句温和但明确的拒绝表达',
      'Day 3：练习减少过度解释',
      'Day 4：给自己留出一段不被打扰的时间',
      'Day 5：整理一个让你消耗的关系/任务',
      'Day 6：做一次小边界练习',
      'Day 7：复盘：拒绝之后真的发生了什么'
    ]
  }
  return plans[innerType] || plans.ambition
}

function calculateResult(questions, answers) {
  const outerScores = {}
  const innerScores = {}
  const outerWeighted = {}
  const innerWeighted = {}
  const outerRecency = {}
  const innerRecency = {}
  const outerSignature = {}
  const innerSignature = {}
  let contrastTotal = 0
  let answerSignature = 0

  questions.forEach((question, index) => {
    const answerValue = answers[index]
    const option = question.options.find(item => item.value === answerValue)
    if (!option) return

    const optionIndex = getOptionIndex(option.value)
    const recency = index + 1
    const outerWeight = 1 + (recency / questions.length) * 0.22 + optionIndex * 0.035 + (option.contrast || 0) * 0.015
    const innerWeight = 1 + ((questions.length - index) / questions.length) * 0.12 + optionIndex * 0.05 + (option.contrast || 0) * 0.035

    addScore(outerScores, option.outer, 1)
    addScore(innerScores, option.inner, 1)
    addScore(outerWeighted, option.outer, outerWeight)
    addScore(innerWeighted, option.inner, innerWeight)
    outerRecency[option.outer] = recency
    innerRecency[option.inner] = recency
    addScore(outerSignature, option.outer, (index + 3) * (optionIndex + 1))
    addScore(innerSignature, option.inner, (questions.length - index + 2) * (optionIndex + 1))

    contrastTotal += option.contrast || 0
    answerSignature += (index + 1) * (optionIndex + 1)
  })

  const sortedOuter = sortTypes(outerWeighted, outerScores, outerRecency, outerSignature)
  const sortedInner = sortTypes(innerWeighted, innerScores, innerRecency, innerSignature)
  const outerType = sortedOuter[0] || 'reliable'
  const innerType = sortedInner[0] || 'ambition'
  const secondOuterType = sortedOuter[1] || outerType
  const secondInnerType = sortedInner[1] || innerType

  const outerMeta = outerTypes[outerType] || outerTypes.reliable
  const innerMeta = innerTypes[innerType] || innerTypes.ambition
  const secondOuterMeta = outerTypes[secondOuterType] || outerMeta
  const secondInnerMeta = innerTypes[secondInnerType] || innerMeta

  const comboKey = `${outerType}-${innerType}`
  const combo = comboRules[comboKey] || buildDefaultCombo(outerMeta, innerMeta)

  const maxContrast = questions.length * 3
  const contrastIndex = Math.min(96, Math.max(18, Math.round(22 + (contrastTotal / maxContrast) * 74)))
  const contrastLevel = getContrastLevel(contrastIndex)
  const variantName = getVariantName(secondOuterType, secondInnerType, contrastIndex, answerSignature)
  const parallelLife = parallelLives[innerType] || parallelLives.ambition
  const comparison = buildComparison(outerMeta, innerMeta, parallelLife)
  const rarity = buildRarity(comboKey, contrastIndex, answerSignature, outerType, innerType)
  const friendMisread = buildFriendMisread(outerMeta, innerMeta)
  const seenThrough = buildSeenThrough(contrastIndex, outerMeta, innerMeta)

  return {
    id: Date.now(),
    schemaVersion: 'identity-v6-cloud',
    createdAt: new Date().toISOString(),
    answers,
    outerScores,
    innerScores,
    outerWeighted,
    innerWeighted,
    outerType,
    innerType,
    secondOuterType,
    secondInnerType,
    outerName: outerMeta.name,
    outerShortName: outerMeta.shortName,
    outerShortText: outerMeta.shortText,
    innerName: innerMeta.name,
    innerShortName: innerMeta.shortName,
    innerShortText: innerMeta.shortText,
    secondOuterName: secondOuterMeta.shortName,
    secondInnerName: secondInnerMeta.shortName,
    comboName: combo.name,
    variantName,
    identityFingerprint: `${variantName}｜副身份：${secondOuterMeta.shortName} × ${secondInnerMeta.shortName}`,
    tagline: combo.tagline,
    contrastPoint: combo.contrastPoint,
    contrastIndex,
    contrastLevelName: contrastLevel.name,
    contrastLevelDesc: contrastLevel.desc,
    rarity,
    rarityPercent: rarity.percent,
    rarityLabel: rarity.label,
    rarityText: rarity.text,
    friendMisread,
    seenThrough,
    seenThroughDifficulty: seenThrough.difficulty,
    seenThroughLabel: seenThrough.label,
    misunderstanding: buildMisunderstanding(outerMeta, innerMeta),
    parallelLife,
    comparison,
    sevenDayPlan: buildSevenDayPlan(innerType),
    analysisCards: [
      { title: '表层身份', shortText: outerMeta.shortText, fullText: outerMeta.fullText, expanded: false },
      { title: '隐藏身份', shortText: innerMeta.shortText, fullText: innerMeta.fullText, expanded: false },
      { title: '别人最容易误会你的地方', shortText: `别人容易只看到你的表层身份「${outerMeta.shortName}」。`, fullText: buildMisunderstanding(outerMeta, innerMeta), expanded: false }
    ]
  }
}

module.exports = { calculateResult }
