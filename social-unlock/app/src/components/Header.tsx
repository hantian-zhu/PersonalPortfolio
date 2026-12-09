import { ArrowUpRight, Globe } from 'lucide-react';
import { t } from '../data/translations';
import type { Lang, PageId } from '../types';

interface HeaderProps {
  lang: Lang;
  page: PageId;
  onNavigate: (page: PageId) => void;
  onToggleLang: () => void;
  onOpenGuide: () => void;
  onOpenCase: () => void;
  onOpenReset: () => void;
}

export function Header({
  lang,
  page,
  onNavigate,
  onToggleLang,
  onOpenGuide,
  onOpenCase,
  onOpenReset,
}: HeaderProps) {
  const navItems: Array<{ id: PageId; label: string }> = [
    { id: 'discover', label: t(lang, 'Discover', '发现活动') },
    { id: 'circle', label: t(lang, 'My circles', '我的小组') },
    { id: 'gifts', label: t(lang, 'Give connection', '赠送陪伴') },
    { id: 'story', label: t(lang, 'Our story', '方案故事') },
  ];

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[var(--color-line)] bg-[var(--color-surface)]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-3 sm:px-8 lg:px-10">
          {/* Zone 1: Clean single-element Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('discover')}
            className="group flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="grid h-8 w-8 place-items-center rounded-lg bg-[var(--color-forest)] text-[var(--color-citrus)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            >
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </span>
            <span className="font-display text-xl font-bold tracking-tight text-[var(--color-forest)]">
              social unlock
            </span>
          </button>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label={t(lang, 'Main navigation', '主导航')}
            className="hidden md:flex items-center gap-7"
          >
            {navItems.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                    active
                      ? 'text-[var(--color-forest)] font-semibold'
                      : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[var(--color-forest)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Language Switch & Demo Profile */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={t(lang, 'Switch to Chinese', '切换至英文')}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[var(--color-line)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--color-ink)] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[var(--color-surface-muted)]"
            >
              <Globe className="h-3.5 w-3.5 text-[var(--color-muted)]" aria-hidden="true" />
              {t(lang, '中文', 'English')}
            </button>
            <span
              title={t(lang, 'Alex — demo profile', 'Alex — 演示个人资料')}
              className="grid h-9 w-9 place-items-center rounded-full bg-[#F2E2DA] text-xs font-bold text-[var(--color-forest)] shrink-0"
              aria-label={t(lang, 'Alex — demo profile', 'Alex — 演示个人资料')}
            >
              A
            </span>
          </div>
        </div>

        {/* Mobile Nav Row (kept compact) */}
        <nav
          aria-label={t(lang, 'Mobile navigation', '移动端主导航')}
          className="flex md:hidden items-center justify-between gap-1 overflow-x-auto border-t border-[var(--color-line)] px-3 py-1.5"
        >
          {navItems.map((item) => {
            const active = page === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[38px] rounded-lg px-2.5 py-1.5 text-xs whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[var(--color-surface-muted)] font-semibold text-[var(--color-forest)]'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-ink)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Non-sticky Demo Disclosure & Utility Strip */}
      <div className="border-b border-[var(--color-line)]/80 bg-[var(--color-canvas)]">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-4 py-2.5 text-xs text-[var(--color-muted)] sm:px-8 lg:px-10">
          <p className="m-0 leading-relaxed">
            {t(
              lang,
              'INTERACTIVE CONCEPT · Sample activities & prices · No real bookings or payments',
              '交互概念演示 · 活动及价格为示例 · 不产生真实报名或支付'
            )}
          </p>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={onOpenCase}
              className="inline-flex min-h-[32px] items-center gap-1 font-medium text-[var(--color-ink)] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t(lang, 'Project context', '项目背景')}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenGuide}
              className="inline-flex min-h-[32px] items-center gap-1 font-semibold text-[var(--color-forest)] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t(lang, 'How to explore', '体验指引')}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onOpenReset}
              className="inline-flex min-h-[32px] items-center text-[var(--color-muted)] underline underline-offset-4 hover:text-[var(--color-ink)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t(lang, 'Reset demo', '重置演示')}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
