import { ArrowUpRight } from 'lucide-react';
import {
  ACTIVITIES,
  HERO_IMAGE,
  formatMoney,
  getActivityField,
  getActivityTitle,
} from '../data/activities';
import { t } from '../data/translations';
import type { ActivityCategory, ActivityId, CircleGroup, Lang, PageId } from '../types';

interface DiscoverPageProps {
  lang: Lang;
  filter: ActivityCategory;
  groups: CircleGroup[];
  onFilterChange: (cat: ActivityCategory) => void;
  onOpenDetails: (id: ActivityId) => void;
  onOpenCase: () => void;
  onOpenGuide: () => void;
  onNavigate: (page: PageId) => void;
}

export function DiscoverPage({
  lang,
  filter,
  groups,
  onFilterChange,
  onOpenDetails,
  onOpenCase,
  onOpenGuide,
  onNavigate,
}: DiscoverPageProps) {
  const shown = ACTIVITIES.filter((a) => filter === 'all' || a.cat === filter);

  const filterTabs: Array<{ id: ActivityCategory; label: string }> = [
    { id: 'all', label: t(lang, 'All moments', '全部活动') },
    { id: 'play', label: t(lang, 'Play & unwind', '轻松娱乐') },
    { id: 'create', label: t(lang, 'Make & create', '创意手作') },
    { id: 'outside', label: t(lang, 'Get outside', '户外相聚') },
  ];

  const scrollToEvents = () => {
    const el = document.getElementById('events');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Composed Editorial Hero */}
      <section className="overflow-hidden rounded-[28px] bg-[var(--color-forest)] text-white">
        <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Left Copy */}
          <div className="flex flex-col justify-between p-7 sm:p-11 lg:col-span-6 lg:p-14">
            <div className="space-y-5">
              <p className="text-xs font-semibold tracking-[0.16em] text-[var(--color-citrus)] uppercase">
                {t(lang, 'Good company starts here', '从一次邀请开始')}
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] leading-[1.06] font-semibold tracking-tight text-balance">
                {lang === 'en' ? (
                  <>
                    Make room for{' '}
                    <span className="text-[var(--color-citrus)]">connection.</span>
                  </>
                ) : (
                  <>
                    给生活留一点
                    <br />
                    <span className="text-[var(--color-citrus)]">相聚的空间。</span>
                  </>
                )}
              </h1>
              <p className="max-w-md text-[15px] leading-relaxed text-[#D4E0D4]">
                {t(
                  lang,
                  'Small groups. Shared experiences. A reason to meet again. Find your people, at a pace and price that feels right.',
                  '小组参与，共同体验，再次见面。用自在的方式和合适的预算，找到愿意一起度过时间的人。'
                )}
              </p>
            </div>

            <div className="mt-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToEvents}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[var(--color-citrus)] px-5 py-3 text-sm font-semibold text-[var(--color-forest-deep)] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-[#ECF49A]"
                >
                  {t(lang, 'Find your next shared moment', '寻找下一次相聚')}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={onOpenGuide}
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-xl border border-white/25 px-4 py-3 text-sm font-medium text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-white/10"
                >
                  {t(lang, 'How to explore', '体验指引')}
                </button>
              </div>
              <p className="text-xs tracking-wide text-[#C4D4C6]">
                {t(
                  lang,
                  'Come as you are. You belong here.',
                  '不必特别准备，欢迎你加入。'
                )}
              </p>
            </div>
          </div>

          {/* Right Editorial Lifestyle Visual */}
          <div className="relative min-h-[260px] bg-[#2D4F3B] sm:min-h-[340px] lg:col-span-6 lg:min-h-[460px]">
            <img
              src={HERO_IMAGE}
              alt={t(
                lang,
                'Three friends smiling and playing a tabletop board game together over tea in a sunlit cafe',
                '三位伙伴在阳光柔和的社区咖啡馆围坐木桌一起玩桌游并欢笑'
              )}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#12261C]/85 via-[#12261C]/20 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="font-display text-base font-semibold text-white sm:text-lg">
                {t(lang, '“We saved you a seat.”', '“我们为你留了一个位置。”')}
              </p>
              <p className="mt-1 text-xs text-[#D6E3D7]">
                {t(
                  lang,
                  'An invitation can mean more than a discount.',
                  '邀请带来的，不只是优惠。'
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Value Proposition Strip */}
      <section aria-label={t(lang, 'How Social Unlock works', '参与流程')}>
        <div className="grid grid-cols-1 divide-y divide-[var(--color-line)] rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            {
              num: '01',
              title: t(lang, 'Find a small circle', '找到一个小组'),
              desc: t(
                lang,
                'Shared interests, familiar faces or someone new.',
                '共同兴趣，老朋友，或新伙伴。'
              ),
            },
            {
              num: '02',
              title: t(lang, 'Feel welcome from the start', '让第一次参与更自在'),
              desc: t(
                lang,
                'An optional buddy makes the first hello easier.',
                '可选陪伴伙伴，帮助你迈出第一步。'
              ),
            },
            {
              num: '03',
              title: t(lang, 'Keep the connection going', '让联系持续下去'),
              desc: t(
                lang,
                'Plan a free follow-up. Meet because you want to.',
                '一起安排免费的下一次见面。'
              ),
            },
          ].map((step) => (
            <div key={step.num} className="flex items-start gap-4 p-6 sm:p-7">
              <span className="font-display text-sm font-bold text-[var(--color-forest)] tabular-nums">
                {step.num}
              </span>
              <div>
                <h2 className="font-display text-base font-semibold text-[var(--color-ink)]">
                  {step.title}
                </h2>
                <p className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Curated Activity Discovery */}
      <section id="events" className="scroll-mt-28 space-y-7">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--color-line)] pb-6 md:flex-row md:items-end">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-muted)] uppercase">
              {t(lang, 'A little time together', '一起度过一点时间')}
            </p>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-3xl">
              {t(lang, 'Find something you can share', '发现可以共同参与的活动')}
            </h2>
            <p className="text-sm text-[var(--color-muted)]">
              {t(
                lang,
                'Sydney · Beginner-friendly · Small groups · Everyone is welcome',
                '悉尼 · 适合初次参与 · 小组活动 · 面向所有人'
              )}
            </p>
          </div>

          {/* Interactive Filter Tabs */}
          <div
            role="group"
            aria-label={t(lang, 'Filter activities', '筛选活动类别')}
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] p-1.5"
          >
            {filterTabs.map((tab) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onFilterChange(tab.id)}
                  aria-pressed={selected}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                    selected
                      ? 'bg-[var(--color-forest)] text-white font-semibold'
                      : 'text-[var(--color-muted)] hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Activity Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((a) => {
            const existingGroup = groups.find((g) => g.id === a.id);
            const title = getActivityTitle(a, lang);
            const tag = getActivityField(a, 'tag', lang);
            const area = getActivityField(a, 'area', lang);
            const time = getActivityField(a, 'time', lang);
            const desc = getActivityField(a, 'desc', lang);
            const alt = getActivityField(a, 'imageAlt', lang);

            return (
              <article
                key={a.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div
                  className="relative aspect-[4/3] w-full overflow-hidden"
                  style={{ backgroundColor: a.colors[0] }}
                >
                  <img
                    src={a.image}
                    alt={alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    {/* Zero-pill unboxed metadata line */}
                    <p className="text-xs font-medium text-[var(--color-muted)]">
                      <span className="font-semibold text-[var(--color-forest)]">
                        {tag}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span>{area}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{time}</span>
                    </p>

                    <h3 className="mt-2.5 font-display text-xl leading-snug font-semibold text-[var(--color-ink)]">
                      {title}
                    </h3>

                    <p className="mt-2 min-h-[44px] text-sm leading-relaxed text-[var(--color-muted)]">
                      {desc}
                    </p>

                    <div className="mt-4 flex items-center gap-2.5 text-xs text-[var(--color-muted)]">
                      <div className="flex -space-x-1.5" aria-hidden="true">
                        {['M', 'S', 'J'].map((initial) => (
                          <span
                            key={initial}
                            className="grid h-6 w-6 place-items-center rounded-full border-2 border-white bg-[#E3EBDD] text-[10px] font-semibold text-[var(--color-forest)]"
                          >
                            {initial}
                          </span>
                        ))}
                      </div>
                      <span>
                        {t(lang, 'Hosted by', '主持人')} {a.host} ·{' '}
                        {t(lang, 'Buddy available', '可选陪伴伙伴')}
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-[var(--color-line)] pt-4">
                    <div className="flex items-baseline justify-between gap-3">
                      <div>
                        <div className="flex items-baseline gap-2 tabular-nums">
                          <strong className="font-display text-2xl font-bold text-[var(--color-forest)]">
                            {formatMoney(a.price, lang)}
                          </strong>
                          {a.normal > 0 && (
                            <del className="text-xs text-[var(--color-muted)]">
                              A${a.normal}
                            </del>
                          )}
                        </div>
                        <p className="mt-0.5 text-[11px] text-[var(--color-muted)]">
                          {a.price > 0
                            ? t(
                                lang,
                                'per person with a full group · no extra fee',
                                '成团后每人价格 · 无额外费用'
                              )
                            : t(lang, 'No purchase needed', '无需消费')}
                        </p>
                      </div>

                      <span className="text-xs font-semibold text-[var(--color-forest)] tabular-nums whitespace-nowrap shrink-0">
                        {existingGroup
                          ? t(lang, 'Your circle', '你的小组')
                          : `${a.count}/${a.capacity} ${t(
                              lang,
                              'places filled',
                              '人已加入'
                            )}`}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        existingGroup ? onNavigate('circle') : onOpenDetails(a.id)
                      }
                      className={`mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                        existingGroup
                          ? 'bg-[var(--color-surface-muted)] text-[var(--color-forest)] hover:bg-[#E1E8D7]'
                          : 'bg-[var(--color-forest)] text-white hover:bg-[var(--color-forest-deep)]'
                      }`}
                    >
                      {existingGroup
                        ? t(lang, 'Go to your circle', '进入我的小组')
                        : t(lang, 'See the circle', '了解活动与小组')}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Gift Connection Callout */}
      <section className="flex flex-col justify-between gap-6 rounded-3xl border border-[var(--color-line)] bg-[#EDF1E6] p-7 sm:p-10 md:flex-row md:items-center">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-forest)] uppercase">
            {t(lang, 'Gift time, not just things', '送出一段共同的时间')}
          </p>
          <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
            {t(lang, '“This one’s on me. Come with us.”', '“这次我请你，一起来吧。”')}
          </h3>
          <p className="text-sm leading-relaxed text-[var(--color-muted)]">
            {t(
              lang,
              'Gift a friend a place, treat the whole group, or support them for free. No one needs to explain their finances to feel included.',
              '赠送好友一个活动名额，请整个小组，或免费助力。每个人都能自然加入，不必解释自己的经济情况。'
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('gifts')}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--color-forest)] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-[var(--color-forest-deep)]"
        >
          {t(lang, 'Give connection', '赠送陪伴')}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>

      {/* Portfolio Case & Academic Context Section */}
      <section className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-7 sm:p-9 md:flex-row md:items-center">
        <div className="max-w-2xl space-y-1.5">
          <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-muted)] uppercase">
            {t(lang, 'PORTFOLIO CASE · UNIVERSITY OF SYDNEY', '作品案例 · 悉尼大学')}
          </p>
          <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
            {t(
              lang,
              'Social Unlock — Prezzee collaboration concept',
              'Social Unlock — Prezzee 校企合作概念方案'
            )}
          </h3>
          <p className="text-sm text-[var(--color-muted)]">
            {t(
              lang,
              'Explore the product, or read the research-to-design rationale.',
              '体验产品，或了解研究如何转化为设计。'
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenCase}
          className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2 text-sm font-semibold text-[var(--color-forest)] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 hover:bg-[var(--color-surface-muted)]"
        >
          {t(lang, 'Project context', '项目背景')}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
