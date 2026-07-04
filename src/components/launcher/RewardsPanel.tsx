import { Gift, Sparkles, Trophy, Zap, X } from 'lucide-react';

interface Reward {
  id: string;
  title: string;
  desc: string;
  cost: number;
  icon: 'gift' | 'trophy' | 'spark' | 'zap';
  tag?: string;
}

const rewards: Reward[] = [
  { id: 'r1', title: 'Steam $10 Gift Card',     desc: 'Redeemable on any Steam purchase',         cost: 9500,  icon: 'gift',   tag: 'Popular' },
  { id: 'r2', title: 'Alpha Pro · 1 Month',     desc: 'Cloud saves, themes, early features',      cost: 4500,  icon: 'spark' },
  { id: 'r3', title: 'Dynamic Wallpaper Pack',  desc: '12 animated launcher wallpapers',          cost: 1200,  icon: 'zap' },
  { id: 'r4', title: 'Controller Skin · Neon',  desc: 'DualSense / Xbox / Switch Pro',            cost: 6800,  icon: 'trophy' },
  { id: 'r5', title: 'Profile Frame · Aurora',  desc: 'Animated frame for your avatar',           cost: 800,   icon: 'spark' },
  { id: 'r6', title: 'Mystery Game Key',        desc: 'Random AAA title delivered instantly',     cost: 12000, icon: 'gift',   tag: 'Hot' },
];

const iconMap = { gift: Gift, trophy: Trophy, spark: Sparkles, zap: Zap };

interface Props {
  open: boolean;
  onClose: () => void;
  alphaPoints: number;
  onRedeem: (r: Reward) => void;
}

export function RewardsPanel({ open, onClose, alphaPoints, onRedeem }: Props) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
      <div className="absolute inset-0 frost-glass animate-fadeIn" data-sfx="back" onClick={onClose} />
      <div className="relative w-full max-w-4xl max-h-[85vh] overflow-y-auto rounded-3xl frost-glass border border-white/15 p-8 animate-modalEnter">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Trophy size={16} style={{ color: 'var(--accent)' }} />
              <span className="text-[10px] font-mono uppercase tracking-widest" style={{ color: 'var(--accent)' }}>Prize Vault</span>
            </div>
            <h2 className="font-display font-black text-4xl text-white">Rewards</h2>
            <p className="text-sm text-white/50 mt-1">Spend Alpha Points on perks, keys, and cosmetics.</p>
          </div>
          <div className="flex items-center gap-3">
            <div
              className="rounded-2xl px-5 py-3 border"
              style={{ background: 'color-mix(in oklab, var(--accent) 18%, transparent)', borderColor: 'var(--accent)' }}
            >
              <div className="text-[10px] font-mono uppercase tracking-widest text-white/60">Balance</div>
              <div className="font-display font-black text-2xl text-white tabular-nums">{alphaPoints.toLocaleString()}</div>
            </div>
            <button
              onClick={onClose}
              data-sfx="back"
              aria-label="Close rewards"
              className="accent-hover h-10 w-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white/70 transition-all"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {rewards.map((r) => {
            const Icon = iconMap[r.icon];
            const affordable = alphaPoints >= r.cost;
            return (
              <div
                key={r.id}
                className="group relative rounded-2xl border border-white/10 bg-white/5 p-5 transition-all hover:border-white/30"
                data-game={r.id}
              >
                {r.tag && (
                  <span
                    className="absolute top-3 right-3 rounded-full px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest text-black"
                    style={{ background: 'var(--accent)' }}
                  >
                    {r.tag}
                  </span>
                )}
                <div
                  className="h-12 w-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: 'color-mix(in oklab, var(--accent) 22%, transparent)', color: 'var(--accent)' }}
                >
                  <Icon size={22} />
                </div>
                <h3 className="font-display font-bold text-lg text-white leading-tight">{r.title}</h3>
                <p className="text-xs text-white/50 mt-1 mb-5">{r.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-white/70 tabular-nums">{r.cost.toLocaleString()} pts</span>
                  <button
                    onClick={() => onRedeem(r)}
                    disabled={!affordable}
                    className="accent-hover rounded-xl border border-white/15 px-4 py-2 text-xs font-display font-bold uppercase tracking-wider text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    {affordable ? 'Redeem' : 'Locked'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
