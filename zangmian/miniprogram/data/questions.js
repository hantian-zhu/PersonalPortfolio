const questions = [
  {
    "id": 1,
    "scene": "第 1 个反差瞬间",
    "title": "朋友临时约你出去，但你其实已经很累了，你会？",
    "icon": "🛋️",
    "options": [
      {
        "value": "A",
        "text": "还是去，到了现场也会正常聊天",
        "outer": "social",
        "inner": "recharge",
        "contrast": 3
      },
      {
        "value": "B",
        "text": "直接说不想出门，今天需要休息",
        "outer": "filter",
        "inner": "anchor",
        "contrast": 1
      },
      {
        "value": "C",
        "text": "说“你们玩”，然后在家睡觉、刷剧、回血",
        "outer": "chill",
        "inner": "reset",
        "contrast": 0
      },
      {
        "value": "D",
        "text": "先纠结半天，怕拒绝别人不太好",
        "outer": "compliant",
        "inner": "radar",
        "contrast": 3
      },
      {
        "value": "E",
        "text": "看是谁约，如果是重要的人就去",
        "outer": "filter",
        "inner": "anchor",
        "contrast": 1
      }
    ]
  },
  {
    "id": 2,
    "scene": "第 2 个反差瞬间",
    "title": "群聊里突然有人 cue 你发表意见，你第一反应是？",
    "icon": "💬",
    "options": [
      {
        "value": "A",
        "text": "表面淡定，其实脑子疯狂组织语言",
        "outer": "reliable",
        "inner": "seen",
        "contrast": 2
      },
      {
        "value": "B",
        "text": "直接说出自己的判断，不太绕弯",
        "outer": "independent",
        "inner": "growth",
        "contrast": 1
      },
      {
        "value": "C",
        "text": "开个玩笑糊弄过去，不想太认真",
        "outer": "abstract",
        "inner": "reset",
        "contrast": 1
      },
      {
        "value": "D",
        "text": "先观察别人怎么说，再补一句安全答案",
        "outer": "compliant",
        "inner": "collector",
        "contrast": 3
      },
      {
        "value": "E",
        "text": "如果我懂这个事，我会直接接管讨论",
        "outer": "dominant",
        "inner": "ambition",
        "contrast": 0
      }
    ]
  },
  {
    "id": 3,
    "scene": "第 3 个反差瞬间",
    "title": "你发了一条朋友圈/小红书，最在意什么？",
    "icon": "📱",
    "options": [
      {
        "value": "A",
        "text": "有没有人点赞，但我不会表现出来",
        "outer": "slow",
        "inner": "seen",
        "contrast": 3
      },
      {
        "value": "B",
        "text": "这条内容有没有表达出真实的我",
        "outer": "delicate",
        "inner": "studio",
        "contrast": 1
      },
      {
        "value": "C",
        "text": "发完就不管了，反正只是随手记录",
        "outer": "ghost",
        "inner": "editor",
        "contrast": 0
      },
      {
        "value": "D",
        "text": "会反复检查措辞，怕别人误解",
        "outer": "compliant",
        "inner": "radar",
        "contrast": 2
      },
      {
        "value": "E",
        "text": "我一般不发，但我心里其实有很多想法",
        "outer": "lowkey",
        "inner": "expression",
        "contrast": 3
      }
    ]
  },
  {
    "id": 4,
    "scene": "第 4 个反差瞬间",
    "title": "deadline 快到了，你通常是哪种状态？",
    "icon": "⏰",
    "options": [
      {
        "value": "A",
        "text": "表面很稳，其实心里已经开始报警",
        "outer": "reliable",
        "inner": "security",
        "contrast": 2
      },
      {
        "value": "B",
        "text": "拖到最后，但最后还能硬冲出来",
        "outer": "burst",
        "inner": "engine",
        "contrast": 3
      },
      {
        "value": "C",
        "text": "提前拆计划，一点点做完",
        "outer": "list",
        "inner": "growth",
        "contrast": 0
      },
      {
        "value": "D",
        "text": "一边焦虑，一边疯狂找资料",
        "outer": "delicate",
        "inner": "growth",
        "contrast": 1
      },
      {
        "value": "E",
        "text": "先把别人组织起来，大家一起推进",
        "outer": "dominant",
        "inner": "ambition",
        "contrast": 0
      }
    ]
  },
  {
    "id": 5,
    "scene": "第 5 个反差瞬间",
    "title": "别人夸你“你看起来很稳定”，你内心真实反应是？",
    "icon": "🧊",
    "options": [
      {
        "value": "A",
        "text": "其实我只是习惯把慌藏起来",
        "outer": "reliable",
        "inner": "radar",
        "contrast": 3
      },
      {
        "value": "B",
        "text": "稳定挺好的，我确实需要确定感",
        "outer": "list",
        "inner": "anchor",
        "contrast": 0
      },
      {
        "value": "C",
        "text": "他们不知道我其实很想换一种活法",
        "outer": "lowkey",
        "inner": "editor",
        "contrast": 3
      },
      {
        "value": "D",
        "text": "我只是懒得解释自己真正的想法",
        "outer": "slow",
        "inner": "independentCore",
        "contrast": 2
      },
      {
        "value": "E",
        "text": "我希望别人看到的不只是稳定，还有能力",
        "outer": "studious",
        "inner": "seen",
        "contrast": 2
      }
    ]
  },
  {
    "id": 6,
    "scene": "第 6 个反差瞬间",
    "title": "你最容易被哪种人吸引？",
    "icon": "✨",
    "options": [
      {
        "value": "A",
        "text": "很有目标感，知道自己要什么的人",
        "outer": "studious",
        "inner": "ambition",
        "contrast": 1
      },
      {
        "value": "B",
        "text": "自由、有趣、不被标准答案困住的人",
        "outer": "abstract",
        "inner": "freedom",
        "contrast": 0
      },
      {
        "value": "C",
        "text": "有作品、有表达、有个人风格的人",
        "outer": "delicate",
        "inner": "studio",
        "contrast": 1
      },
      {
        "value": "D",
        "text": "情绪稳定，能让人安心的人",
        "outer": "filter",
        "inner": "anchor",
        "contrast": 1
      },
      {
        "value": "E",
        "text": "能把一群人带起来的人",
        "outer": "dominant",
        "inner": "ambition",
        "contrast": 1
      }
    ]
  },
  {
    "id": 7,
    "scene": "第 7 个反差瞬间",
    "title": "你最不想被别人看见的一面是？",
    "icon": "🙈",
    "options": [
      {
        "value": "A",
        "text": "我其实很容易累",
        "outer": "social",
        "inner": "recharge",
        "contrast": 3
      },
      {
        "value": "B",
        "text": "我其实很在意别人怎么看我",
        "outer": "slow",
        "inner": "seen",
        "contrast": 3
      },
      {
        "value": "C",
        "text": "我其实有点想赢",
        "outer": "chill",
        "inner": "engine",
        "contrast": 3
      },
      {
        "value": "D",
        "text": "我其实很敏感，会记住很多细节",
        "outer": "reliable",
        "inner": "collector",
        "contrast": 3
      },
      {
        "value": "E",
        "text": "我其实不想一直按别人期待生活",
        "outer": "compliant",
        "inner": "freedom",
        "contrast": 3
      }
    ]
  },
  {
    "id": 8,
    "scene": "第 8 个反差瞬间",
    "title": "如果突然给你一周完全自由时间，你会？",
    "icon": "🧭",
    "options": [
      {
        "value": "A",
        "text": "先睡够，再慢慢恢复状态",
        "outer": "ghost",
        "inner": "recharge",
        "contrast": 0
      },
      {
        "value": "B",
        "text": "去一个新的地方，换个环境",
        "outer": "independent",
        "inner": "freedom",
        "contrast": 0
      },
      {
        "value": "C",
        "text": "做一个一直想做但没开始的小项目",
        "outer": "lowkey",
        "inner": "studio",
        "contrast": 2
      },
      {
        "value": "D",
        "text": "学一个能让自己变强的技能",
        "outer": "studious",
        "inner": "growth",
        "contrast": 0
      },
      {
        "value": "E",
        "text": "找朋友、组局、安排一次有意思的活动",
        "outer": "dominant",
        "inner": "ambition",
        "contrast": 1
      }
    ]
  },
  {
    "id": 9,
    "scene": "第 9 个反差瞬间",
    "title": "你做选择时最常出现的内心 OS 是？",
    "icon": "🧠",
    "options": [
      {
        "value": "A",
        "text": "这个选择稳不稳，会不会出问题",
        "outer": "list",
        "inner": "security",
        "contrast": 0
      },
      {
        "value": "B",
        "text": "我真的想要这个，还是只是别人觉得好",
        "outer": "independent",
        "inner": "editor",
        "contrast": 1
      },
      {
        "value": "C",
        "text": "如果我做出来，会不会有人看见",
        "outer": "lowkey",
        "inner": "seen",
        "contrast": 3
      },
      {
        "value": "D",
        "text": "算了，先休息一下，明天再想",
        "outer": "chill",
        "inner": "reset",
        "contrast": 0
      },
      {
        "value": "E",
        "text": "有没有办法把这个事做得更漂亮一点",
        "outer": "delicate",
        "inner": "expression",
        "contrast": 1
      }
    ]
  },
  {
    "id": 10,
    "scene": "第 10 个反差瞬间",
    "title": "如果朋友要用一句话形容你，你觉得最可能是？",
    "icon": "🗣️",
    "options": [
      {
        "value": "A",
        "text": "“你看起来很稳，但好像藏了很多想法。”",
        "outer": "reliable",
        "inner": "ambition",
        "contrast": 3
      },
      {
        "value": "B",
        "text": "“你平时挺随缘，但认真起来挺吓人。”",
        "outer": "burst",
        "inner": "engine",
        "contrast": 3
      },
      {
        "value": "C",
        "text": "“你不太主动表现，但其实很有东西。”",
        "outer": "lowkey",
        "inner": "studio",
        "contrast": 3
      },
      {
        "value": "D",
        "text": "“你看起来好相处，其实很有边界。”",
        "outer": "compliant",
        "inner": "independentCore",
        "contrast": 2
      },
      {
        "value": "E",
        "text": "“你能接住场面，但私下其实很需要安静。”",
        "outer": "social",
        "inner": "recharge",
        "contrast": 3
      }
    ]
  },
  {
    "id": 11,
    "scene": "第 11 个反差瞬间",
    "title": "新学期/新工作开始，你最像哪种开局？",
    "icon": "🎒",
    "options": [
      {
        "value": "A",
        "text": "先观察环境，不急着表现",
        "outer": "filter",
        "inner": "collector",
        "contrast": 2
      },
      {
        "value": "B",
        "text": "先把日程和任务整理清楚",
        "outer": "list",
        "inner": "anchor",
        "contrast": 0
      },
      {
        "value": "C",
        "text": "看起来随缘，其实偷偷定了目标",
        "outer": "chill",
        "inner": "ambition",
        "contrast": 3
      },
      {
        "value": "D",
        "text": "主动认识人，先把场子热起来",
        "outer": "social",
        "inner": "ambition",
        "contrast": 1
      },
      {
        "value": "E",
        "text": "保持距离，等确定安全再靠近",
        "outer": "slow",
        "inner": "independentCore",
        "contrast": 2
      }
    ]
  },
  {
    "id": 12,
    "scene": "第 12 个反差瞬间",
    "title": "当别人说“你最近好像没什么变化”，你心里会？",
    "icon": "🌱",
    "options": [
      {
        "value": "A",
        "text": "其实我变化很大，只是没说",
        "outer": "ghost",
        "inner": "engine",
        "contrast": 3
      },
      {
        "value": "B",
        "text": "我确实在恢复，先别催我",
        "outer": "ghost",
        "inner": "reset",
        "contrast": 1
      },
      {
        "value": "C",
        "text": "我在学东西，但还没展示出来",
        "outer": "studious",
        "inner": "growth",
        "contrast": 2
      },
      {
        "value": "D",
        "text": "我在等一个可以转场的机会",
        "outer": "reliable",
        "inner": "editor",
        "contrast": 3
      },
      {
        "value": "E",
        "text": "我有点在意，但装作没关系",
        "outer": "slow",
        "inner": "seen",
        "contrast": 3
      }
    ]
  },
  {
    "id": 13,
    "scene": "第 13 个反差瞬间",
    "title": "你看到别人突然变优秀，第一反应更像？",
    "icon": "📈",
    "options": [
      {
        "value": "A",
        "text": "表面祝福，心里默默开始比较",
        "outer": "burst",
        "inner": "engine",
        "contrast": 3
      },
      {
        "value": "B",
        "text": "分析他是怎么做到的",
        "outer": "studious",
        "inner": "growth",
        "contrast": 1
      },
      {
        "value": "C",
        "text": "有点被刺激到，但不想表现出来",
        "outer": "reliable",
        "inner": "seen",
        "contrast": 3
      },
      {
        "value": "D",
        "text": "觉得每个人节奏不同，我先过好自己",
        "outer": "independent",
        "inner": "security",
        "contrast": 0
      },
      {
        "value": "E",
        "text": "想知道他有没有踩过什么坑",
        "outer": "delicate",
        "inner": "collector",
        "contrast": 1
      }
    ]
  },
  {
    "id": 14,
    "scene": "第 14 个反差瞬间",
    "title": "你最常用哪种方式保护自己？",
    "icon": "🛡️",
    "options": [
      {
        "value": "A",
        "text": "表现得无所谓，降低别人期待",
        "outer": "chill",
        "inner": "ambition",
        "contrast": 3
      },
      {
        "value": "B",
        "text": "少说真实想法，先观察",
        "outer": "slow",
        "inner": "collector",
        "contrast": 2
      },
      {
        "value": "C",
        "text": "把事情安排得很稳，不给意外机会",
        "outer": "list",
        "inner": "security",
        "contrast": 1
      },
      {
        "value": "D",
        "text": "开玩笑，把认真藏起来",
        "outer": "abstract",
        "inner": "reset",
        "contrast": 3
      },
      {
        "value": "E",
        "text": "配合别人，但心里默默划线",
        "outer": "compliant",
        "inner": "independentCore",
        "contrast": 3
      }
    ]
  },
  {
    "id": 15,
    "scene": "第 15 个反差瞬间",
    "title": "如果让你做一个小账号/小作品，你最担心？",
    "icon": "🎨",
    "options": [
      {
        "value": "A",
        "text": "没人看见，也没人理解",
        "outer": "lowkey",
        "inner": "seen",
        "contrast": 3
      },
      {
        "value": "B",
        "text": "不够好，发出去会丢脸",
        "outer": "delicate",
        "inner": "expression",
        "contrast": 2
      },
      {
        "value": "C",
        "text": "坚持不下去，最后又搁置",
        "outer": "ghost",
        "inner": "reset",
        "contrast": 1
      },
      {
        "value": "D",
        "text": "方向不够专业，怕浪费时间",
        "outer": "studious",
        "inner": "growth",
        "contrast": 1
      },
      {
        "value": "E",
        "text": "被熟人看到真实想法",
        "outer": "slow",
        "inner": "studio",
        "contrast": 3
      }
    ]
  },
  {
    "id": 16,
    "scene": "第 16 个反差瞬间",
    "title": "关系里你最真实的习惯是？",
    "icon": "🤝",
    "options": [
      {
        "value": "A",
        "text": "一开始慢热，熟了之后很认真",
        "outer": "slow",
        "inner": "independentCore",
        "contrast": 2
      },
      {
        "value": "B",
        "text": "看起来好说话，但心里会筛选",
        "outer": "filter",
        "inner": "independentCore",
        "contrast": 3
      },
      {
        "value": "C",
        "text": "能活跃气氛，但回去会很累",
        "outer": "social",
        "inner": "recharge",
        "contrast": 3
      },
      {
        "value": "D",
        "text": "会记住很多细节，但不一定说",
        "outer": "delicate",
        "inner": "collector",
        "contrast": 2
      },
      {
        "value": "E",
        "text": "希望对方稳定，不要反复拉扯",
        "outer": "reliable",
        "inner": "security",
        "contrast": 1
      }
    ]
  },
  {
    "id": 17,
    "scene": "第 17 个反差瞬间",
    "title": "你最想拥有哪种“人生权限”？",
    "icon": "🔑",
    "options": [
      {
        "value": "A",
        "text": "随时换城市/换方向的自由",
        "outer": "independent",
        "inner": "editor",
        "contrast": 0
      },
      {
        "value": "B",
        "text": "不靠别人也能站住的能力",
        "outer": "studious",
        "inner": "growth",
        "contrast": 1
      },
      {
        "value": "C",
        "text": "被别人认真看见的机会",
        "outer": "lowkey",
        "inner": "seen",
        "contrast": 3
      },
      {
        "value": "D",
        "text": "稳定生活和可控节奏",
        "outer": "list",
        "inner": "anchor",
        "contrast": 0
      },
      {
        "value": "E",
        "text": "有一天用结果证明自己",
        "outer": "chill",
        "inner": "ambition",
        "contrast": 3
      }
    ]
  },
  {
    "id": 18,
    "scene": "第 18 个反差瞬间",
    "title": "别人交给你一件事，你通常会？",
    "icon": "📌",
    "options": [
      {
        "value": "A",
        "text": "先确认规则和边界，避免出错",
        "outer": "list",
        "inner": "anchor",
        "contrast": 0
      },
      {
        "value": "B",
        "text": "表面说行，心里已经开始压力测试",
        "outer": "compliant",
        "inner": "radar",
        "contrast": 2
      },
      {
        "value": "C",
        "text": "顺手把流程优化一下",
        "outer": "studious",
        "inner": "growth",
        "contrast": 1
      },
      {
        "value": "D",
        "text": "看起来轻松，其实会偷偷做完",
        "outer": "burst",
        "inner": "engine",
        "contrast": 3
      },
      {
        "value": "E",
        "text": "直接拉人分工，推进起来",
        "outer": "dominant",
        "inner": "ambition",
        "contrast": 0
      }
    ]
  },
  {
    "id": 19,
    "scene": "第 19 个反差瞬间",
    "title": "当你突然不想回消息，通常是因为？",
    "icon": "📵",
    "options": [
      {
        "value": "A",
        "text": "电量低，不想营业",
        "outer": "ghost",
        "inner": "recharge",
        "contrast": 3
      },
      {
        "value": "B",
        "text": "不知道怎么回才不伤人",
        "outer": "compliant",
        "inner": "radar",
        "contrast": 2
      },
      {
        "value": "C",
        "text": "我需要一点自己的空间",
        "outer": "independent",
        "inner": "independentCore",
        "contrast": 1
      },
      {
        "value": "D",
        "text": "对方已经踩到我的边界",
        "outer": "slow",
        "inner": "independentCore",
        "contrast": 3
      },
      {
        "value": "E",
        "text": "我在忙一个不想解释的计划",
        "outer": "ghost",
        "inner": "engine",
        "contrast": 3
      }
    ]
  },
  {
    "id": 20,
    "scene": "第 20 个反差瞬间",
    "title": "最后一题：你希望别人真正看懂你什么？",
    "icon": "🎭",
    "options": [
      {
        "value": "A",
        "text": "我看起来随缘，但不是没有目标",
        "outer": "burst",
        "inner": "engine",
        "contrast": 3
      },
      {
        "value": "B",
        "text": "我看起来冷静，但不是没有感觉",
        "outer": "reliable",
        "inner": "collector",
        "contrast": 3
      },
      {
        "value": "C",
        "text": "我看起来配合，但不是没有边界",
        "outer": "compliant",
        "inner": "independentCore",
        "contrast": 3
      },
      {
        "value": "D",
        "text": "我看起来普通，但不是没有亮点",
        "outer": "lowkey",
        "inner": "studio",
        "contrast": 3
      },
      {
        "value": "E",
        "text": "我看起来正常营业，但不是不会累",
        "outer": "social",
        "inner": "recharge",
        "contrast": 3
      }
    ]
  }
]

module.exports = { questions }
