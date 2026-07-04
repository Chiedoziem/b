import { createFileRoute } from '@tanstack/react-router';
import { useCallback, useEffect, useState } from 'react';
import { attachGlobalUiSounds, initSoundOnFirstInteraction, playSfx, setMuted } from '../lib/sound';
import { AppProvider, useApp } from '../context/AppContext';
import { TopBar } from '../components/launcher/TopBar';
import { WallpaperBackdrop } from '../components/launcher/WallpaperBackdrop';
import { HomeTab } from '../components/launcher/HomeTab';
import { FriendsTab } from '../components/launcher/FriendsTab';
import { LibraryPanel } from '../components/launcher/LibraryPanel';
import { ShopTab } from '../components/launcher/ShopTab';
import { MediaTab } from '../components/launcher/MediaTab';
import { QuickAccessOverlay } from '../components/launcher/QuickAccessOverlay';
import { ProfileGateway } from '../components/launcher/ProfileGateway';
import { NotificationCenter } from '../components/launcher/NotificationCenter';
import { SettingsPanel } from '../components/launcher/SettingsPanel';
import { GameDetailModal } from '../components/launcher/GameDetailModal';
import { WishlistTab } from '../components/launcher/WishlistTab';

import { ShortcutsOverlay } from '../components/launcher/ShortcutsOverlay';
import { RewardsPanel } from '../components/launcher/RewardsPanel';
import { LoadingScreen } from '../components/launcher/LoadingScreen';
import { useHoldKey } from '../components/launcher/primitives';
import type { Game } from '../data';


export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Alpha Launcher — Your TV-first game shell' },
      { name: 'description', content: 'A controller-friendly launcher for your games, friends, and media.' },
      { property: 'og:title', content: 'Alpha Launcher' },
      { property: 'og:description', content: 'A controller-friendly launcher for your games, friends, and media.' },
    ],
  }),
  component: () => (
    <AppProvider>
      <LauncherShell />
    </AppProvider>
  ),
});

type Tab = 'home' | 'media' | 'shop' | 'friends' | 'wishlist';
type View = Tab | 'library' | 'settings';

const TAB_ORDER: View[] = ['home', 'library', 'friends', 'media', 'shop', 'wishlist', 'settings'];

