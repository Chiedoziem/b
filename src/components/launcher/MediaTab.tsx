import { useEffect, useState, type ReactNode } from 'react';
import { Play, Volume2, FolderOpen } from 'lucide-react';
import type { Game } from '../../data';

interface Props {
  onHover: (cover: string | null) => void;
  onLaunch: (g: Game) => void;
  onAllApps: () => void;
}

type ServiceId =
  | 'netflix' | 'prime' | 'disney' | 'plex'
  | 'hbo' | 'appletv' | 'hulu' | 'paramount' | 'peacock'
  | 'spotify' | 'twitch' | 'crunchyroll';

// --- Logo renderers ---
// For services in simple-icons CDN we use the SVG and tint via CSS filter.
// For services missing from simple-icons (Disney+, Prime Video, Hulu, Peacock)
// we inline brand-faithful wordmarks/marks.
const cdn = (slug: string) => `https://cdn.simpleicons.org/${slug}/ffffff`;

const DisneyPlusLogo = () => (
  <svg viewBox="0 0 200 60" className="w-full h-full">
    <text x="100" y="42" textAnchor="middle" fill="#fff"
      style={{ fontFamily: 'Georgia, serif', fontWeight: 700, fontStyle: 'italic', fontSize: 38, letterSpacing: '-1px' }}>
      Disney
    </text>
    <text x="172" y="30" fill="#fff" style={{ fontFamily: 'system-ui, sans-serif', fontWeight: 900, fontSize: 22 }}>+</text>
  </svg>
);

