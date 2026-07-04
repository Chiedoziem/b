import { Bell, Search, Settings as Cog, Sun, Moon, Heart } from 'lucide-react';
import { useClock } from './primitives';
import { useApp } from '../../context/AppContext';

type Tab = 'home' | 'media' | 'shop' | 'friends' | 'wishlist';

interface Props {
  active: Tab;
  onNav: (t: Tab) => void;
  onProfile: () => void;
  showSearch?: boolean;
}


const NAV_TABS = [
  { id: 'home',     label: 'Home' },
  { id: 'friends',  label: 'Friends' },
  { id: 'media',    label: 'Media' },
  { id: 'shop',     label: 'Shop' },
  { id: 'wishlist', label: 'Wishlist' },
] as const;

export function TopBar({ active, onNav, onProfile, showSearch = false }: Props) {
  const now = useClock();
  const time = now ? now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : '';
  const { search, setSearch, toggleBell, unreadCount, setSettingsOpen, theme, toggleTheme, wishlist } = useApp();

  return (
    <header className="absolute top-0 inset-x-0 z-40 px-6 py-4 pointer-events-none">
      <div className="flex items-center justify-between gap-4">
        {/* Left: search (only on shop / library) */}
        {showSearch ? (
          <div className="pointer-events-auto flex items-center gap-2 rounded-full frost-glass border border-white/15 px-4 py-2 w-72 shadow-card accent-hover">
            <Search size={16} className="text-white/40" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search games…"
              className="bg-transparent flex-1 text-sm text-white placeholder-white/30 focus:outline-none"
            />
            {search && (
              <button onClick={() => setSearch('')} className="text-white/40 hover:text-white text-xs font-mono">×</button>
            )}
          </div>
        ) : (
          <div className="w-72" />
        )}


        {/* Center: nav */}
        <nav className="pointer-events-auto flex items-center gap-1 rounded-full bg-black/70 backdrop-blur-md border border-white/15 p-1.5 shadow-card">
          {NAV_TABS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => onNav(id)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-bold tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 ${
                active === id ? 'text-black' : 'text-white/55 hover:text-white accent-hover'
              }`}
              style={active === id ? { background: 'var(--accent)' } : undefined}
            >
              {label}
              {id === 'wishlist' && wishlist.length > 0 && (
                <span className="ml-1.5 text-[10px] font-mono opacity-70">{wishlist.length}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Right: bell, settings, theme, time, avatar */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={toggleBell}
            aria-label="Notifications"
            className="relative h-10 w-10 rounded-full bg-black/70 border border-white/15 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white transition-all focus:outline-none accent-hover"
          >
            <Bell size={17} />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full accent-bg text-black text-[10px] font-bold flex items-center justify-center px-1">
                {unreadCount}
              </span>
            )}
          </button>
          <button
            onClick={() => onNav('wishlist')}
            aria-label="Wishlist"
            className="h-10 w-10 rounded-full bg-black/70 border border-white/15 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white transition-all focus:outline-none accent-hover"
          >
            <Heart size={16} fill={wishlist.length > 0 ? 'currentColor' : 'none'} />
          </button>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="h-10 w-10 rounded-full bg-black/70 border border-white/15 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white transition-all focus:outline-none accent-hover"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button
            onClick={() => setSettingsOpen(true)}
            aria-label="Settings"
            className="h-10 w-10 rounded-full bg-black/70 border border-white/15 backdrop-blur-md flex items-center justify-center text-white/70 hover:text-white transition-all focus:outline-none accent-hover"
          >
            <Cog size={16} />
          </button>
          <span className="hidden md:inline text-xs text-white/40 font-mono tabular-nums ml-1">{time}</span>
          <button
            onClick={onProfile}
            className="group relative h-10 w-10 rounded-full overflow-hidden ring-2 ring-white/20 hover:ring-white/60 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60"
          >
            <img
              src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120"
              alt="profile"
              className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </button>
        </div>
      </div>
    </header>
  );
}
