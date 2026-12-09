import { ArrowUpRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import {
  ACTIVITIES,
  formatMoney,
  getActivity,
  getActivityField,
  getActivityTitle,
} from '../data/activities';
import { GROUP_TREAT_OPTIONS, GUIDE_STEPS, t } from '../data/translations';
import type { ActivityId, GiftRecord, GiftType, JoinMode, Lang, ModalState } from '../types';

interface ModalDialogProps {
  lang: Lang;
  modal: ModalState;
  onClose: () => void;
  onStartExploring: () => void;
  onJoinCircle: (id: ActivityId, mode: JoinMode, buddy: boolean) => void;
  onCopySuccess: (msg: string) => void;
  onConfirmPay: (id: ActivityId) => void;
  onSwitchToGift: (type: GiftType, id?: ActivityId) => void;
  onPreviewGift: (gift: GiftRecord) => void;
  onSendGift: (gift: GiftRecord) => void;
  onConfirmLeave: (id: ActivityId) => void;
  onConfirmReset: () => void;
}

export function ModalDialog({
  lang,
  modal,
  onClose,
  onStartExploring,
  onJoinCircle,
  onCopySuccess,
  onConfirmPay,
  onSwitchToGift,
  onPreviewGift,
  onSendGift,
  onConfirmLeave,
  onConfirmReset,
}: ModalDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modal) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [modal]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    ) {
      onClose();
    }
  };

  let eyebrow = '';
  let title = '';

  if (modal?.type === 'guide') {
    eyebrow = t(lang, 'INTERACTIVE DEMONSTRATION', '交互演示');
    title = t(lang, 'Explore Social Unlock', '体验 Social Unlock');
  } else if (modal?.type === 'case') {
    eyebrow = t(lang, 'PROJECT CASE STUDY', '项目案例');
    title = t(
      lang,
      'From financial barriers to social connection',
      '从经济参与障碍到社会连接'
    );
  } else if (modal?.type === 'details') {
    eyebrow = t(lang, 'A SHARED MOMENT', '共同参与的时刻');
    title = getActivityTitle(getActivity(modal.id), lang);
  } else if (modal?.type === 'invite') {
    title = t(lang, 'Save someone a seat', '为朋友留一个位置');
  } else if (modal?.type === 'pay') {
    title = t(lang, 'Your place in the circle', '确认你的活动名额');
  } else if (modal?.type === 'gift') {
    eyebrow = t(lang, 'GIFT SHARED TIME', '赠送共同的时间');
    title =
      modal.giftType === 'group'
        ? t(lang, 'Treat the Group', '请整个小组')
        : modal.giftType === 'experience'
        ? t(lang, 'Gift an experience', '赠送完整体验')
        : t(lang, 'This One’s on Me', '这次我请你');
  } else if (modal?.type === 'previewGift') {
    title = t(
      lang,
      'A little invitation, just for them',
      '为对方准备的一次邀请'
    );
  } else if (modal?.type === 'leave') {
    title = t(lang, 'Leave this circle?', '退出这个小组？');
  } else if (modal?.type === 'reset') {
    title = t(lang, 'Start the journey again?', '重新开始演示？');
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={handleBackdropClick}
      className="m-auto max-h-[88vh] w-[min(600px,94vw)] overflow-y-auto rounded-3xl border border-[var(--color-line)] bg-[var(--color-surface)] p-0 text-[var(--color-ink)] shadow-2xl backdrop:bg-[#12241A]/55 backdrop:backdrop-blur-xs"
    >
      {modal && (
        <div>
          <div className="flex items-start justify-between gap-4 border-b border-[var(--color-line)] px-6 py-5 sm:px-7">
            <div className="min-w-0">
              {eyebrow && (
                <p className="mb-1 text-[11px] font-semibold tracking-[0.14em] text-[var(--color-muted)] uppercase">
                  {eyebrow}
                </p>
              )}
              <h2
                id="modal-title"
                className="font-display text-xl font-semibold text-[var(--color-ink)] sm:text-2xl"
              >
                {title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label={t(lang, 'Close dialog', '关闭弹窗')}
              className="grid h-9 w-9 place-items-center rounded-full bg-[var(--color-surface-muted)] text-[var(--color-forest)] shrink-0 cursor-pointer transition-colors hover:bg-[#DFE7D4]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="px-6 py-6 sm:px-7">
            {modal.type === 'guide' && (
              <GuideBody lang={lang} onStartExploring={onStartExploring} />
            )}
            {modal.type === 'case' && (
              <CaseBody lang={lang} onStartExploring={onStartExploring} />
            )}
            {modal.type === 'details' && (
              <DetailsBody
                lang={lang}
                id={modal.id}
                onJoinCircle={onJoinCircle}
              />
            )}
            {modal.type === 'invite' && (
              <InviteBody
                lang={lang}
                id={modal.id}
                onCopySuccess={onCopySuccess}
                onClose={onClose}
              />
            )}
            {modal.type === 'pay' && (
              <PayBody
                lang={lang}
                id={modal.id}
                onConfirmPay={onConfirmPay}
                onSwitchToGift={onSwitchToGift}
              />
            )}
            {modal.type === 'gift' && (
              <GiftFormBody
                key={`${modal.giftType}-${modal.id ?? 'default'}-${lang}`}
                lang={lang}
                giftType={modal.giftType}
                initialId={modal.id}
                onPreviewGift={onPreviewGift}
              />
            )}
            {modal.type === 'previewGift' && (
              <PreviewGiftBody
                lang={lang}
                gift={modal.gift}
                onSendGift={onSendGift}
              />
            )}
            {modal.type === 'leave' && (
              <div className="space-y-5">
                <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                  {t(
                    lang,
                    'This will remove the local demo reservation and its conversation. Gift records remain in your demo history.',
                    '将移除该小组的本地演示报名及交流记录，赠礼历史记录会保留。'
                  )}
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => onConfirmLeave(modal.id)}
                    className="min-h-[42px] rounded-xl bg-[var(--color-forest)] px-5 py-2 text-sm font-semibold text-white cursor-pointer hover:bg-[var(--color-forest-deep)]"
                  >
                    {t(lang, 'Leave circle', '退出小组')}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[42px] rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-2 text-sm font-semibold text-[var(--color-forest)] cursor-pointer hover:bg-[var(--color-surface-muted)]"
                  >
                    {t(lang, 'Stay', '保留')}
                  </button>
                </div>
              </div>
            )}
            {modal.type === 'reset' && (
              <div className="space-y-5">
                <p className="text-sm leading-relaxed text-[var(--color-muted)]">
                  {t(
                    lang,
                    'Clear this prototype’s local circles, gifts and messages. Your language choice will stay.',
                    '清空模型中的本地小组、赠礼和消息，保留语言选择。'
                  )}
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={onConfirmReset}
                    className="min-h-[42px] rounded-xl bg-[var(--color-forest)] px-5 py-2 text-sm font-semibold text-white cursor-pointer hover:bg-[var(--color-forest-deep)]"
                  >
                    {t(lang, 'Reset demo', '重置演示')}
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[42px] rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-2 text-sm font-semibold text-[var(--color-forest)] cursor-pointer hover:bg-[var(--color-surface-muted)]"
                  >
                    {t(lang, 'Keep my progress', '保留当前进度')}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}

function GuideBody({
  lang,
  onStartExploring,
}: {
  lang: Lang;
  onStartExploring: () => void;
}) {
  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-[var(--color-muted)]">
        {t(
          lang,
          'A guided scenario using sample data. Start with the board-game activity, or explore freely.',
          '使用示例数据的引导场景。可从桌游活动开始，也可以自由体验。'
        )}
      </p>
      <div className="space-y-2.5">
        {GUIDE_STEPS.map((s, idx) => (
          <div
            key={idx}
            className="grid grid-cols-[28px_1fr] items-start gap-3 rounded-xl border border-[var(--color-line)] p-3.5"
          >
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--color-surface-muted)] text-xs font-bold text-[var(--color-forest)] tabular-nums">
              {idx + 1}
            </span>
            <div>
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                {t(lang, s.enTitle, s.zhTitle)}
              </p>
              <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-muted)]">
                {t(lang, s.enBody, s.zhBody)}
              </p>
            </div>
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={onStartExploring}
        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--color-forest)] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer hover:bg-[var(--color-forest-deep)]"
      >
        {t(lang, 'Start exploring', '开始体验')}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function CaseBody({
  lang,
  onStartExploring,
}: {
  lang: Lang;
  onStartExploring: () => void;
}) {
  return (
    <div className="space-y-5">
      <p className="text-sm leading-relaxed text-[var(--color-muted)]">
        {t(
          lang,
          'University of Sydney INFS6600 · Group 4 · Prezzee collaboration concept. Portfolio edition by Hantian Zhu.',
          '悉尼大学 INFS6600 · 第4组 · Prezzee 校企合作概念方案。个人展示版本：朱汉天。'
        )}
      </p>

      <div className="rounded-xl border border-[var(--color-line)] bg-[#F5F7F0] p-4">
        <p className="text-xs font-semibold text-[var(--color-forest)] uppercase">
          {t(lang, 'Research question', '研究问题')}
        </p>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink)]">
          {t(
            lang,
            'How might trusted invitations and affordable shared activities help adults who face financial barriers participate socially and maintain contact?',
            '如何通过熟人邀请和可负担的共同活动，帮助面临经济参与障碍的成年人参与社交并持续联系？'
          )}
        </p>
      </div>

      <div>
        <h3 className="font-display text-base font-semibold text-[var(--color-ink)]">
          {t(lang, 'Proposed value exchange', '拟议价值流向')}
        </h3>
        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {[
            {
              title: t(lang, 'Participants', '活动参与者'),
              body: t(
                lang,
                'Affordable entry, optional buddy and repeated contact.',
                '可负担的参与方式、可选陪伴伙伴与持续联系。'
              ),
            },
            {
              title: t(lang, 'Friends & supporters', '好友与支持者'),
              body: t(
                lang,
                'Invitations, gifted places and free encouragement.',
                '邀请、赠送名额与免费助力。'
              ),
            },
            {
              title: t(lang, 'Activity partners', '活动合作方'),
              body: t(
                lang,
                'Small-group experiences and optional partner offers.',
                '小组体验与可选商家福利。'
              ),
            },
            {
              title: 'Prezzee',
              body: t(
                lang,
                'Potential gifting infrastructure; integration is proposed, not implemented.',
                '潜在的数字赠礼基础设施；仅为拟议合作，尚未接入。'
              ),
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[var(--color-line)] bg-[#F8FAF5] p-3.5"
            >
              <p className="text-sm font-semibold text-[var(--color-ink)]">
                {item.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display text-base font-semibold text-[var(--color-ink)]">
          {t(lang, 'Evidence & limitations', '证据与局限')}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-muted)]">
          {t(
            lang,
            'This concept illustrates a possible journey from invitation to repeat participation. Real-world adoption, cost and social outcomes require validation. All activity, payment, messages and gifts in this prototype are simulated and stored only in the browser.',
            '该方案展示从邀请到持续参与的可能路径。真实使用、成本及社会成效仍需验证。活动、支付、消息与赠礼均为浏览器本地模拟。'
          )}
        </p>
      </div>

      <button
        type="button"
        onClick={onStartExploring}
        className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--color-forest)] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer hover:bg-[var(--color-forest-deep)]"
      >
        {t(lang, 'Explore the prototype', '体验交互原型')}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function DetailsBody({
  lang,
  id,
  onJoinCircle,
}: {
  lang: Lang;
  id: ActivityId;
  onJoinCircle: (id: ActivityId, mode: JoinMode, buddy: boolean) => void;
}) {
  const [mode, setMode] = useState<JoinMode>('public');
  const [buddy, setBuddy] = useState(true);
  const a = getActivity(id);

  return (
    <div className="space-y-4">
      <div
        className="aspect-[16/9] w-full overflow-hidden rounded-2xl"
        style={{ backgroundColor: a.colors[0] }}
      >
        <img
          src={a.image}
          alt={getActivityField(a, 'imageAlt', lang)}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
      </div>

      <p className="text-xs font-medium text-[var(--color-muted)]">
        {getActivityField(a, 'area', lang)} · {getActivityField(a, 'time', lang)}
      </p>
      <p className="text-sm leading-relaxed text-[var(--color-ink)]">
        {getActivityField(a, 'desc', lang)}
      </p>

      <div className="rounded-xl bg-[#F2F5EC] p-4 text-sm text-[var(--color-forest)]">
        <p className="font-semibold">{t(lang, 'Your first hello', '第一次见面')}</p>
        <p className="mt-1 text-xs leading-relaxed text-[var(--color-muted)]">
          {t(lang, 'Host', '主持人')} {a.host}{' '}
          {t(
            lang,
            'will welcome everyone. Your optional buddy',
            '会欢迎每位成员。可选陪伴伙伴'
          )}{' '}
          {a.buddy}{' '}
          {t(lang, 'can meet you at the entrance.', '可以在入口与你会面。')}
        </p>
      </div>

      <label className="block space-y-1.5">
        <span className="block text-xs font-semibold text-[var(--color-ink)]">
          {t(lang, 'How would you like to join?', '你希望怎样加入？')}
        </span>
        <select
          value={mode}
          onChange={(e) => setMode(e.target.value as JoinMode)}
          className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
        >
          <option value="public">
            {t(lang, 'Join this interest-based circle', '加入当前兴趣小组')}
          </option>
          <option value="friends">
            {t(lang, 'Start a circle and invite friends', '创建小组并邀请好友')}
          </option>
        </select>
      </label>

      <label className="flex cursor-pointer items-start gap-2.5 text-sm text-[var(--color-muted)]">
        <input
          type="checkbox"
          checked={buddy}
          onChange={(e) => setBuddy(e.target.checked)}
          className="mt-0.5 h-4 w-4 accent-[var(--color-forest)] shrink-0 cursor-pointer"
        />
        <span className="text-xs leading-relaxed">
          {t(
            lang,
            'Introduce me to a buddy before the activity',
            '活动开始前，为我介绍一位陪伴伙伴'
          )}
        </span>
      </label>

      <div className="rounded-xl bg-[#F2F5EC] p-3.5 text-xs leading-relaxed text-[var(--color-forest)]">
        {a.price > 0
          ? t(
              lang,
              'Group price unlocks when the circle is full. Until then, your place is reserved with no payment.',
              '人数达到成团标准后解锁团购价。在此之前只保留名额，不需要付款。'
            )
          : t(
              lang,
              'This activity is always free. You can join even if the circle is not full.',
              '本活动全程免费，即使未满员也可以参与。'
            )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-line)] pt-4">
        <div>
          <strong className="font-display text-xl font-bold text-[var(--color-forest)] tabular-nums">
            {formatMoney(a.price, lang)}
          </strong>
          <p className="text-[11px] text-[var(--color-muted)]">
            {t(lang, 'per person · sample price', '每人 · 示例价格')}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onJoinCircle(id, mode, buddy)}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[var(--color-forest)] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer hover:bg-[var(--color-forest-deep)]"
        >
          {t(lang, 'Reserve my place', '保留我的位置')}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function InviteBody({
  lang,
  id,
  onCopySuccess,
  onClose,
}: {
  lang: Lang;
  id: ActivityId;
  onCopySuccess: (msg: string) => void;
  onClose: () => void;
}) {
  const a = getActivity(id);
  const defaultMsg = t(
    lang,
    `Hi! Join me for ${getActivityTitle(a, lang)}. ${getActivityField(
      a,
      'time',
      lang
    )}. ${formatMoney(
      a.price,
      lang
    )} per person with a full circle. You’re welcome to join — and a buddy can meet us at the entrance. Demo invitation: Social Unlock / ${id}`,
    `一起参加「${getActivityTitle(a, lang)}」吧！${getActivityField(
      a,
      'time',
      lang
    )}。成团后每人${formatMoney(
      a.price,
      lang
    )}。很欢迎你来，也可以选择陪伴伙伴在入口迎接我们。演示邀请：Social Unlock / ${id}`
  );
  const [text, setText] = useState(defaultMsg);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      onCopySuccess(t(lang, 'Invitation copied.', '邀请已复制。'));
    } catch {
      textareaRef.current?.focus();
      textareaRef.current?.select();
      onCopySuccess(
        t(
          lang,
          'Text selected. Press Ctrl+C or ⌘C to copy.',
          '已选中文案，按 Ctrl+C 或 ⌘C 复制。'
        )
      );
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-sm text-[var(--color-muted)]">
        {t(
          lang,
          'Share a personal invitation, without asking anyone to explain their budget.',
          '用一次自然的邀请，不必让朋友解释预算。'
        )}
      </p>
      <label className="block space-y-1.5">
        <span className="block text-xs font-semibold text-[var(--color-ink)]">
          {t(lang, 'Invitation text', '邀请内容')}
        </span>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={4}
          className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] p-3 text-sm text-[var(--color-ink)]"
        />
      </label>
      <p className="text-xs text-[var(--color-muted)]">
        {t(
          lang,
          'This prototype creates invitation text, not a live multi-user joining link.',
          '当前模型生成邀请文案，不提供真实的多人报名链接。'
        )}
      </p>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-line)] pt-4">
        <button
          type="button"
          onClick={handleCopy}
          className="min-h-[42px] rounded-xl bg-[var(--color-forest)] px-5 py-2 text-sm font-semibold text-white cursor-pointer hover:bg-[var(--color-forest-deep)]"
        >
          {t(lang, 'Copy invitation', '复制邀请')}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="min-h-[42px] rounded-xl bg-[var(--color-surface-muted)] px-5 py-2 text-sm font-semibold text-[var(--color-forest)] cursor-pointer hover:bg-[#E1E8D7]"
        >
          {t(lang, 'Done', '完成')}
        </button>
      </div>
    </div>
  );
}

