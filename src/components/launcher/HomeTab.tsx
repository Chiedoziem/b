import { Play, Gift, BookOpen } from 'lucide-react';
import { jumpBackIn, recentGames, type Game } from '../../data';
import { GameCard } from './GameCard';
import { DustParticles } from './primitives';
import { useApp } from '../../context/AppContext';

interface Props {
  onHover: (cover: string | null) => void;
  onLaunch: (g: Game) => void;
  onLibrary: () => void;
  onVault: () => void;
  alphaPoints: number;
}

export function HomeTab({ onHover, onLaunch, onLibrary, onVault, alphaPoints }: Props) {
  const { search } = useApp();
  const q = search.trim().toLowerCase();
  const recent = q ? recentGames.filter((g) => g.title.toLowerCase().includes(q)) : recentGames;
  const jbi = jumpBackIn;

  return (
    <div className="min-h-screen flex flex-col items-center px-12 pt-28 pb-12">
      {/* Hero card */}
      <div
        data-game
        onMouseEnter={() => onHover(jbi.art ?? jbi.cover)}
        onMouseLeave={() => onHover(null)}
        className="accent-ring-hover relative w-full max-w-5xl h-[28rem] rounded-3xl overflow-hidden border border-white/15 shadow-card group"
      >
        <img src={jbi.cover} alt={jbi.title} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
        <DustParticles />

        <div className="absolute bottom-10 left-10 right-10">
          <h2 className="font-display font-black text-6xl text-white drop-shadow-lg leading-none">{jbi.title}</h2>
          <div className="mt-6 flex items-center gap-5">
            <button
              onClick={() => onLaunch(jbi)}
              className="resume-btn flex items-center gap-3 rounded-2xl bg-white text-black px-10 py-4 font-display font-bold text-xl transition-all focus:outline-none"
            >
              <Play size={22} fill="currentColor" /> Resume
            </button>
            <span className="text-base text-white/50 font-mono">{jbi.playtimeHours}h</span>
          </div>
        </div>
      </div>

      {/* Recently Played */}
      <div className="mt-12 w-full max-w-5xl">
        <p className="text-xs font-mono uppercase tracking-widest text-white/30 mb-5">Recently Played</p>
        <div className="flex gap-6 overflow-x-auto no-scrollbar pb-3">
          {recent.map((g) => (
            <GameCard key={g.id} game={g} onHover={onHover} onLaunch={onLaunch} />
          ))}
        </div>
      </div>

      {/* Action buttons */}
      <div className="mt-12 flex items-center justify-center gap-5">
        <button
          onClick={onLibrary}
          className="accent-hover flex items-center gap-3 rounded-2xl bg-white/8 border border-white/15 px-9 py-5 transition-all focus:outline-none"
        >
          <BookOpen size={22} className="text-white/70" />
          <span className="font-display font-bold text-lg text-white">Library</span>
        </button>
        <button
          onClick={onVault}
          className="accent-hover flex items-center gap-3 rounded-2xl bg-white/8 border border-white/15 px-9 py-5 transition-all focus:outline-none"
        >
          <Gift size={22} className="text-white/70" />
          <span className="font-display font-bold text-lg text-white">Rewards</span>
          <span className="ml-1 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-white/60">
            {alphaPoints.toLocaleString()}
          </span>
        </button>

      </div>
    </div>
  );
}
