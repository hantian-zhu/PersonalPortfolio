export type Lang = 'en' | 'zh';

export type PageId = 'discover' | 'circle' | 'gifts' | 'story';

export type ActivityCategory = 'all' | 'play' | 'create' | 'outside';

export type JoinMode = 'public' | 'friends';

export type GiftType = 'place' | 'experience' | 'group';

export type ActivityId = 'games' | 'clay' | 'walk';

export interface Activity {
  id: ActivityId;
  title: [string, string];
  cat: Exclude<ActivityCategory, 'all'>;
  area: [string, string];
  time: [string, string];
  price: number;
  normal: number;
  capacity: number;
  count: number;
  tag: [string, string];
  desc: [string, string];
  host: string;
  buddy: string;
  colors: [string, string];
  image: string;
  imageAlt: [string, string];
}

export interface CircleGroup {
  id: ActivityId;
  mode: JoinMode;
  count: number;
  buddy: boolean;
  supporters: number;
  supported: boolean;
  paid: boolean;
  checked: boolean;
  optin: boolean;
  follow: boolean;
  messages: string[];
}

export interface GiftRecord {
  activity: string;
  id: ActivityId;
  recipient: string;
  message: string;
  cost: number;
  label: string;
  type: GiftType;
}

export interface AppState {
  lang: Lang;
  page: PageId;
  filter: ActivityCategory;
  groups: CircleGroup[];
  gifts: GiftRecord[];
}

export type ModalState =
  | { type: 'guide' }
  | { type: 'case' }
  | { type: 'details'; id: ActivityId }
  | { type: 'invite'; id: ActivityId }
  | { type: 'pay'; id: ActivityId }
  | { type: 'gift'; giftType: GiftType; id?: ActivityId }
  | { type: 'previewGift'; gift: GiftRecord }
  | { type: 'leave'; id: ActivityId }
  | { type: 'reset' }
  | null;