const PrimeVideoLogo = () => (
  <svg viewBox="0 0 240 80" className="w-full h-full">
    <text x="120" y="40" textAnchor="middle" fill="#fff"
      style={{ fontFamily: 'system-ui, sans-serif', fontWeight: 800, fontSize: 30, letterSpacing: '-0.5px' }}>
      prime video
    </text>
    <path d="M 40 56 Q 120 78 200 56" stroke="#00A8E1" strokeWidth="4" fill="none" strokeLinecap="round" />
    <path d="M 195 50 L 204 56 L 196 62" stroke="#00A8E1" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const HuluLogo = () => (
  <svg viewBox="0 0 200 80" className="w-full h-full">
    <text x="100" y="58" textAnchor="middle" fill="#1CE783"
      style={{ fontFamily: 'system-ui, sans-serif', fontWeight: 900, fontSize: 56, letterSpacing: '-2px' }}>
      hulu
    </text>
  </svg>
);

const PeacockLogo = () => (
  <svg viewBox="0 0 220 80" className="w-full h-full">
    <g transform="translate(40 40)">
      <circle r="6" fill="#fff" />
      {['#FFC107','#FF9800','#F44336','#E91E63','#9C27B0','#3F51B5','#00BCD4'].map((c, i) => {
        const a = (-90 + i * 22) * Math.PI / 180;
        return <circle key={i} cx={Math.cos(a) * 20} cy={Math.sin(a) * 20} r="6" fill={c} />;
      })}
    </g>
    <text x="80" y="52" fill="#fff"
      style={{ fontFamily: 'system-ui, sans-serif', fontWeight: 800, fontSize: 30 }}>
      peacock
    </text>
  </svg>
);

interface ServiceDef {
  id: ServiceId;
  label: string;
  bg: string;
  brand: string;
  logo: ReactNode;
}

const streamingServices: ServiceDef[] = [
  { id: 'disney',      label: 'Disney+',     bg: 'linear-gradient(135deg, #040d2e, #0a1855)', brand: '1a3fa6', logo: <DisneyPlusLogo /> },
  { id: 'netflix',     label: 'Netflix',     bg: 'linear-gradient(135deg, #1a0000, #2d0000)', brand: 'E50914', logo: <img src={cdn('netflix')} alt="" className="w-full h-full object-contain" /> },
  { id: 'prime',       label: 'Prime Video', bg: 'linear-gradient(135deg, #00111a, #001e2e)', brand: '00A8E1', logo: <PrimeVideoLogo /> },
  { id: 'hbo',         label: 'Max',         bg: 'linear-gradient(135deg, #0a0033, #1f0066)', brand: '7B2BFF', logo: <img src={cdn('max')} alt="" className="w-full h-full object-contain" /> },
  { id: 'appletv',     label: 'Apple TV+',   bg: 'linear-gradient(135deg, #0a0a0a, #1f1f1f)', brand: 'ffffff', logo: <img src={cdn('appletv')} alt="" className="w-full h-full object-contain" /> },
  { id: 'hulu',        label: 'Hulu',        bg: 'linear-gradient(135deg, #001f10, #013220)', brand: '1CE783', logo: <HuluLogo /> },
  { id: 'paramount',   label: 'Paramount+',  bg: 'linear-gradient(135deg, #001a4d, #003399)', brand: '0064FF', logo: <img src={cdn('paramountplus')} alt="" className="w-full h-full object-contain" /> },
  { id: 'peacock',     label: 'Peacock',     bg: 'linear-gradient(135deg, #0a0a0a, #2a0a2a)', brand: 'F69C00', logo: <PeacockLogo /> },
  { id: 'crunchyroll', label: 'Crunchyroll', bg: 'linear-gradient(135deg, #1a0a00, #331400)', brand: 'F47521', logo: <img src={cdn('crunchyroll')} alt="" className="w-full h-full object-contain" /> },
  { id: 'spotify',     label: 'Spotify',     bg: 'linear-gradient(135deg, #001a0d, #003d1f)', brand: '1DB954', logo: <img src={cdn('spotify')} alt="" className="w-full h-full object-contain" /> },
  { id: 'twitch',      label: 'Twitch',      bg: 'linear-gradient(135deg, #1a0033, #38146b)', brand: '9146FF', logo: <img src={cdn('twitch')} alt="" className="w-full h-full object-contain" /> },
  { id: 'plex',        label: 'Plex',        bg: 'linear-gradient(135deg, #1a1500, #332a00)', brand: 'E5A00D', logo: <img src={cdn('plex')} alt="" className="w-full h-full object-contain" /> },
];

function DolbyVisualizer() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setShow(true), 800);
    const h = setTimeout(() => setShow(false), 3800);
    return () => { clearTimeout(t); clearTimeout(h); };
  }, []);
  if (!show) return null;
  return (
    <div className="absolute top-28 right-10 z-30 flex items-center gap-3 rounded-2xl frost-glass border border-white/15 px-5 py-3 animate-slideInRight">
      <Volume2 size={18} className="text-white/60" />
      <div className="flex items-end gap-0.5 h-6">
        {Array.from({ length: 9 }).map((_, i) => (
          <span key={i} className="w-1 rounded-full bg-white/60 animate-waveBar"
            style={{ height: '100%', animationDelay: `${i * 0.08}s` }} />
        ))}
      </div>
      <span className="text-xs text-white/50 tracking-wide font-mono">DOLBY · 4K HDR</span>
    </div>
  );
}

function StreamingCard({ svc, onLaunch }: { svc: ServiceDef; onLaunch: (g: Game) => void }) {
  const [hover, setHover] = useState(false);
  return (
    <button
      data-game={svc.id}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={() => setHover(false)}
      onClick={() => onLaunch({ id: svc.id, title: svc.label, cover: '', store: 'steam' })}
      className="group relative h-40 w-64 shrink-0 rounded-2xl overflow-hidden border-4 border-white/25 hover:border-white/70 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-white/70"
      style={{ background: svc.bg, boxShadow: 'inset 0 0 0 2px rgba(255,255,255,0.08)' }}
    >
      {/* Hover glow tinted with brand color */}
      <div
        className="absolute inset-0 transition-opacity duration-500 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 50% 50%, #${svc.brand}55, transparent 70%)`,
          opacity: hover ? 1 : 0,
        }}
      />
      {/* Centered brand logo */}
      <div className="relative z-10 w-full h-full p-7 flex items-center justify-center drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
        {svc.logo}
      </div>
      <span
        className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-full bg-black/70 backdrop-blur text-xs font-semibold text-white transition-opacity duration-300"
        style={{ opacity: hover ? 1 : 0 }}
      >
        {svc.label}
      </span>
    </button>
  );
}

