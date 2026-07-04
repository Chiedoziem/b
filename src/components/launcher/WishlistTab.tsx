import { Heart, Trash2 } from 'lucide-react';
import { allGames, shopDeals, indieGames, type Game } from '../../data';
import { useApp } from '../../context/AppContext';

interface Props {
  onHover: (cover: string | null) => void;
  onBuy: (g: Game) => void;
}

const ALL_BY_ID = new Map<string, Game>();
[...allGames, ...shopDeals, ...indieGames].forEach((g) => {
  if (!ALL_BY_ID.has(g.id)) ALL_BY_ID.set(g.id, g);
});
// Also dedupe by title so wishlisting a Shop card surfaces it here even
// if the user is browsing later as a Library entry.
const ALL_BY_TITLE = new Map<string, Game>();
[...allGames, ...shopDeals, ...indieGames].forEach((g) => {
  if (!ALL_BY_TITLE.has(g.title)) ALL_BY_TITLE.set(g.title, g);
});

export function WishlistTab({ onHover, onBuy }: Props) {
  const { wishlist, toggleWishlist, openDetail, search } = useApp();
  const q = search.trim().toLowerCase();
  const items = wishlist
    .map((id) => ALL_BY_ID.get(id))
    .filter((g): g is Game => Boolean(g))
    .filter((g) => (q ? g.title.toLowerCase().includes(q) : true));

  return (
    <div className="min-h-screen px-12 pt-28 pb-12">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-display font-black text-4xl text-white flex items-center gap-3">
            <Heart className="accent-text" size={28} fill="currentColor" /> Wishlist
          </h2>
          <span className="text-sm font-mono text-white/40">{items.length} games</span>
        </div>

        {items.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-white/15 p-16 text-center">
            <Heart size={32} className="mx-auto text-white/30 mb-4" />
            <p className="font-display font-bold text-white text-lg">Nothing wishlisted yet</p>
            <p className="text-sm text-white/40 mt-2">Tap the heart on any game in the Shop to save it for later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((g) => (
              <div
                key={g.id}
                data-game
                onMouseEnter={() => onHover(g.cover)}
                onMouseLeave={() => onHover(null)}
                className="flex items-center gap-4 rounded-2xl bg-white/[0.04] border border-white/10 p-4 hover:border-white/30 transition-all"
              >
                <button onClick={() => openDetail(g)} className="shrink-0 h-24 w-20 rounded-xl overflow-hidden">
                  <img src={g.cover} alt={g.title} className="h-full w-full object-cover" />
                </button>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-bold text-white truncate">{g.title}</h3>
                  {g.developer && <p className="text-xs text-white/40">{g.developer}</p>}
                  <div className="mt-2 flex items-center gap-3">
                    {g.price != null && (
                      <span className="font-display font-bold text-white">${g.price.toFixed(2)}</span>
                    )}
                    {g.discountPct ? (
                      <span className="text-[10px] font-mono accent-text uppercase tracking-widest">−{g.discountPct}%</span>
                    ) : null}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {g.price != null && (
                    <button
                      onClick={() => onBuy(g)}
                      className="rounded-xl bg-white text-black px-4 py-2 text-sm font-display font-bold hover:scale-105 transition-all"
                    >
                      Buy
                    </button>
                  )}
                  <button
                    onClick={() => toggleWishlist(g.id)}
                    className="h-9 w-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