function PayBody({
  lang,
  id,
  onConfirmPay,
  onSwitchToGift,
}: {
  lang: Lang;
  id: ActivityId;
  onConfirmPay: (id: ActivityId) => void;
  onSwitchToGift: (type: GiftType, id?: ActivityId) => void;
}) {
  const a = getActivity(id);
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#ECE4CA] bg-[#FAF9F0] px-3.5 py-2.5 text-xs text-[#6E613D]">
        {t(
          lang,
          'Demo checkout · No charge or payment data',
          '演示结算 · 无真实收费或支付信息'
        )}
      </div>

      <h3 className="font-display text-lg font-semibold text-[var(--color-ink)]">
        {getActivityTitle(a, lang)}
      </h3>

      <div className="space-y-2 text-sm tabular-nums">
        <div className="flex justify-between py-1">
          <span className="text-[var(--color-muted)]">
            {t(lang, 'Standard price', '原价')}
          </span>
          <span>A${a.normal}</span>
        </div>
        <div className="flex justify-between py-1">
          <span className="text-[var(--color-muted)]">
            {t(lang, 'Group discount', '团购优惠')}
          </span>
          <span>− A${a.normal - a.price}</span>
        </div>
        <div className="flex justify-between py-1">
          <span className="text-[var(--color-muted)]">
            {t(lang, 'Booking fee', '报名手续费')}
          </span>
          <span>A$0</span>
        </div>
        <div className="flex justify-between border-t border-[var(--color-line)] pt-3 text-base font-bold text-[var(--color-ink)]">
          <span>{t(lang, 'Your total', '合计')}</span>
          <span>{formatMoney(a.price, lang)}</span>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[var(--color-muted)]">
        {t(
          lang,
          'You can also let a friend gift your place using This One’s on Me.',
          '好友也可以通过“这次我请你”为你赠送一个名额。'
        )}
      </p>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-line)] pt-4">
        <button
          type="button"
          onClick={() => onSwitchToGift('place', id)}
          className="min-h-[42px] rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2 text-sm font-semibold text-[var(--color-forest)] cursor-pointer hover:bg-[var(--color-surface-muted)]"
        >
          {t(lang, 'Try a gifted place', '体验好友赠送名额')}
        </button>
        <button
          type="button"
          onClick={() => onConfirmPay(id)}
          className="min-h-[42px] rounded-xl bg-[var(--color-forest)] px-5 py-2 text-sm font-semibold text-white cursor-pointer hover:bg-[var(--color-forest-deep)]"
        >
          {t(lang, 'Simulate payment', '模拟支付')}
        </button>
      </div>
    </div>
  );
}

