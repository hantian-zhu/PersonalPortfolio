import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { formatMoney, getActivity, getActivityField, getActivityTitle } from '../data/activities';
import { t } from '../data/translations';
import type { ActivityId, CircleGroup, GiftType, Lang, PageId } from '../types';

interface CirclesPageProps {
  lang: Lang;
  groups: CircleGroup[];
  onNavigate: (page: PageId) => void;
  onOpenInvite: (id: ActivityId) => void;
  onDemoMember: (id: ActivityId) => void;
  onOpenPay: (id: ActivityId) => void;
  onCheckIn: (id: ActivityId) => void;
  onToggleBuddy: (id: ActivityId) => void;
  onToggleOptIn: (id: ActivityId, checked: boolean) => void;
  onToggleFollow: (id: ActivityId) => void;
  onSupportCircle: (id: ActivityId) => void;
  onDemoSupport: (id: ActivityId) => void;
  onOpenGift: (type: GiftType, id: ActivityId) => void;
  onSendMessage: (id: ActivityId, message: string) => void;
  onOpenLeave: (id: ActivityId) => void;
}

export function CirclesPage(props: CirclesPageProps) {
  const { lang, groups, onNavigate } = props;

  return (
    <div className="space-y-8">
      <div className="space-y-2 border-b border-[var(--color-line)] pb-6 pt-2">
        <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-muted)] uppercase">
          {t(lang, 'From a first hello to a next time', '从第一次见面，到下一次相聚')}
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
          {t(lang, 'Your circles, your pace', '我的小组，我的节奏')}
        </h1>
        <p className="text-sm text-[var(--color-muted)]">
          {t(
            lang,
            'A place to feel welcome, take part and keep in touch.',
            '有人欢迎你，也有人愿意保持联系。'
          )}
        </p>
      </div>

      {groups.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#B4C3AE] bg-[var(--color-surface)] px-6 py-16 text-center">
          <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
            {t(
              lang,
              'Your next connection starts with one hello.',
              '下一段联系，从一句你好开始。'
            )}
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--color-muted)]">
            {t(
              lang,
              'Choose an activity, reserve a place and decide whether you would like a buddy.',
              '选择活动、保留名额，并决定是否需要陪伴伙伴。'
            )}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('discover')}
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--color-forest)] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap cursor-pointer transition-colors hover:bg-[var(--color-forest-deep)]"
          >
            {t(lang, 'Find a circle', '寻找小组')}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {groups.map((g) => (
            <CircleWorkspaceCard key={g.id} group={g} {...props} />
          ))}
        </div>
      )}
    </div>
  );
}

