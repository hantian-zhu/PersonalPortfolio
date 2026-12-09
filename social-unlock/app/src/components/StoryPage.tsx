import { ArrowUpRight } from 'lucide-react';
import { STORY_CHAPTERS, t } from '../data/translations';
import type { Lang, PageId } from '../types';

interface StoryPageProps {
  lang: Lang;
  onNavigate: (page: PageId) => void;
}

export function StoryPage({ lang, onNavigate }: StoryPageProps) {
  return (
    <div className="space-y-10">
      <div className="space-y-2 border-b border-[var(--color-line)] pb-6 pt-2">
        <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-muted)] uppercase">
          {t(lang, 'The Social Unlock journey', 'SOCIAL UNLOCK 的故事')}
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
          {t(lang, 'A first meeting is only the beginning.', '第一次见面，只是开始。')}
        </h1>
        <p className="text-sm text-[var(--color-muted)]">
          {t(
            lang,
            'Illustrative Alex persona · A proposed journey, not measured outcomes',
            '示例人物 Alex · 方案中的预期过程，不代表已验证结果'
          )}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {STORY_CHAPTERS.map((chapter, i) => (
          <article
            key={i}
            className="flex flex-col justify-between rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-7"
          >
            <div>
              <span className="font-display text-sm font-bold text-[var(--color-forest)] tabular-nums">
                0{i + 1}
              </span>
              <h2 className="mt-3 font-display text-lg font-semibold text-[var(--color-ink)]">
                {t(lang, chapter.enTitle, chapter.zhTitle)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-muted)]">
                {t(lang, chapter.enBody, chapter.zhBody)}
              </p>
            </div>
            <blockquote className="mt-5 border-t border-[var(--color-line)] pt-4 text-sm font-medium text-[var(--color-forest)]">
              {t(lang, chapter.enQuote, chapter.zhQuote)}
            </blockquote>
          </article>
        ))}
      </div>

      <section className="flex flex-col justify-between gap-6 rounded-3xl border border-[var(--color-line)] bg-[#EDF1E6] p-7 sm:p-10 md:flex-row md:items-center">
        <div className="max-w-2xl space-y-1.5">
          <h2 className="font-display text-xl font-semibold text-[var(--color-ink)] sm:text-2xl">
            {t(
              lang,
              'Connection is the outcome we want to test.',
              '持续联系，是我们希望验证的结果。'
            )}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--color-muted)]">
            {t(
              lang,
              'Evaluate repeated contact, relationship quality, belonging and loneliness — not just bookings. The concept supports social wellbeing; it does not claim to treat depression.',
              '评估重复联系、关系质量、归属感和孤独感，而不仅是报名数量。方案旨在支持社交与心理健康，不声称可以治疗抑郁。'
            )}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('discover')}
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[var(--color-forest)] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[var(--color-forest-deep)]"
        >
          {t(lang, 'Try Alex’s first step', '体验 Alex 的第一步')}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </section>
    </div>
  );
}
