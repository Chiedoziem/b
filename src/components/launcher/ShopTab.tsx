import { Tag, Heart } from 'lucide-react';
import { shopDeals, indieGames, type Game } from '../../data';
import { useApp } from '../../context/AppContext';

interface Props {
  onHover: (cover: string | null) => void;
  onBuy: (g: Game) => void;
}

function DealCard({ g, onHover, onBuy }: { g: Game; onHover: (c: string | null) => void; onBuy: (g: Game) => void }) {
  const { openDetail, isWishlisted, toggleWishlist } = useApp();
  const wished = isWishlisted(g.id);
  return (
    <div
      data-game
      onMouseEnter={() => onHover(g.cover)}
      onMouseLeave={() => onHover(null)}
      className="group relative rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/25 transition-all"
    >
      <button
        onClick={() => openDetail(g)}
        className="block w-full text-left relative h-52 overflow-hidden"
      >
        <img src={g.cover} alt={g.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
        <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
        {g.discountPct ? (
          <span className="absolute top-3 left-3 rounded-lg bg-white text-black px-2 py-1 text-xs font-black">
            -{g.discountPct}%
          </span>
        ) : null}
      </button>
      <button
        onClick={(e) => { e.stopPropagation(); toggleWishlist(g.id); }}
        aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        className={`absolute top-3 right-3 z-10 h-9 w-9 rounded-full flex items-center justify-center border transition-all ${
          wished
            ? 'accent-bg text-black border-transparent'
            : 'bg-black/60 backdrop-blur text-white border-white/20 hover:bg-black/80'
        }`}
      >
        <Heart size={14} fill={wished ? 'currentColor' : 'none'} />
      </button>
      <div className="p-5">
        <h4 className="font-display font-bold text-white text-base truncate">{g.title}</h4>
        {g.developer && <p className="text-sm text-white/40 mt-0.5">{g.developer}</p>}
        <div className="mt-2.5 flex items-center gap-3">
          <span className="text-white font-display font-black text-2xl">
            {g.price === 0 ? 'FREE' : `$${g.price?.toFixed(2)}`}
          </span>
          {g.originalPrice != null && g.originalPrice !== g.price && (
            <span className="text-white/25 line-through text-sm">${g.originalPrice.toFixed(2)}</span>
          )}
        </div>
        <button
          onClick={() => onBuy(g)}
          className="mt-4 w-full rounded-xl bg-white/10 border border-white/20 py-3 text-sm font-display font-bold text-white hover:bg-white hover:text-black transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
        >
          Buy
        </button>
      </div>
    </div>
  );
}

export function ShopTab({ onHover, onBuy }: Props) {
  const { search } = useApp();
  const q = search.trim().toLowerCase();
  const deals = q ? shopDeals.filter((g) => g.title.toLowerCase().includes(q)) : shopDeals;
  const indies = q ? indieGames.filter((g) => g.title.toLowerCase().includes(q)) : indieGames;

  return (
    <div className="min-h-screen px-12 pt-28 pb-12">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display font-black text-4xl text-white mb-10">Shop</h2>

        <section>
          <div className="flex items-center gap-3 mb-6">
            <Tag className="text-white/60" size={20} />
            <h3 className="font-display font-bold text-2xl text-white">Best Prices</h3>
          </div>
          {deals.length === 0 ? (
            <p className="text-white/40 font-mono text-sm">No deals match “{search}”.</p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {deals.map((g) => <DealCard key={g.id} g={g} onHover={onHover} onBuy={onBuy} />)}
            </div>
          )}
        </section>

        <section className="mt-14">
          <div className="flex items-center gap-3 mb-6">
            <Heart className="text-white/60" size={20} fill="currentColor" />
            <h3 className="font-display font-bold text-2xl text-white">Indie</h3>
          </div>
          {indies.length === 0 ? (
            <p className="text-white/40 font-mono text-sm">No indies match “{search}”.</p>
          ) : (
            <div className="rounded-3xl border border-white/10 p-6">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {indies.map((g) => <DealCard key={g.id} g={g} onHover={onHover} onBuy={onBuy} />)}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
