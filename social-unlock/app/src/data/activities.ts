import gamesImg from '../assets/images/activity_board_games_1796806184867.jpg';
import clayImg from '../assets/images/activity_clay_studio_1796806185300.jpg';
import walkImg from '../assets/images/activity_waterfront_walk_1796806184440.jpg';
import heroImg from '../assets/images/hero_shared_table_1796806183275.jpg';
import type { Activity, ActivityId, Lang } from '../types';

export const HERO_IMAGE = heroImg;

export const ACTIVITIES: Activity[] = [
  {
    id: 'games',
    title: ['A little play, a little connection', '一起玩，也一起认识'],
    cat: 'play',
    area: ['Newtown · Sydney', 'Newtown · 悉尼'],
    time: ['Sat 10 Oct · 2:00 pm', '10月10日 周六 · 下午2点'],
    price: 18,
    normal: 28,
    capacity: 4,
    count: 2,
    tag: ['First-timers welcome', '欢迎第一次参加'],
    desc: [
      'A relaxed board-game afternoon. Small tables, shared laughs, no experience needed.',
      '轻松的桌游下午。小组互动，不需要任何游戏经验。',
    ],
    host: 'Mia',
    buddy: 'Sam',
    colors: ['#ece7ce', '#baad78'],
    image: gamesImg,
    imageAlt: [
      'Two friends playing a tabletop board game with wooden pieces and warm mugs in a Newtown cafe',
      '两位伙伴在 Newtown 咖啡馆围坐木桌玩桌游，桌面上摆着木质棋子与热饮',
    ],
  },
  {
    id: 'clay',
    title: ['Make something, meet someone', '做一件作品，认识新朋友'],
    cat: 'create',
    area: ['Surry Hills · Sydney', 'Surry Hills · 悉尼'],
    time: ['Sun 11 Oct · 11:00 am', '10月11日 周日 · 上午11点'],
    price: 25,
    normal: 40,
    capacity: 4,
    count: 3,
    tag: ['Create together', '一起创作'],
    desc: [
      'A beginner clay workshop with a friendly host and a shared creative challenge.',
      '适合初学者的黏土手作，主持人带领大家共同完成创意任务。',
    ],
    host: 'Jordan',
    buddy: 'Taylor',
    colors: ['#eeddd3', '#b88367'],
    image: clayImg,
    imageAlt: [
      'Hands shaping a ceramic bowl on a sunlit Surry Hills pottery studio table beside stoneware mugs',
      '在 Surry Hills 阳光陶艺工作室的木桌上用双手塑形黏土器皿',
    ],
  },
  {
    id: 'walk',
    title: ['Fresh air, familiar faces', '呼吸新鲜空气，遇见熟悉面孔'],
    cat: 'outside',
    area: ['Glebe · Sydney', 'Glebe · 悉尼'],
    time: ['Sun 11 Oct · 9:00 am', '10月11日 周日 · 上午9点'],
    price: 0,
    normal: 0,
    capacity: 5,
    count: 3,
    tag: ['Always free', '全程免费'],
    desc: [
      'An easy waterfront walk. Come as you are; take the first step at your own pace.',
      '轻松的海边散步，不用消费，也不用急着融入。',
    ],
    host: 'Lee',
    buddy: 'Chris',
    colors: ['#dae7db', '#7f9e7d'],
    image: walkImg,
    imageAlt: [
      'Two friends walking side by side along a sunlit Sydney waterfront park path framed by eucalyptus trees',
      '两位伙伴在清晨阳光下的悉尼 Glebe 海滨步道并肩散步交谈',
    ],
  },
];

export function getActivity(id: ActivityId): Activity {
  return ACTIVITIES.find((a) => a.id === id) ?? ACTIVITIES[0];
}

export function getActivityTitle(a: Activity, lang: Lang): string {
  return a.title[lang === 'en' ? 0 : 1];
}

export function getActivityField(
  a: Activity,
  field: 'area' | 'time' | 'tag' | 'desc' | 'imageAlt',
  lang: Lang
): string {
  return a[field][lang === 'en' ? 0 : 1];
}

export function formatMoney(n: number, lang: Lang): string {
  return n === 0 ? (lang === 'en' ? 'Free' : '免费') : `A$${n}`;
}
