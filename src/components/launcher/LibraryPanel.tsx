import { useMemo, useState } from 'react';
import { ArrowLeft, Monitor, Gamepad2, Tv2, Clock3, Star, SlidersHorizontal } from 'lucide-react';
import { allGames, recentGames, retroGames, type Game } from '../../data';
import { GameCard } from './GameCard';
import { useApp } from '../../context/AppContext';

interface Props {
  onHover: (cover: string | null) => void;
  onLaunch: (g: Game) => void;
  onBack: () => void;
}

export function LibraryPanel({ onHover, onLaunch, onBack }: Props) {
  const [tab, setTab] = useState<'all' | 'retro'>('all');
  const [crt, setCrt] = useState(false);
  const [sortBy, setSortBy] = useState<'recent' | 'az' | 'playtime'>('recent');
  const { search } = useApp();
  const q = search.trim().toLowerCase();
  const all = q ? allGames.filter((g) => g.title.toLowerCase().includes(q)) : allGames;
  const retro = q ? retroGames.filter((g) => g.title.toLowerCase().includes(q)) : retroGames;
  const recentInstalled = useMemo(() => allGames.slice(0, 4), []);
  const favorites = useMemo(() => [allGames[0], allGames[1], allGames[6]].filter(Boolean), []);
  const progressById = useMemo(() => ({
    a1: 78,
    a2: 44,
    a3: 61,
    a4: 83,
    a5: 92,
    a6: 57,
    a7: 36,
    a8: 88,
  }), []);
  const lastPlayedLookup = useMemo(() => {
    const pairs = [...recentGames, ...allGames].map((g) => [g.title, g.lastPlayed ? new Date(g.lastPlayed).getTime() : 0]);
    return Object.fromEntries(pairs);
  }, []);
  const sortedAll = [...all].sort((left, right) => {
    if (sortBy === 'az') return left.title.localeCompare(right.title);
    if (sortBy === 'playtime') return (right.playtimeHours || 0) - (left.playtimeHours || 0);
    return (lastPlayedLookup[right.title] || 0) - (lastPlayedLookup[left.title] || 0);
  });


  return (
    <div className="min-h-screen px-12 pt-28 pb-12">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={onBack}
          data-sfx="back"
          className="mb-6 flex items-center gap-2 text-base text-white/50 hover:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded-lg px-2 py-1"
        >
          <ArrowLeft size={20} />
          <span className="font-display font-semibold">Back</span>
        </button>

        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display font-bold text-4xl text-white">Library</h2>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-full bg-white/5 border border-white/10 p-1.5">
              <button
                onClick={() => setTab('all')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-display font-semibold uppercase tracking-wider transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                  tab === 'all' ? 'bg-white text-black' : 'text-white/55 hover:text-white'
                }`}
              >
                <Monitor size={15} /> All
              </button>
              <button
                onClick={() => setTab('retro')}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-display font-semibold uppercase tracking-wider transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                  tab === 'retro' ? 'bg-white text-black' : 'text-white/55 hover:text-white'
                }`}
              >
                <Gamepad2 size={15} /> Retro
              </button>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-white/5 border border-white/10 p-1.5">
              {[
                ['recent', 'Recent'],
                ['az', 'A-Z'],
                ['playtime', 'Playtime'],
              ].map(([id, label]) => (
                <button
                  key={id}
                  onClick={() => setSortBy(id as 'recent' | 'az' | 'playtime')}
                  className={`px-4 py-2 rounded-full text-xs font-display font-semibold uppercase tracking-wider transition-all ${
                    sortBy === id ? 'bg-white text-black' : 'text-white/50 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {tab === 'all' ? (
          <div key="all" className="space-y-10 animate-slideUp">
            <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Continue playing</p>
                  <h3 className="mt-1 font-display font-bold text-2xl text-white">Recently active</h3>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-white/40">
                  <Clock3 size={14} /> Synced from recent sessions
                </div>
              </div>
              <div className="flex gap-6 overflow-x-auto no-scrollbar pb-1">
                {recentInstalled.map((g) => (
                  <GameCard
                    key={g.id}
                    game={g}
                    onHover={onHover}
                    onLaunch={onLaunch}
                    showInstalledBadge
                    progressPct={progressById[g.id as keyof typeof progressById]}
                  />
                ))}
              </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Pinned collection</p>
                  <h3 className="mt-1 font-display font-bold text-2xl text-white">Favorites</h3>
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-white/40">
                  <Star size={14} /> Quick launch
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {favorites.map((g) => (
                  <GameCard
                    key={g.id}
                    game={g}
                    onHover={onHover}
                    onLaunch={onLaunch}
                    showInstalledBadge
                    favorite
                    progressPct={progressById[g.id as keyof typeof progressById]}
                  />
                ))}
              </div>
            </section>

            <section>
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Installed library</p>
                  <h3 className="mt-1 font-display font-bold text-2xl text-white">All games</h3>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-mono text-white/45">
                  <SlidersHorizontal size={14} /> {sortedAll.length} installed
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {sortedAll.map((g) => (
                  <GameCard
                    key={g.id}
                    game={g}
                    onHover={onHover}
                    onLaunch={onLaunch}
                    showInstalledBadge
                    favorite={favorites.some((fav) => fav.id === g.id)}
                    progressPct={progressById[g.id as keyof typeof progressById]}
                  />
                ))}
              </div>
            </section>
          </div>
        ) : (
          <div key="retro" className="animate-slideUp">
            <div className="flex items-center justify-end mb-5">
              <button
                onClick={() => setCrt((v) => !v)}
                className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                  crt
                    ? 'bg-white/10 border border-white/30 text-white'
                    : 'bg-white/5 border border-white/10 text-white/50 hover:text-white'
                }`}
              >
                <Tv2 size={14} /> CRT {crt ? 'ON' : 'OFF'}
              </button>
            </div>
            <div className={`rounded-3xl p-5 ${crt ? 'crt-warp crt-bloom' : ''}`}>
              {crt && <div className="absolute inset-0 crt-scanlines opacity-40 pointer-events-none rounded-3xl" />}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {retro.map((g) => (
                  <GameCard key={g.id} game={g} onHover={onHover} onLaunch={onLaunch} retroMeta crt={crt} showInstalledBadge progressPct={64} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
