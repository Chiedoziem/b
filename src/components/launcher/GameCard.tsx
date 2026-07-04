import { useState } from 'react';
import { Play, Clock, Heart, Download, Star } from 'lucide-react';
import type { Game } from '../../data';
import { storeLabel } from '../../data';
import { StoreBadge } from './primitives';
import { useApp } from '../../context/AppContext';

interface Props {
  game: Game;
  onHover: (cover: string | null) => void;
  onLaunch: (g: Game) => void;
  size?: 'lg' | 'md';
  showStore?: boolean;
  retroMeta?: boolean;
  crt?: boolean;
  showInstalledBadge?: boolean;
  favorite?: boolean;
  progressPct?: number;
}

export function GameCard({ game, onHover, onLaunch, size = 'md', showStore, retroMeta, crt, showInstalledBadge, favorite, progressPct }: Props) {
  const [selected, setSelected] = useState(false);
  const { openDetail, isWishlisted, toggleWishlist } = useApp();
  const dims = size === 'lg' ? 'h-80 w-[30rem]' : 'h-64 w-48';
  const wished = isWishlisted(game.id);

  const handleClick = () => {
    setSelected(true);
    setTimeout(() => {
      setSelected(false);
      openDetail(game);
    }, 300);
  };

  return (
    <div
      data-game
      onMouseEnter={() => onHover(game.art ?? game.cover)}
      onMouseLeave={() => onHover(null)}
      className={`accent-ring-hover group relative ${dims} shrink-0 rounded-2xl transition-all duration-300`}
    >
      <button
        onClick={handleClick}
        className={`relative w-full h-full rounded-2xl overflow-hidden text-left bg-ink-800 focus:outline-none ${crt ? 'crt-warp' : ''}`}
      >
        {selected && (
          <span className="pointer-events-none absolute inset-0 z-20 rounded-2xl animated-select-border" />
        )}

        <img src={game.cover} alt={game.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.2) 55%, transparent 100%)' }} />
        {crt && <div className="absolute inset-0 crt-scanlines opacity-60" />}
        {showStore && <StoreBadge store={storeLabel[game.store]} />}
        {showInstalledBadge && (
          <span className="glass-pill absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold tracking-wider text-emerald-200 uppercase flex items-center gap-1.5">
            <Download size={10} /> Installed
          </span>
        )}
        {favorite && (
          <span className="absolute top-14 right-3 z-20 rounded-full bg-amber-300/90 text-black p-1.5 shadow-lg">
            <Star size={11} fill="currentColor" />
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 p-5">
          {retroMeta && game.console && (
            <div className="phosphor text-[11px] text-amber-400/90 mb-1">
              {game.console} · {game.year}
            </div>
          )}
          <h3 className={`font-display font-bold text-white ${size === 'lg' ? 'text-2xl' : 'text-base'} leading-tight`}>
            {game.title}
          </h3>
          {game.playtimeHours != null && (
            <div className="mt-1.5 flex items-center gap-1.5 text-xs text-white/55">
              <Clock size={11} /> {game.playtimeHours.toFixed(1)}h
            </div>
          )}
          {typeof progressPct === 'number' && (
            <div className="mt-2.5">
              <div className="mb-1 flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-white/45">
                <span>Progress</span>
                <span>{progressPct}%</span>
              </div>
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full rounded-full" style={{ width: String(progressPct) + '%', background: 'var(--accent)' }} />
              </div>
            </div>
          )}
          <div className="mt-2.5 flex items-center gap-3 text-white text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity">
            <span className="flex items-center gap-1.5"><Play size={13} fill="currentColor" /> Details</span>
            <span
              role="button"
              tabIndex={0}
              onClick={(e) => { e.stopPropagation(); onLaunch(game); }}
              className="ml-auto text-xs font-mono text-white/70 hover:text-white"
            >
              Quick play
            </span>
          </div>
        </div>
      </button>

      {/* Wishlist heart */}
      <button
        onClick={(e) => { e.stopPropagation(); toggleWishlist(game.id); }}
        aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        className={`absolute top-3 left-3 z-30 h-9 w-9 rounded-full flex items-center justify-center border transition-all ${
          wished
            ? 'accent-bg text-black border-transparent'
            : 'bg-black/60 backdrop-blur text-white border-white/20 opacity-0 group-hover:opacity-100 hover:bg-black/80'
        }`}
      >
        <Heart size={14} fill={wished ? 'currentColor' : 'none'} />
      </button>
    </div>
  );
}
