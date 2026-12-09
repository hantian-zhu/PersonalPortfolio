import { t } from '../data/translations';
import type { Lang } from '../types';

interface FooterProps {
  lang: Lang;
}

export function Footer({ lang }: FooterProps) {
  return (
    <footer className="mt-16 border-t border-[var(--color-line)] bg-[var(--color-canvas)]">
      <div className="mx-auto flex max-w-[1240px] flex-col justify-between gap-3 px-4 py-7 text-xs text-[var(--color-muted)] sm:flex-row sm:items-center sm:px-8 lg:px-10">
        <span>
          {t(
            lang,
            'Social Unlock · Group 4 · INFS6600',
            'Social Unlock · 第4组 · INFS6600'
          )}
        </span>
        <span>
          {t(
            lang,
            'Portfolio edition: Hantian Zhu · University team concept, not an official service.',
            '个人作品展示：朱汉天 · 高校团队概念项目，非官方服务。'
          )}
        </span>
      </div>
    </footer>
  );
}