function LauncherShell() {
  const [tab, setTab] = useState<Tab>('home');
  const [view, setView] = useState<View>('home');
  const [direction, setDirection] = useState<'right' | 'left'>('right');
  const [hoverCover, setHoverCover] = useState<string | null>(null);
  const [quickOpen, setQuickOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [rewardsOpen, setRewardsOpen] = useState(false);
  const [muted, setMutedState] = useState(false);
  const [alphaPoints] = useState(12450);
  const [toast, setToast] = useState<string | null>(null);
  const [booting, setBooting] = useState(true);
  const [bootFadeOut, setBootFadeOut] = useState(false);
  const [bootPulse, setBootPulse] = useState(true);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setBootFadeOut(true), 1500);
    const endTimer = setTimeout(() => {
      setBooting(false);
      setBootFadeOut(false);
    }, 2200);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setBootPulse(false), 3200);
    return () => clearTimeout(t);
  }, []);


  const { settingsOpen, setSettingsOpen, setSettingsSection } = useApp();

  const navigateTo = useCallback((nextView: View, nextTab?: Tab) => {
    setDirection(TAB_ORDER.indexOf(nextView) >= TAB_ORDER.indexOf(view) ? 'right' : 'left');
    if (nextTab) setTab(nextTab);
    setView(nextView);
    setHoverCover(null);
  }, [view]);

  const nav = useCallback((t: Tab) => navigateTo(t, t), [navigateTo]);

  const hover = useCallback((cover: string | null) => setHoverCover(cover), []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  }, []);

  const launch = useCallback((g: Game | { id: string; title: string }) => { showToast(`Launching ${g.title}…`); }, [showToast]);
  const buy = useCallback((g: Game) => { showToast(`Routed: ${g.title}`); }, [showToast]);

  useHoldKey('q', 1500, () => setQuickOpen(true));

  // Initialize ambient music + global UI sounds
  useEffect(() => {
    initSoundOnFirstInteraction();
    return attachGlobalUiSounds();
  }, []);

  // Keyboard navigation + global shortcuts.
  useEffect(() => {
    const tabs: Tab[] = ['home', 'friends', 'media', 'shop', 'wishlist'];
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inField = !!target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);
      if (inField) return;

      // Arrow keys: roving focus across all visible focusable elements.
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        const root = document.body;
        const sel = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
        const all = Array.from(root.querySelectorAll<HTMLElement>(sel)).filter((el) => {
          if (el.hasAttribute('disabled') || el.getAttribute('aria-hidden') === 'true') return false;
          const r = el.getBoundingClientRect();
          return r.width > 0 && r.height > 0;
        });
        if (all.length === 0) return;
        const current = document.activeElement as HTMLElement | null;
        let idx = current ? all.indexOf(current) : -1;
        const forward = e.key === 'ArrowRight' || e.key === 'ArrowDown';
        if (idx === -1) idx = forward ? -1 : all.length;
        const next = all[(idx + (forward ? 1 : -1) + all.length) % all.length];
        e.preventDefault();
        playSfx('click');
        next.focus();
        return;
      }
      if (e.key >= '1' && e.key <= '5') {
        e.preventDefault();
        playSfx('click');
        nav(tabs[Number(e.key) - 1]);
        return;
      }

      const k = e.key.toLowerCase();
      if (k === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        setShortcutsOpen((o) => !o);
        return;
      }
      if (k === 'escape') {
        setShortcutsOpen(false);
        setQuickOpen(false);
        setProfileOpen(false);
        return;
      }
      if (k === 's') { e.preventDefault(); setSettingsOpen(true); return; }
      if (k === 'l') { e.preventDefault(); navigateTo('library'); return; }
      if (k === 'm') {
        e.preventDefault();
        setMutedState((m) => {
          const nv = !m;
          setMuted(nv);
          showToast(nv ? 'Sound muted' : 'Sound on');
          return nv;
        });
        return;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tab, nav, navigateTo, setSettingsOpen, showToast]);

  const swipeClass = direction === 'right' ? 'animate-swipeInRight' : 'animate-swipeInLeft';

  return (
    <div className="relative h-screen w-screen overflow-hidden text-white font-body" style={{ background: 'var(--app-bg)' }}>
      <WallpaperBackdrop cover={hoverCover} />

      <div className={"relative z-10 h-full overflow-y-auto no-scrollbar " + (!booting ? 'animate-dashboardFadeIn' : 'opacity-0')}>
        <div key={view} className={swipeClass}>
          {view === 'home' && (
            <HomeTab
              onHover={hover}
              onLaunch={launch}
              onLibrary={() => navigateTo('library')}
              onVault={() => setRewardsOpen(true)}
              alphaPoints={alphaPoints}
            />
          )}
          {view === 'library' && (
            <LibraryPanel onHover={hover} onLaunch={launch} onBack={() => navigateTo('home', 'home')} />
          )}
          {view === 'settings' && <div className="min-h-screen" />}
          {view === 'friends' && <FriendsTab />}
          {view === 'wishlist' && <WishlistTab onHover={hover} onBuy={buy} />}
          {tab === 'shop' && view === 'shop' && <ShopTab onHover={hover} onBuy={buy} />}
          {tab === 'media' && view === 'media' && (
            <MediaTab onHover={hover} onLaunch={launch} onAllApps={() => showToast('All Apps')} />
          )}
        </div>
      </div>

      <TopBar
        active={tab}
        onNav={nav}
        onProfile={() => setProfileOpen(true)}
        showSearch={view === 'shop' || view === 'library'}
      />


      <QuickAccessOverlay open={quickOpen} onClose={() => setQuickOpen(false)} onNav={(t) => {
        if (t === 'settings') {
          setSettingsSection('general');
          setSettingsOpen(true);
          navigateTo('settings');
          return;
        }
        nav(t as Tab);
      }} />
      <ProfileGateway open={profileOpen} onClose={() => setProfileOpen(false)} onSettings={() => {
        setSettingsSection('general');
        setSettingsOpen(true);
        navigateTo('settings');
      }} />
      <NotificationCenter />
      {settingsOpen && <SettingsPanel />}
      <GameDetailModal onLaunch={launch} />
      <ShortcutsOverlay open={shortcutsOpen} onClose={() => setShortcutsOpen(false)} />
      <RewardsPanel
        open={rewardsOpen}
        onClose={() => setRewardsOpen(false)}
        alphaPoints={alphaPoints}
        onRedeem={(r) => { showToast(`Redeemed ${r.title}`); setRewardsOpen(false); }}
      />

      {toast && (
        <div className="absolute bottom-16 left-1/2 z-50 rounded-xl frost-glass border border-white/20 px-5 py-3 text-sm font-mono text-white animate-floatUp" style={{ transform: 'translateX(-50%)' }}>
          {toast}
        </div>
      )}

      {booting && <LoadingScreen fadingOut={bootFadeOut} />}
      {!booting && bootPulse && <div className="pointer-events-none absolute inset-0 z-[5] animate-bootGlow" />}
    </div>
  );
}

