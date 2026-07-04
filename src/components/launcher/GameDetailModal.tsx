import { useState } from 'react';
import { X, Play, Heart, ShoppingCart, Star, Info, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { storeLabel } from '../../data';
import { CheckoutModal } from './CheckoutModal';

interface Props {
  onLaunch: (g: { id: string; title: string }) => void;
}

type Tab = 'overview' | 'ratings';

// Deterministic pseudo-random from string
function seeded(str: string, min: number, max: number) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0;
  return min + (h % 1000) / 1000 * (max - min);
}

const RATING_SOURCES = ['Metacritic', 'IGN', 'GameSpot', 'OpenCritic', 'User Score'];

export function GameDetailModal({ onLaunch }: Props) {
  const { detailGame, closeDetail, isWishlisted, toggleWishlist } = useApp();
  const [tab, setTab] = useState<Tab>('overview');
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  if (!detailGame) return null;

  const g = detailGame;
  const isOwned = g.owned || g.playtimeHours != null;
  const price = g.price ?? g.originalPrice ?? 29.99;
  const wishlisted = isWishlisted(g.id);

  // Deterministic mock ratings
  const overall = Math.round(seeded(g.id + 'overall', 68, 96));
  const ratings = RATING_SOURCES.map((src) => ({
    source: src,
    score: Math.round(seeded(g.id + src, 62, 98)),
  }));
  const stars = +(overall / 20).toFixed(1); // /5

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md animate-fadeIn" onClick={closeDetail} />
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-black/95 border border-white/15 shadow-card animate-modalEnter">
        {/* Hero */}
        <div className="relative h-72 overflow-hidden rounded-t-3xl">
          <img src={g.art ?? g.cover} alt={g.title} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
          <button
            onClick={closeDetail}
            className="accent-hover absolute top-4 right-4 h-10 w-10 rounded-full bg-black/60 border border-white/20 backdrop-blur flex items-center justify-center text-white/70 hover:text-white"
          >
            <X size={18} />
          </button>
          <div className="absolute bottom-6 left-8 right-8">
            <p className="text-xs font-mono uppercase tracking-widest text-white/50 mb-2">
              {g.genre ?? 'Action RPG'}{g.developer ? ` · ${g.developer}` : ''}
            </p>
            <h2 className="font-display font-black text-5xl text-white drop-shadow-lg leading-none">{g.title}</h2>
          </div>
        </div>

        <div className="p-8 space-y-6">
          {/* Actions */}
          <div className="flex items-center gap-3 flex-wrap">
            {isOwned ? (
              <button
                onClick={() => { onLaunch(g); closeDetail(); }}
                className="resume-btn flex items-center gap-2 rounded-2xl bg-white text-black px-7 py-3.5 font-display font-bold text-lg"
              >
                <Play size={18} fill="currentColor" /> Play
              </button>
            ) : (
              <button
                onClick={() => setCheckoutOpen(true)}
                className="resume-btn flex items-center gap-2 rounded-2xl bg-white text-black px-7 py-3.5 font-display font-bold text-lg"
              >
                <ShoppingCart size={18} /> Buy ${price.toFixed(2)}
              </button>
            )}
            <button
              onClick={() => toggleWishlist(g.id)}
              className={`accent-hover flex items-center gap-2 rounded-2xl border px-5 py-3.5 font-display font-semibold transition-all ${
                wishlisted
                  ? 'accent-bg text-black border-transparent'
                  : 'bg-white/5 border-white/15 text-white'
              }`}
            >
              <Heart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
              {wishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
            <div className="ml-auto flex items-center gap-4 text-sm text-white/50">
              {g.playtimeHours != null && (
                <span className="flex items-center gap-1.5"><Clock size={13} /> {g.playtimeHours.toFixed(1)}h played</span>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-2 border-b border-white/10">
            {([
              { id: 'overview', label: 'Overview', icon: Info },
              { id: 'ratings',  label: 'Ratings',  icon: Star },
            ] as { id: Tab; label: string; icon: typeof Info }[]).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`relative flex items-center gap-2 px-4 py-3 text-sm font-display font-bold transition-colors focus:outline-none ${
                  tab === id ? 'text-white' : 'text-white/40 hover:text-white/80'
                }`}
              >
                <Icon size={14} /> {label}
                {tab === id && (
                  <span
                    className="absolute inset-x-2 -bottom-px h-[2px] rounded-full"
                    style={{ background: 'var(--accent)' }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          {tab === 'overview' && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Playtime',    value: g.playtimeHours ? `${g.playtimeHours.toFixed(1)}h` : '—' },
                { label: 'Last played', value: g.lastPlayed ? new Date(g.lastPlayed).toLocaleDateString() : '—' },
                { label: 'Store',       value: storeLabel[g.store] },
                { label: 'Year',        value: g.year ? String(g.year) : '2024' },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl bg-white/[0.04] border border-white/10 p-4">
                  <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">{s.label}</p>
                  <p className="mt-1.5 font-display font-bold text-white text-lg">{s.value}</p>
                </div>
              ))}
            </div>
          )}

          {tab === 'ratings' && (
            <section>
              <div className="flex items-center gap-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5 mb-4">
                <div className="text-center">
                  <div className="font-display font-black text-5xl accent-text leading-none">{overall}</div>
                  <div className="mt-1 text-[10px] font-mono uppercase tracking-widest text-white/40">Overall</div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1 mb-1">
                    {Array.from({ length: 5 }).map((_, i) => {
                      const filled = i < Math.floor(stars);
                      const half = !filled && i < stars;
                      return (
                        <Star
                          key={i}
                          size={20}
                          className={filled || half ? 'accent-text' : 'text-white/15'}
                          fill={filled ? 'currentColor' : 'none'}
                        />
                      );
                    })}
                    <span className="ml-2 text-white font-display font-bold">{stars} / 5</span>
                  </div>
                  <p className="text-xs text-white/50">Aggregated from {ratings.length} critic and community sources.</p>
                </div>
              </div>
              <div className="rounded-2xl border border-white/10 overflow-hidden">
                {ratings.map((r) => (
                  <div key={r.source} className="flex items-center gap-4 px-5 py-3 border-b border-white/5 last:border-0">
                    <span className="w-32 font-display font-semibold text-white">{r.source}</span>
                    <div className="relative flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full"
                        style={{ width: `${r.score}%`, background: 'var(--accent)' }}
                      />
                    </div>
                    <span className="font-mono text-white/80 w-10 text-right">{r.score}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>
      </div>

      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        title={g.title}
        price={price}
        cover={g.cover}
      />
    </div>
  );
}