export function MediaTab({ onLaunch, onAllApps }: Props) {
  return (
    <div className="min-h-screen px-12 pt-28 pb-12">
      <div className="max-w-5xl mx-auto">
        <DolbyVisualizer />

        {/* YouTube hero card */}
        <div
          className="relative w-full h-[26rem] rounded-3xl overflow-hidden border border-white/10"
          style={{
            background:
              'radial-gradient(circle at 70% 50%, #5a0000 0%, #1a0000 55%, #050000 100%)',
          }}
        >
          {/* Giant faded YouTube mark */}
          <svg viewBox="0 0 90 63" className="absolute -right-10 top-1/2 -translate-y-1/2 w-[34rem] opacity-80 drop-shadow-[0_10px_40px_rgba(255,0,0,0.45)]">
            <path fill="#FF0000" d="M87.15 9.9C86.1 6 83 3 79 2 72 0 45 0 45 0S18 0 11 2C7 3 3.9 6 2.85 9.9 1 16.7 1 31.5 1 31.5s0 14.8 1.85 21.6C3.9 57 7 60 11 61c7 2 34 2 34 2s27 0 34-2c4-1 7.1-4 8.15-7.9C89 46.3 89 31.5 89 31.5s0-14.8-1.85-21.6z"/>
            <polygon fill="#fff" points="36,45 59,31.5 36,18"/>
          </svg>
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 55%, rgba(0,0,0,0.1) 100%)'
          }} />

          <div className="relative z-10 h-full flex flex-col justify-end p-10">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-2.5 rounded-full bg-black/50 backdrop-blur border border-white/15 px-4 py-2">
                <svg viewBox="0 0 90 63" className="w-6 h-auto">
                  <path fill="#FF0000" d="M87.15 9.9C86.1 6 83 3 79 2 72 0 45 0 45 0S18 0 11 2C7 3 3.9 6 2.85 9.9 1 16.7 1 31.5 1 31.5s0 14.8 1.85 21.6C3.9 57 7 60 11 61c7 2 34 2 34 2s27 0 34-2c4-1 7.1-4 8.15-7.9C89 46.3 89 31.5 89 31.5s0-14.8-1.85-21.6z"/>
                  <polygon fill="white" points="36,45 59,31.5 36,18"/>
                </svg>
                <span className="text-sm font-bold text-white tracking-wide">YouTube</span>
              </div>
            </div>

            <h2 className="font-display font-black text-5xl text-white mb-6 drop-shadow-lg">YouTube</h2>

            <button
              onClick={() => onLaunch({ id: 'yt', title: 'YouTube', cover: '', store: 'steam' })}
              className="flex items-center gap-3 w-fit rounded-2xl px-8 py-4 font-display font-bold text-lg text-white transition-all hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              style={{ background: '#FF0000' }}
            >
              <Play size={20} fill="white" /> Open
            </button>
          </div>
        </div>

        {/* Streaming apps */}
        <div className="mt-12">
          <p className="text-xs font-mono uppercase tracking-widest text-white/30 mb-5">Streaming</p>
          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-3">
            {streamingServices.map((svc) => (
              <StreamingCard key={svc.id} svc={svc} onLaunch={onLaunch} />
            ))}
          </div>
        </div>

        <div className="mt-10">
          <button
            onClick={onAllApps}
            className="flex items-center gap-3 rounded-2xl bg-white/5 border border-white/10 px-7 py-5 hover:border-white/25 hover:bg-white/8 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
          >
            <FolderOpen className="text-white/50" size={22} />
            <span className="font-display font-semibold text-lg text-white">All Apps</span>
          </button>
        </div>
      </div>
    </div>
  );
}
