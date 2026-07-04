import { useEffect, useState } from 'react';
import {
  Home, FolderOpen, ShoppingBag, Mic, Video, Settings, X, Gamepad2,
  MicOff, Headphones, Users,
} from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
  onNav: (t: 'home' | 'media' | 'shop' | 'friends' | 'settings') => void;
}

interface Friend { name: string; status: 'online' | 'idle' | 'dnd'; channel?: string; }

const friends: Friend[] = [
  { name: 'kxrn', status: 'online', channel: 'Party Chat' },
  { name: 'v0id', status: 'online', channel: 'Party Chat' },
  { name: 'n3on', status: 'idle' },
  { name: 'blaze', status: 'dnd', channel: 'Raid Squad' },
];

const statusColor: Record<Friend['status'], string> = {
  online: 'bg-emerald-400',
  idle: 'bg-amber-400',
  dnd: 'bg-red-500',
};

function ControllerBlueprint() {
  return (
    <svg viewBox="0 0 240 140" className="w-full h-full" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2">
      <rect x="10" y="30" width="220" height="80" rx="14" opacity="0.6" />
      <rect x="20" y="40" width="60" height="60" rx="6" opacity="0.4" />
      <rect x="160" y="40" width="60" height="60" rx="6" opacity="0.4" />
      <circle cx="35" cy="55" r="4" /><circle cx="35" cy="85" r="4" />
      <circle cx="50" cy="70" r="4" /><circle cx="20" cy="70" r="4" />
      <circle cx="190" cy="70" r="10" opacity="0.6" />
      <circle cx="190" cy="70" r="4" fill="rgba(255,255,255,0.4)" />
    </svg>
  );
}

export function QuickAccessOverlay({ open, onClose, onNav }: Props) {
  const [muted, setMuted] = useState(false);
  const [hotplug, setHotplug] = useState(false);

  useEffect(() => {
    if (!open) return;
    setHotplug(false);
    const t = setTimeout(() => setHotplug(true), 900);
    const h = setTimeout(() => setHotplug(false), 4200);
    return () => { clearTimeout(t); clearTimeout(h); };
  }, [open]);

  if (!open) return null;

  const actions = [
    { icon: Home, label: 'Home', fn: () => { onNav('home'); onClose(); } },
    { icon: FolderOpen, label: 'Library', fn: () => { onNav('home'); onClose(); } },
    { icon: ShoppingBag, label: 'Shop', fn: () => { onNav('shop'); onClose(); } },
    { icon: Mic, label: 'Discord', fn: () => {} },
    { icon: Video, label: 'Record', fn: () => {} },
    { icon: Settings, label: 'Settings', fn: () => { setHotplug(true); onNav('settings'); onClose(); } },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-6 pb-16">

      <div className="absolute inset-0 frost-glass animate-fadeIn" onClick={onClose} />

      <div className="relative flex flex-col items-center gap-3 animate-floatUp">
        {hotplug && (
          <div className="absolute -top-44 right-0 w-80 h-44 frost-glass rounded-2xl border border-white/20 p-4 animate-slideInRight">
            <div className="flex items-center gap-2 mb-1">
              <Gamepad2 size={14} className="text-white/60" />
              <span className="text-[10px] font-mono text-white/50 uppercase tracking-widest">Controller Detected</span>
            </div>
            <ControllerBlueprint />
          </div>
        )}

        <div className="w-full max-w-2xl rounded-2xl frost-glass border border-white/10 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Users size={14} className="text-white/50" />
              <span className="text-xs font-display font-semibold text-white uppercase tracking-wider">Friends</span>
            </div>
            <button
              onClick={() => setMuted((m) => !m)}
              className="flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10px] font-mono text-white/60 hover:text-white"
            >
              {muted ? <MicOff size={12} className="text-red-400" /> : <Headphones size={12} className="text-white/60" />}
              {muted ? 'MUTED' : 'LIVE'}
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {friends.map((f) => (
              <div key={f.name} className="flex items-center gap-2 rounded-lg bg-white/5 border border-white/5 px-3 py-2">
                <span className={`h-2 w-2 rounded-full ${statusColor[f.status]}`} />
                <div className="min-w-0">
                  <div className="text-xs font-mono text-white truncate">{f.name}</div>
                  {f.channel && <div className="text-[9px] text-white/30 truncate">{f.channel}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center gap-3 rounded-3xl frost-glass border border-white/15 p-3">
          {actions.map((a) => (
            <button
              key={a.label}
              onClick={a.fn}
              className="group flex flex-col items-center gap-1.5 rounded-2xl px-5 py-3 hover:bg-white/10 transition-all"
            >
              <a.icon size={26} className="text-white/70 group-hover:text-white group-hover:scale-110 transition-all" />
              <span className="text-[10px] font-mono uppercase tracking-wider text-white/40 group-hover:text-white">
                {a.label}
              </span>
            </button>
          ))}
          <button
            onClick={onClose}
            className="ml-2 flex flex-col items-center gap-1.5 rounded-2xl px-4 py-3 hover:bg-white/10 transition-all"
          >
            <X size={26} className="text-white/50" />
            <span className="text-[10px] font-mono uppercase tracking-wider text-white/30">Close</span>
          </button>
        </div>
      </div>
    </div>
  );
}
