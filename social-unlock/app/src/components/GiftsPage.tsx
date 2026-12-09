import { ArrowUpRight, Heart, Sparkles } from 'lucide-react';
import { formatMoney } from '../data/activities';
import { t } from '../data/translations';
import type { GiftRecord, GiftType, Lang, PageId } from '../types';

interface GiftsPageProps {
  lang: Lang;
  gifts: GiftRecord[];
  onOpenGift: (type: GiftType) => void;
  onNavigate: (page: PageId) => void;
}

export function GiftsPage({ lang, gifts, onOpenGift, onNavigate }: GiftsPageProps) {
  const options: Array<{
    type: GiftType;
    icon: typeof ArrowUpRight;
    title: string;
    desc: string;
  }> = [
    {
      type: 'place',
      icon: ArrowUpRight,
      title: t(lang, 'This One’s on Me', '这次我请你'),
      desc: t(
        lang,
        'Gift a friend one activity place. They can accept privately and join without explaining their budget.',
        '为好友赠送一个活动名额，对方可以自然接受，不必解释预算。'
      ),
    },
    {
      type: 'experience',
      icon: Heart,
      title: t(lang, 'Gift an experience', '赠送完整体验'),
      desc: t(
        lang,
        'Send a shared activity invitation to someone who would love a little company.',
        '把一次活动体验送给希望有人陪伴的朋友。'
      ),
    },
    {
      type: 'group',
      icon: Sparkles,
      title: t(lang, 'Treat the Group', '请整个小组'),
      desc: t(
        lang,
        'Give the circle a shared snack, drink or extra game — a small gesture for everyone.',
        '为整个小组赠送小食、饮料或额外一局游戏。'
      ),
    },
  ];

  return (
    <div className="space-y-10">
      <div className="space-y-2 border-b border-[var(--color-line)] pb-6 pt-2">
        <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-muted)] uppercase">
          {t(lang, 'Let a gift say “Come with us”', '让礼物成为一次邀请')}
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
          {t(lang, 'Give a little time together', '赠送一段相聚的时间')}
        </h1>
        <p className="text-sm text-[var(--color-muted)]">
          {t(
            lang,
            'Support a person, a whole circle, or simply cheer them on.',
            '支持一个人、一个小组，或送上一份免费的鼓励。'
          )}
        </p>
      </div>

      {/* Three Gift Option Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {options.map((opt) => {
          const Icon = opt.icon;
          return (
            <button
              key={opt.type}
              type="button"
              onClick={() => onOpenGift(opt.type)}
              className="group flex flex-col items-start rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 text-left cursor-pointer transition-colors duration-150 hover:border-[#7E9970] hover:bg-[#F7FAEE]"
            >
              <span
                aria-hidden="true"
                className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--color-surface-muted)] text-[var(--color-forest)] transition-colors group-hover:bg-[var(--color-forest)] group-hover:text-[var(--color-citrus)]"
              >
                <Icon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-display text-lg font-semibold text-[var(--color-ink)]">
                {opt.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
                {opt.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* Free Support Banner */}
      <section className="flex flex-col justify-between gap-6 rounded-3xl border border-[var(--color-line)] bg-[#EDF1E6] p-7 sm:p-9 md:flex-row md:items-center">
        <div className="max-w-2xl space-y-1.5">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)] sm:text-2xl">
            {t(lang, 'Support doesn’t have to cost anything.', '支持，也可以不花钱。')}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-muted)]">
            {t(
              lang,
              'Open a circle and send free support to help unlock an optional partner reward. Their next meeting never depends on it.',
              '进入已加入的小组，免费助力解锁附加商家奖励。再次相聚不以获得奖励为前提。'
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('circle')}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--color-forest)] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[var(--color-forest-deep)]"
        >
          {t(lang, 'Visit my circles', '进入我的小组')}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>

      {/* Gift History */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between gap-4 border-b border-[var(--color-line)] pb-4">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
            {t(lang, 'Your gestures', '我的赠礼记录')}
          </h2>
          <span className="text-xs font-medium text-[var(--color-muted)]">
            {t(lang, 'Demo only', '仅用于演示')}
          </span>
        </div>

        {gifts.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#B4C3AE] bg-[var(--color-surface)] px-6 py-14 text-center">
            <h3 className="font-display text-xl font-semibold text-[var(--color-ink)]">
              {t(lang, 'One small gift, a reason to join.', '一份小礼物，一个加入的理由。')}
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-muted)]">
              {t(
                lang,
                'Choose a gifting option above to try it.',
                '选择上方的赠礼方式，体验完整流程。'
              )}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {[...gifts].reverse().map((g, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
                    {g.recipient}
                  </h3>
                  <p className="text-xs font-medium text-[var(--color-muted)]">
                    {g.label} · {g.activity}
                  </p>
                  <p className="text-sm text-[var(--color-muted)]">{g.message}</p>
                </div>
                <span className="text-xs font-semibold text-[var(--color-forest)] tabular-nums whitespace-nowrap shrink-0">
                  {formatMoney(g.cost, lang)} · {t(lang, 'Simulated', '已模拟')}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