function CircleWorkspaceCard({
  lang,
  group: g,
  onOpenInvite,
  onDemoMember,
  onOpenPay,
  onCheckIn,
  onToggleBuddy,
  onToggleOptIn,
  onToggleFollow,
  onSupportCircle,
  onDemoSupport,
  onOpenGift,
  onSendMessage,
  onOpenLeave,
}: CirclesPageProps & { group: CircleGroup }) {
  const [draft, setDraft] = useState('');
  const a = getActivity(g.id);
  const full = g.count >= a.capacity;
  const status = g.checked
    ? t(lang, 'You took part', '已参加')
    : g.paid
    ? t(lang, 'Ready to meet', '准备见面')
    : full
    ? t(lang, 'Group price unlocked', '团购价已解锁')
    : t(lang, 'Building your circle', '正在组队');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed || !g.optin) return;
    onSendMessage(g.id, trimmed.slice(0, 300));
    setDraft('');
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Main Circle Panel */}
      <section className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 sm:p-8 lg:col-span-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold tracking-wide text-[var(--color-forest)] uppercase">
              {status}
            </p>
            <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
              {getActivityTitle(a, lang)}
            </h2>
            <p className="text-sm text-[var(--color-muted)]">
              {getActivityField(a, 'area', lang)} · {getActivityField(a, 'time', lang)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenLeave(g.id)}
            aria-label={t(lang, 'Leave circle', '退出小组')}
            className="min-h-[38px] rounded-lg px-3 py-1.5 text-sm font-medium text-[var(--color-muted)] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[var(--color-surface-muted)] hover:text-[var(--color-ink)]"
          >
            {t(lang, 'Leave', '退出')}
          </button>
        </div>

        {/* Capacity Progress */}
        <div className="mt-5">
          <div
            role="progressbar"
            aria-label={t(lang, 'Circle places filled', '小组已加入人数')}
            aria-valuenow={g.count}
            aria-valuemin={0}
            aria-valuemax={a.capacity}
            className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface-muted)]"
          >
            <div
              className="h-full rounded-full bg-[#5F7E58] transition-all duration-200"
              style={{ width: `${Math.min(100, (g.count / a.capacity) * 100)}%` }}
            />
          </div>
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-[var(--color-muted)] tabular-nums">
              {g.count}/{a.capacity} {t(lang, 'places filled', '人已加入')} ·{' '}
              {t(lang, 'Small groups, more room to talk', '小组参与，更多交流空间')}
            </span>
            <strong className="text-sm font-semibold text-[var(--color-ink)] tabular-nums">
              {formatMoney(a.price, lang)}{' '}
              <span className="text-xs font-normal text-[var(--color-muted)]">
                {t(lang, '/ person', '/ 人')}
              </span>
            </strong>
          </div>
        </div>

        {/* Primary Action Row */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onOpenInvite(g.id)}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-forest)] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[var(--color-surface-muted)]"
          >
            {t(lang, 'Invite a friend', '邀请好友')}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          {!full && (
            <button
              type="button"
              onClick={() => onDemoMember(g.id)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--color-surface-muted)] px-4 py-2 text-xs font-semibold text-[var(--color-forest)] whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[#E1E8D7]"
            >
              {t(lang, 'Demo: a friend joins', '演示：好友加入')}
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}

          {!g.paid && full && (
            <button
              type="button"
              onClick={() => onOpenPay(g.id)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--color-forest)] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[var(--color-forest-deep)]"
            >
              {t(lang, 'Confirm my place', '确认我的名额')}
            </button>
          )}

          {g.paid && !g.checked && (
            <button
              type="button"
              onClick={() => onCheckIn(g.id)}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[var(--color-forest)] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:bg-[var(--color-forest-deep)]"
            >
              {t(lang, 'Demo check-in', '演示签到')}
            </button>
          )}
        </div>

        <hr className="my-6 border-t border-[var(--color-line)]" />

        {/* Buddy / Host Greeting */}
        <div className="space-y-3">
          <div className="flex items-start gap-3.5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#F2E2DA] text-sm font-bold text-[var(--color-forest)] shrink-0">
              {g.buddy ? a.buddy.charAt(0) : a.host.charAt(0)}
            </span>
            <div className="space-y-0.5">
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                {g.buddy
                  ? `${t(lang, 'Your buddy', '你的陪伴伙伴')} · ${a.buddy}`
                  : `${t(lang, 'Your host', '你的主持人')} · ${a.host}`}
              </p>
              <p className="text-sm text-[var(--color-muted)]">
                {g.buddy
                  ? t(
                      lang,
                      '“I’ll meet you at the entrance. We can walk in together.”',
                      '“我会在入口等你，我们一起进去。”'
                    )
                  : t(
                      lang,
                      '“You’re welcome to join. I’ll introduce everyone.”',
                      '“欢迎加入，我会为大家做介绍。”'
                    )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleBuddy(g.id)}
            className="text-xs font-semibold text-[var(--color-forest)] underline underline-offset-4 cursor-pointer hover:text-[var(--color-forest-deep)]"
          >
            {g.buddy
              ? t(lang, 'Turn off buddy support', '取消陪伴伙伴')
              : t(lang, 'Ask for a buddy', '选择陪伴伙伴')}
          </button>
        </div>

        {/* Shared Challenge Surface */}
        <div className="mt-5 rounded-xl bg-[#F2F5EC] p-4 text-sm text-[var(--color-forest)]">
          <p className="font-semibold">
            {t(lang, 'A reason to talk', '让交流自然发生')}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
            {t(
              lang,
              'Try a shared challenge: introduce yourself, pair up and help someone with one small task. Joining in is optional.',
              '一起完成小挑战：介绍自己、两人组队，或帮助伙伴做一件小事。自愿参与，不必勉强。'
            )}
          </p>
        </div>

        {g.checked && (
          <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-forest)]">
            <Check className="h-4 w-4" aria-hidden="true" />
            {t(
              lang,
              'Check-in complete. You can now choose to keep in touch.',
              '签到完成，现在可以选择保持联系。'
            )}
          </p>
        )}

        <hr className="my-6 border-t border-[var(--color-line)]" />

        {/* Free Follow-up Meetup */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
              {t(lang, 'Keep the connection going', '让联系持续下去')}
            </h3>
            <span className="text-xs font-semibold text-[var(--color-forest)]">
              {t(lang, 'Free follow-up', '免费后续活动')}
            </span>
          </div>
          <p className="text-sm text-[var(--color-muted)]">
            {t(
              lang,
              'Glebe park meetup · Sat 17 Oct, 10 am. No booking fee, no purchase needed.',
              'Glebe 公园相聚 · 10月17日周六上午10点。没有报名费，也不需要消费。'
            )}
          </p>

          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[var(--color-ink)]">
            <input
              type="checkbox"
              checked={g.optin}
              onChange={(e) => onToggleOptIn(g.id, e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[var(--color-forest)] shrink-0 cursor-pointer"
            />
            <span className="text-xs leading-relaxed text-[var(--color-muted)]">
              {t(
                lang,
                'I choose to stay in touch with this circle. I can opt out at any time.',
                '我愿意与这个小组保持联系，随时可以退出。'
              )}
            </span>
          </label>

          <div className="pt-1">
            <button
              type="button"
              disabled={!g.optin || !g.checked}
              onClick={() => onToggleFollow(g.id)}
              className={`inline-flex min-h-[40px] items-center rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                !g.optin || !g.checked
                  ? 'cursor-not-allowed bg-[var(--color-surface-muted)] text-[var(--color-muted)] opacity-60'
                  : g.follow
                  ? 'cursor-pointer bg-[var(--color-surface-muted)] text-[var(--color-forest)] hover:bg-[#E1E8D7]'
                  : 'cursor-pointer bg-[var(--color-forest)] text-white hover:bg-[var(--color-forest-deep)]'
              }`}
            >
              {g.follow
                ? t(lang, 'Cancel follow-up RSVP', '取消后续活动报名')
                : t(lang, 'I’d like to meet again', '我想再次见面')}
            </button>
          </div>

          {!g.checked && (
            <p className="text-xs text-[var(--color-muted)]">
              {t(
                lang,
                'Complete demo check-in to RSVP for the follow-up.',
                '完成演示签到后，可报名后续活动。'
              )}
            </p>
          )}

          {g.follow && (
            <p className="inline-flex items-start gap-1.5 text-xs font-medium text-[var(--color-forest)]">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {t(
                lang,
                'You’re on the list. The invitation stays available even without rewards or another purchase.',
                '已加入名单。无需奖励或再次消费，也能继续相聚。'
              )}
            </p>
          )}
        </div>
      </section>

      {/* Sidebar: Support & Circle Conversation */}
      <aside className="space-y-6 lg:col-span-5">
        {/* Support Panel */}
        <section className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6">
          <p className="text-xs font-semibold tracking-[0.14em] text-[var(--color-muted)] uppercase">
            {t(lang, 'A small gesture', '一份小小的心意')}
          </p>
          <h3 className="mt-1.5 font-display text-xl font-semibold text-[var(--color-ink)]">
            {t(lang, 'Support this circle', '支持这个小组')}
          </h3>
          <p className="mt-1 text-sm text-[var(--color-muted)]">
            {t(
              lang,
              'A gift can say: you’re wanted here.',
              '一份礼物，也是一句：我们希望你来。'
            )}
          </p>

          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onOpenGift('place', g.id)}
              className="inline-flex min-h-[40px] items-center rounded-xl bg-[var(--color-forest)] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap cursor-pointer transition-colors hover:bg-[var(--color-forest-deep)]"
            >
              {t(lang, 'This One’s on Me', '这次我请你')}
            </button>
            <button
              type="button"
              onClick={() => onOpenGift('group', g.id)}
              className="inline-flex min-h-[40px] items-center rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2 text-xs font-semibold text-[var(--color-forest)] whitespace-nowrap cursor-pointer transition-colors hover:bg-[var(--color-surface-muted)]"
            >
              {t(lang, 'Treat the Group', '请整个小组')}
            </button>
          </div>

          <hr className="my-5 border-t border-[var(--color-line)]" />

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <strong className="font-semibold text-[var(--color-ink)]">
                {t(lang, 'Free support', '免费助力')}
              </strong>
              <span className="text-xs text-[var(--color-muted)] tabular-nums">
                {g.supporters} {t(lang, 'supporters', '位支持者')}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-[var(--color-muted)] tabular-nums">
              <span>{t(lang, 'Optional partner surprise', '可选商家惊喜')}</span>
              <span>{Math.min(g.supporters, 3)}/3</span>
            </div>

            <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-surface-muted)]">
              <div
                className="h-full rounded-full bg-[#5F7E58] transition-all duration-200"
                style={{ width: `${Math.min(100, (g.supporters / 3) * 100)}%` }}
              />
            </div>

            <p className="text-xs text-[var(--color-muted)]">
              {g.supporters >= 3
                ? t(
                    lang,
                    'Unlocked: a shared snack platter (sample reward).',
                    '已解锁：小组共享小食（示例奖励）。'
                  )
                : t(
                    lang,
                    'Three supporters unlock a shared snack platter.',
                    '3位支持者可解锁小组共享小食。'
                  )}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={g.supported}
              onClick={() => onSupportCircle(g.id)}
              className={`inline-flex min-h-[40px] items-center rounded-xl px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                g.supported
                  ? 'cursor-not-allowed bg-[var(--color-surface-muted)] text-[var(--color-muted)] opacity-60'
                  : 'cursor-pointer bg-[var(--color-surface-muted)] text-[var(--color-forest)] hover:bg-[#E1E8D7]'
              }`}
            >
              {g.supported
                ? t(lang, 'You supported this circle', '你已为小组助力')
                : t(lang, 'Support for free', '免费助力')}
            </button>
            <button
              type="button"
              onClick={() => onDemoSupport(g.id)}
              className="min-h-[40px] px-2 text-xs font-medium text-[var(--color-muted)] underline-offset-4 hover:text-[var(--color-ink)] hover:underline whitespace-nowrap cursor-pointer"
            >
              {t(lang, 'Demo +1 supporter', '演示 +1 支持者')}
            </button>
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-[var(--color-muted)]">
            {t(
              lang,
              'Rewards are optional. They never determine whether people can meet.',
              '奖励为附加福利，不决定小组能否见面。'
            )}
          </p>
        </section>

        {/* Conversation Panel */}
        <section className="rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6">
          <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
            {t(lang, 'Circle conversation', '小组交流')}
          </h3>

          {!g.optin ? (
            <p className="mt-2 text-sm text-[var(--color-muted)]">
              {t(
                lang,
                'Choose to stay in touch to enter the circle conversation.',
                '选择保持联系后，可进入小组交流。'
              )}
            </p>
          ) : (
            <div className="mt-3 space-y-3">
              <div className="max-h-60 space-y-2.5 overflow-y-auto pr-1">
                <div className="rounded-xl bg-[#F2F5EC] p-3.5 text-sm text-[var(--color-ink)]">
                  <p className="mb-1 text-[11px] font-semibold text-[var(--color-muted)]">
                    {a.host} · {t(lang, 'Host', '主持人')}
                  </p>
                  <p className="leading-relaxed">
                    {t(
                      lang,
                      'Welcome, Alex! What are you looking forward to? A short hello is enough.',
                      '欢迎 Alex！你期待这次活动的什么？简单打个招呼就好。'
                    )}
                  </p>
                </div>

                {g.messages.map((m, idx) => (
                  <div
                    key={idx}
                    className="ml-6 rounded-xl bg-[#E4ECCE] p-3.5 text-sm text-[var(--color-ink)] break-words"
                  >
                    <p className="mb-1 text-[11px] font-semibold text-[var(--color-forest)]">
                      Alex
                    </p>
                    <p className="leading-relaxed">{m}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 pt-1">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  required
                  maxLength={300}
                  aria-label={t(lang, 'Message to your circle', '给小组的消息')}
                  placeholder={t(lang, 'Say a little hello…', '和大家打个招呼……')}
                  className="min-w-[140px] flex-1 rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
                />
                <button
                  type="submit"
                  className="min-h-[42px] rounded-xl bg-[var(--color-forest)] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap cursor-pointer transition-colors hover:bg-[var(--color-forest-deep)]"
                >
                  {t(lang, 'Send', '发送')}
                </button>
              </form>

              <p className="text-[11px] text-[var(--color-muted)]">
                {t(
                  lang,
                  'Demo messages stay on this device.',
                  '演示消息仅保存在当前设备。'
                )}
              </p>
            </div>
          )}
        </section>
      </aside>
    </div>
  );
}