function GiftFormBody({
  lang,
  giftType,
  initialId,
  onPreviewGift,
}: {
  lang: Lang;
  giftType: GiftType;
  initialId?: ActivityId;
  onPreviewGift: (gift: GiftRecord) => void;
}) {
  const [activityId, setActivityId] = useState<ActivityId>(
    initialId ?? ACTIVITIES[0].id
  );
  const [recipient, setRecipient] = useState('');
  const [treatValue, setTreatValue] = useState('12');
  const [message, setMessage] = useState(
    t(
      lang,
      'We’d love you to join us. This one’s on me!',
      '我们很希望你一起来。这次我请你！'
    )
  );

  const selectedActivity = getActivity(activityId);
  const cost =
    giftType === 'group' ? Number(treatValue) : selectedActivity.price;

  const handlePreview = () => {
    const cleanRecipient =
      recipient.trim() ||
      (giftType === 'group' ? t(lang, 'Our circle', '我们的小组') : 'Alex');
    const selectedTreat = GROUP_TREAT_OPTIONS.find(
      (opt) => opt.value === treatValue
    );
    const label =
      giftType === 'group'
        ? selectedTreat
          ? t(lang, selectedTreat.enLabel, selectedTreat.zhLabel)
          : t(lang, 'Shared snack platter · A$12', '共享小食 · A$12')
        : giftType === 'experience'
        ? t(lang, 'Gift an experience', '赠送完整体验')
        : t(lang, 'This One’s on Me', '这次我请你');

    onPreviewGift({
      activity: getActivityTitle(selectedActivity, lang),
      id: selectedActivity.id,
      recipient: cleanRecipient,
      message: message.trim(),
      cost,
      label,
      type: giftType,
    });
  };

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#ECE4CA] bg-[#FAF9F0] px-3.5 py-2.5 text-xs text-[#6E613D]">
        {t(
          lang,
          'Simulated gifting. No payment details are collected and nothing is sent.',
          '模拟赠礼：不收集支付信息，也不会真实发送。'
        )}
      </div>

      <label className="block space-y-1.5">
        <span className="block text-xs font-semibold text-[var(--color-ink)]">
          {t(lang, 'Choose an activity', '选择活动')}
        </span>
        <select
          value={activityId}
          onChange={(e) => setActivityId(e.target.value as ActivityId)}
          className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
        >
          {ACTIVITIES.map((x) => (
            <option key={x.id} value={x.id}>
              {getActivityTitle(x, lang)}
            </option>
          ))}
        </select>
      </label>

      <label className="block space-y-1.5">
        <span className="block text-xs font-semibold text-[var(--color-ink)]">
          {giftType === 'group'
            ? t(lang, 'Group name', '小组名称')
            : t(lang, 'Friend’s name', '好友姓名')}
        </span>
        <input
          type="text"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          maxLength={60}
          placeholder={
            giftType === 'group'
              ? t(lang, 'Our weekend circle', '我们的周末小组')
              : 'Alex'
          }
          className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
        />
      </label>

      {giftType === 'group' && (
        <label className="block space-y-1.5">
          <span className="block text-xs font-semibold text-[var(--color-ink)]">
            {t(lang, 'A little extra for everyone', '给大家的一点小福利')}
          </span>
          <select
            value={treatValue}
            onChange={(e) => setTreatValue(e.target.value)}
            className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
          >
            {GROUP_TREAT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {t(lang, opt.enLabel, opt.zhLabel)}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="block space-y-1.5">
        <span className="block text-xs font-semibold text-[var(--color-ink)]">
          {t(lang, 'Your personal message', '你的赠礼留言')}
        </span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={300}
          rows={3}
          className="w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)] p-3 text-sm text-[var(--color-ink)]"
        />
      </label>

      <div className="flex items-center justify-between border-t border-[var(--color-line)] pt-3 text-sm tabular-nums">
        <span className="text-[var(--color-muted)]">
          {t(lang, 'Gift value', '赠礼金额')}
        </span>
        <strong className="text-base font-bold text-[var(--color-forest)]">
          {formatMoney(cost, lang)}
        </strong>
      </div>

      <p className="text-xs leading-relaxed text-[var(--color-muted)]">
        {t(
          lang,
          'Activity places use the group price when the circle is full; free activities can be gifted as an invitation.',
          '活动名额使用成团后的团购价；免费活动可以作为邀请送出。'
        )}
      </p>

      <button
        type="button"
        onClick={handlePreview}
        className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--color-forest)] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer hover:bg-[var(--color-forest-deep)]"
      >
        {t(lang, 'Preview gift', '预览赠礼')}
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}

function PreviewGiftBody({
  lang,
  gift,
  onSendGift,
}: {
  lang: Lang;
  gift: GiftRecord;
  onSendGift: (gift: GiftRecord) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="rounded-2xl bg-[#EDF1D7] p-7 text-center">
        <p className="text-[11px] font-bold tracking-[0.18em] text-[var(--color-forest)] uppercase">
          SOCIAL UNLOCK
        </p>
        <h3 className="mt-5 font-display text-2xl font-semibold text-[var(--color-ink)]">
          {t(lang, 'For', '送给')} {gift.recipient}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#355437]">
          {gift.message}
        </p>
        <p className="mt-5 text-sm font-semibold text-[var(--color-ink)]">
          {gift.activity}
        </p>
        <p className="mt-1 text-xs font-medium text-[var(--color-muted)] tabular-nums">
          {gift.label} · {formatMoney(gift.cost, lang)}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-line)] pt-4">
        <span className="text-xs text-[var(--color-muted)]">
          {t(
            lang,
            'Local demo gift. No real delivery.',
            '本地演示赠礼，不会真实发送。'
          )}
        </span>
        <button
          type="button"
          onClick={() => onSendGift(gift)}
          className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[var(--color-forest)] px-5 py-2 text-sm font-semibold text-white cursor-pointer hover:bg-[var(--color-forest-deep)]"
        >
          {t(lang, 'Simulate sending', '模拟送出')}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
