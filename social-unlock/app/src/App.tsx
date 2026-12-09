import { useCallback, useEffect, useRef, useState } from 'react';
import { CirclesPage } from './components/CirclesPage';
import { DiscoverPage } from './components/DiscoverPage';
import { Footer } from './components/Footer';
import { GiftsPage } from './components/GiftsPage';
import { Header } from './components/Header';
import { ModalDialog } from './components/ModalDialog';
import { StoryPage } from './components/StoryPage';
import { getActivity } from './data/activities';
import { t } from './data/translations';
import type {
  ActivityCategory,
  ActivityId,
  AppState,
  GiftRecord,
  JoinMode,
  ModalState,
  PageId,
} from './types';
import { loadState, saveState } from './utils/storage';

export function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [modal, setModal] = useState<ModalState>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'zh-CN';
    saveState(state);
  }, [state]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 3500);
  }, []);

  const navigate = useCallback((page: PageId) => {
    setState((prev) => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      mainRef.current?.focus({ preventScroll: true });
    }, 0);
  }, []);

  const handleToggleLang = () => {
    setModal(null);
    setState((prev) => ({ ...prev, lang: prev.lang === 'en' ? 'zh' : 'en' }));
  };

  const handleFilterChange = (filter: ActivityCategory) => {
    setState((prev) => ({ ...prev, filter }));
  };

  const handleStartExploring = () => {
    setModal(null);
    navigate('discover');
    window.setTimeout(() => {
      document
        .getElementById('events')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleJoinCircle = (id: ActivityId, mode: JoinMode, buddy: boolean) => {
    const existing = state.groups.find((g) => g.id === id);
    if (existing) {
      setModal(null);
      navigate('circle');
      return;
    }

    const a = getActivity(id);
    setState((prev) => ({
      ...prev,
      groups: [
        ...prev.groups,
        {
          id,
          mode,
          count: mode === 'public' ? a.count + 1 : 1,
          buddy,
          supporters: 0,
          supported: false,
          paid: a.price === 0,
          checked: false,
          optin: false,
          follow: false,
          messages: [],
        },
      ],
    }));
    setModal(null);
    navigate('circle');
    showToast(
      t(
        state.lang,
        'Your place is reserved. Let’s make the first hello easier.',
        '已为你保留位置，让第一次见面更轻松。'
      )
    );
  };

  const handleDemoMember = (id: ActivityId) => {
    const a = getActivity(id);
    const current = state.groups.find((g) => g.id === id);
    if (!current) return;
    const nextCount = Math.min(a.capacity, current.count + 1);
    setState((prev) => ({
      ...prev,
      groups: prev.groups.map((g) =>
        g.id === id ? { ...g, count: nextCount } : g
      ),
    }));
    showToast(
      nextCount >= a.capacity
        ? t(
            state.lang,
            'Your circle is full. Group price unlocked!',
            '已成团，团购价已解锁！'
          )
        : t(
            state.lang,
            'A friend joined your circle.',
            '一位好友加入了小组。'
          )
    );
  };

  const handleConfirmPay = (id: ActivityId) => {
    const g = state.groups.find((item) => item.id === id);
    const a = getActivity(id);
    if (!g || g.paid || g.count < a.capacity) {
      setModal(null);
      return;
    }
    setState((prev) => ({
      ...prev,
      groups: prev.groups.map((item) =>
        item.id === id ? { ...item, paid: true } : item
      ),
    }));
    setModal(null);
    showToast(
      t(
        state.lang,
        'Demo payment complete. Your place is confirmed.',
        '模拟支付完成，名额已确认。'
      )
    );
  };

  const handleCheckIn = (id: ActivityId) => {
    const g = state.groups.find((item) => item.id === id);
    if (!g || !g.paid || g.checked) return;
    setState((prev) => ({
      ...prev,
      groups: prev.groups.map((item) =>
        item.id === id ? { ...item, checked: true } : item
      ),
    }));
    showToast(
      t(
        state.lang,
        'Welcome! Your host is ready to introduce the circle.',
        '欢迎！主持人准备为你介绍小组成员。'
      )
    );
  };

  const handleToggleBuddy = (id: ActivityId) => {
    setState((prev) => ({
      ...prev,
      groups: prev.groups.map((item) =>
        item.id === id ? { ...item, buddy: !item.buddy } : item
      ),
    }));
  };

  const handleToggleOptIn = (id: ActivityId, checked: boolean) => {
    setState((prev) => ({
      ...prev,
      groups: prev.groups.map((item) =>
        item.id === id
          ? { ...item, optin: checked, follow: checked ? item.follow : false }
          : item
      ),
    }));
  };

  const handleToggleFollow = (id: ActivityId) => {
    const g = state.groups.find((item) => item.id === id);
    if (!g || !g.optin || !g.checked) return;
    const nextFollow = !g.follow;
    setState((prev) => ({
      ...prev,
      groups: prev.groups.map((item) =>
        item.id === id ? { ...item, follow: nextFollow } : item
      ),
    }));
    showToast(
      nextFollow
        ? t(
            state.lang,
            'Your free follow-up is planned. See you again!',
            '已报名免费后续相聚，期待再见！'
          )
        : t(state.lang, 'Follow-up RSVP cancelled.', '已取消后续活动报名。')
    );
  };

  const handleSupportCircle = (id: ActivityId) => {
    const g = state.groups.find((item) => item.id === id);
    if (!g || g.supported) return;
    setState((prev) => ({
      ...prev,
      groups: prev.groups.map((item) =>
        item.id === id
          ? { ...item, supported: true, supporters: item.supporters + 1 }
          : item
      ),
    }));
    showToast(
      t(state.lang, 'A small gesture, warmly received.', '小组收到了你的支持。')
    );
  };

  const handleDemoSupport = (id: ActivityId) => {
    setState((prev) => ({
      ...prev,
      groups: prev.groups.map((item) =>
        item.id === id ? { ...item, supporters: item.supporters + 1 } : item
      ),
    }));
    showToast(
      t(
        state.lang,
        'Another demo supporter cheered on the circle.',
        '又一位模拟支持者为小组助力。'
      )
    );
  };

  const handleSendMessage = (id: ActivityId, message: string) => {
    const g = state.groups.find((item) => item.id === id);
    if (!g || !g.optin || !message) return;
    setState((prev) => ({
      ...prev,
      groups: prev.groups.map((item) =>
        item.id === id
          ? { ...item, messages: [...item.messages, message.slice(0, 300)] }
          : item
      ),
    }));
    showToast(
      t(
        state.lang,
        'Saved to your local demo conversation.',
        '已保存在本地演示交流中。'
      )
    );
  };

  const handleSendGift = (gift: GiftRecord) => {
    setState((prev) => {
      const targetActivity = getActivity(gift.id);
      const updatedGroups = prev.groups.map((circle) => {
        if (
          circle.id === gift.id &&
          gift.type !== 'group' &&
          gift.recipient.trim().toLowerCase() === 'alex' &&
          circle.count >= targetActivity.capacity
        ) {
          return { ...circle, paid: true };
        }
        return circle;
      });
      return {
        ...prev,
        groups: updatedGroups,
        gifts: [...prev.gifts, gift],
      };
    });
    setModal(null);
    navigate('gifts');
    showToast(
      t(
        state.lang,
        'Gift saved in this demo. No real payment or message was sent.',
        '演示赠礼已保存，没有真实扣款或消息发送。'
      )
    );
  };

  const handleConfirmLeave = (id: ActivityId) => {
    setState((prev) => ({
      ...prev,
      groups: prev.groups.filter((g) => g.id !== id),
    }));
    setModal(null);
  };

  const handleConfirmReset = () => {
    setState((prev) => ({
      lang: prev.lang,
      page: 'discover',
      filter: 'all',
      groups: [],
      gifts: [],
    }));
    setModal(null);
    showToast(
      t(state.lang, 'Ready for a new journey.', '准备开始新的体验。')
    );
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-canvas)] text-[var(--color-ink)]">
      <a
        href="#app"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--color-forest)] focus:shadow-lg"
      >
        {t(state.lang, 'Skip to content', '跳至主要内容')}
      </a>

      <Header
        lang={state.lang}
        page={state.page}
        onNavigate={navigate}
        onToggleLang={handleToggleLang}
        onOpenGuide={() => setModal({ type: 'guide' })}
        onOpenCase={() => setModal({ type: 'case' })}
        onOpenReset={() => setModal({ type: 'reset' })}
      />

      <main
        id="app"
        ref={mainRef}
        tabIndex={-1}
        className="mx-auto w-full max-w-[1240px] flex-1 px-4 pt-8 pb-6 outline-none sm:px-8 lg:px-10"
      >
        {state.page === 'discover' && (
          <DiscoverPage
            lang={state.lang}
            filter={state.filter}
            groups={state.groups}
            onFilterChange={handleFilterChange}
            onOpenDetails={(id) => setModal({ type: 'details', id })}
            onOpenCase={() => setModal({ type: 'case' })}
            onOpenGuide={() => setModal({ type: 'guide' })}
            onNavigate={navigate}
          />
        )}

        {state.page === 'circle' && (
          <CirclesPage
            lang={state.lang}
            groups={state.groups}
            onNavigate={navigate}
            onOpenInvite={(id) => setModal({ type: 'invite', id })}
            onDemoMember={handleDemoMember}
            onOpenPay={(id) => setModal({ type: 'pay', id })}
            onCheckIn={handleCheckIn}
            onToggleBuddy={handleToggleBuddy}
            onToggleOptIn={handleToggleOptIn}
            onToggleFollow={handleToggleFollow}
            onSupportCircle={handleSupportCircle}
            onDemoSupport={handleDemoSupport}
            onOpenGift={(giftType, id) => setModal({ type: 'gift', giftType, id })}
            onSendMessage={handleSendMessage}
            onOpenLeave={(id) => setModal({ type: 'leave', id })}
          />
        )}

        {state.page === 'gifts' && (
          <GiftsPage
            lang={state.lang}
            gifts={state.gifts}
            onOpenGift={(giftType) => setModal({ type: 'gift', giftType })}
            onNavigate={navigate}
          />
        )}

        {state.page === 'story' && (
          <StoryPage lang={state.lang} onNavigate={navigate} />
        )}
      </main>

      <Footer lang={state.lang} />

      <ModalDialog
        lang={state.lang}
        modal={modal}
        onClose={() => setModal(null)}
        onStartExploring={handleStartExploring}
        onJoinCircle={handleJoinCircle}
        onCopySuccess={showToast}
        onConfirmPay={handleConfirmPay}
        onSwitchToGift={(giftType, id) =>
          setModal({ type: 'gift', giftType, id })
        }
        onPreviewGift={(gift) => setModal({ type: 'previewGift', gift })}
        onSendGift={handleSendGift}
        onConfirmLeave={handleConfirmLeave}
        onConfirmReset={handleConfirmReset}
      />

      {toastMsg && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 z-50 max-w-[90vw] -translate-x-1/2 rounded-2xl bg-[#1D3829] px-5 py-3 text-sm font-medium text-white shadow-xl"
        >
          {toastMsg}
        </div>
      )}
    </div>
  );
}

export default App;
