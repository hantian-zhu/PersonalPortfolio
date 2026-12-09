import type { Lang } from '../types';

export function t(lang: Lang, en: string, zh: string): string {
  return lang === 'en' ? en : zh;
}

export const GUIDE_STEPS: Array<{
  enTitle: string;
  zhTitle: string;
  enBody: string;
  zhBody: string;
}> = [
  {
    enTitle: 'Choose an activity',
    zhTitle: '选择活动',
    enBody: 'Open an activity card and reserve a place.',
    zhBody: '打开活动卡片，保留名额。',
  },
  {
    enTitle: 'Build the circle',
    zhTitle: '邀请与成团',
    enBody: 'Add a simulated friend until the group is full, or choose a free activity.',
    zhBody: '模拟好友加入直至成团，或选择免费活动。',
  },
  {
    enTitle: 'Confirm your place',
    zhTitle: '确认名额',
    enBody: 'Try simulated payment or a gifted place. No money changes hands.',
    zhBody: '体验模拟支付或赠送名额，不产生真实扣款。',
  },
  {
    enTitle: 'Meet and reconnect',
    zhTitle: '见面与持续联系',
    enBody: 'Simulate check-in, choose to stay in touch and RSVP to a free follow-up.',
    zhBody: '模拟签到，自愿保持联系，报名免费的后续活动。',
  },
];

export const STORY_CHAPTERS: Array<{
  enTitle: string;
  zhTitle: string;
  enBody: string;
  zhBody: string;
  enQuote: string;
  zhQuote: string;
}> = [
  {
    enTitle: 'The missed invitation',
    zhTitle: '错过一次邀请',
    enBody:
      'Alex keeps saying “I’m busy” because going out feels too expensive. Contact becomes less frequent; Alex misses feeling included.',
    zhBody:
      'Alex 因为担心费用，总说“我很忙”。见面次数减少，也越来越缺少被接纳的感觉。',
    enQuote: '“I miss them. I just don’t know how to join.”',
    zhQuote: '“我很想他们，只是不知道怎样加入。”',
  },
  {
    enTitle: 'A friend makes room',
    zhTitle: '朋友留了一个位置',
    enBody:
      'A personal invitation and a gifted place make joining possible without a financial-hardship label.',
    zhBody: '朋友发出邀请并赠送名额，无需贴上经济困难的标签。',
    enQuote: '“This one’s on me. Come with us.”',
    zhQuote: '“这次我请你，一起来吧。”',
  },
  {
    enTitle: 'The first hello feels easier',
    zhTitle: '第一次见面更轻松',
    enBody:
      'Alex knows the group size, interests and costs. An optional buddy meets Alex at the entrance.',
    zhBody: 'Alex 提前了解人数、兴趣和费用，可选陪伴伙伴在入口迎接。',
    enQuote: '“We can walk in together.”',
    zhQuote: '“我们一起进去吧。”',
  },
  {
    enTitle: 'Something to do together',
    zhTitle: '有一件事可以一起做',
    enBody:
      'A cooperative activity creates natural opportunities to talk, help one another and enjoy shared time.',
    zhBody: '共同任务帮助大家自然交流、相互支持，并享受相聚的时间。',
    enQuote: '“Want to team up?”',
    zhQuote: '“我们一起组队吧？”',
  },
  {
    enTitle: 'A reason to meet again',
    zhTitle: '有理由再次见面',
    enBody:
      'With consent, the circle stays in touch and plans a free park meetup. Rewards and spending are optional.',
    zhBody: '成员自愿保持联系，安排免费公园相聚。奖励与消费都不是前提。',
    enQuote: '“Same group, next Saturday?”',
    zhQuote: '“下周六，我们再见一次？”',
  },
  {
    enTitle: 'A regular circle',
    zhTitle: '形成持续的朋友圈',
    enBody:
      'Alex starts making invitations. The intended outcome is dependable contact and belonging, to be evaluated over time.',
    zhBody: 'Alex 开始主动邀请伙伴。持续联系与归属感是目标，实际效果需要后续评估。',
    enQuote: '“I have people to share my week with.”',
    zhQuote: '“我有愿意分享日常生活的朋友。”',
  },
];

export const GROUP_TREAT_OPTIONS = [
  {
    value: '12',
    enLabel: 'Shared snack platter · A$12',
    zhLabel: '共享小食 · A$12',
  },
  {
    value: '16',
    enLabel: 'Group drinks · A$16',
    zhLabel: '小组饮品 · A$16',
  },
  {
    value: '8',
    enLabel: 'Extra game round · A$8',
    zhLabel: '额外一局游戏 · A$8',
  },
];
