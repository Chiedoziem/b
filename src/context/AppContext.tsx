import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Game } from '../data';

export type Theme = 'dark' | 'light';
export type Density = 'compact' | 'comfy' | 'spacious';

export interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  kind: 'friend' | 'sale' | 'system' | 'achievement';
}

interface AppState {
  // theme & customization
  theme: Theme;
  toggleTheme: () => void;
  accent: string;
  setAccent: (v: string) => void;
  density: Density;
  setDensity: (v: Density) => void;
  wallpaperUrl: string | null;
  setWallpaperUrl: (v: string | null) => void;

  // search
  search: string;
  setSearch: (v: string) => void;

  // wishlist
  wishlist: string[];
  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;

  // notifications
  notifications: Notification[];
  unreadCount: number;
  markAllRead: () => void;
  toggleBell: () => void;
  bellOpen: boolean;
  setBellOpen: (v: boolean) => void;

  // settings panel
  settingsOpen: boolean;
  setSettingsOpen: (v: boolean) => void;
  settingsSection: string;
  setSettingsSection: (v: string) => void;

  // game detail modal
  detailGame: Game | null;
  openDetail: (g: Game) => void;
  closeDetail: () => void;
}

const Ctx = createContext<AppState | null>(null);

const ACCENT_PRESETS = ['#22d3ee', '#a3e635', '#ec4899', '#a855f7', '#f59e0b', '#ef4444'];

const defaultNotifications: Notification[] = [
  { id: 'n1', kind: 'friend',      title: 'kxrn joined Elden Ring',          body: 'Tap to spectate or join',                  time: '2m ago',  read: false },
  { id: 'n2', kind: 'sale',        title: 'Cyberpunk 2077 is 67% off',       body: 'Sale ends in 2 days on Epic',              time: '1h ago',  read: false },
  { id: 'n3', kind: 'achievement', title: 'Achievement unlocked',            body: 'Tarnished — Reach the Roundtable Hold',    time: '3h ago',  read: false },
  { id: 'n4', kind: 'system',      title: 'Controller battery low',          body: 'DualSense — 12% remaining',                time: '6h ago',  read: true  },
  { id: 'n5', kind: 'friend',      title: 'v0id is now online',              body: 'Playing Cyberpunk 2077',                   time: 'yesterday', read: true },
];

const load = <T,>(k: string, fallback: T): T => {
  if (typeof window === 'undefined') return fallback;
  try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : fallback; } catch { return fallback; }
};
const save = (k: string, v: unknown) => {
  if (typeof window === 'undefined') return;
  try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* noop */ }
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');
  const [accent, setAccentState] = useState<string>('#22d3ee');
  const [density, setDensityState] = useState<Density>('comfy');
  const [wallpaperUrl, setWallpaperUrlState] = useState<string | null>('/images/2d73099c-a2c5-4eff-8e9b-908328a8e963 copy copy.jpeg');
  const [search, setSearch] = useState('');
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>(defaultNotifications);
  const [bellOpen, setBellOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settingsSection, setSettingsSection] = useState('general');
  const [detailGame, setDetailGame] = useState<Game | null>(null);

  // hydrate from localStorage on mount
  useEffect(() => {
    setTheme(load('al.theme', 'dark') as Theme);
    setAccentState(load('al.accent', '#22d3ee'));
    setDensityState(load('al.density', 'comfy') as Density);
    setWallpaperUrlState(load<string | null>('al.wallpaper', '/images/2d73099c-a2c5-4eff-8e9b-908328a8e963 copy copy.jpeg'));
    setWishlist(load<string[]>('al.wishlist', []));
  }, []);

  // sync DOM attrs
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-density', density);
    root.style.setProperty('--accent', accent);
    if (theme === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
    save('al.theme', theme); save('al.accent', accent); save('al.density', density);
  }, [theme, accent, density]);

  useEffect(() => save('al.wallpaper', wallpaperUrl), [wallpaperUrl]);
  useEffect(() => save('al.wishlist', wishlist), [wishlist]);

  const toggleTheme = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
  const setAccent = useCallback((v: string) => setAccentState(v), []);
  const setDensity = useCallback((v: Density) => setDensityState(v), []);
  const setWallpaperUrl = useCallback((v: string | null) => setWallpaperUrlState(v), []);

  const toggleWishlist = useCallback((id: string) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])), []);
  const isWishlisted = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const unreadCount = useMemo(() => notifications.filter((n) => !n.read).length, [notifications]);
  const markAllRead = useCallback(() => setNotifications((ns) => ns.map((n) => ({ ...n, read: true }))), []);
  const toggleBell = useCallback(() => setBellOpen((o) => !o), []);

  const openDetail = useCallback((g: Game) => setDetailGame(g), []);
  const closeDetail = useCallback(() => setDetailGame(null), []);

  const value: AppState = {
    theme, toggleTheme, accent, setAccent, density, setDensity,
    wallpaperUrl, setWallpaperUrl,
    search, setSearch,
    wishlist, toggleWishlist, isWishlisted,
    notifications, unreadCount, markAllRead, toggleBell, bellOpen, setBellOpen,
    settingsOpen, setSettingsOpen, settingsSection, setSettingsSection,
    detailGame, openDetail, closeDetail,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useApp must be used within AppProvider');
  return v;
}

export { ACCENT_PRESETS };
