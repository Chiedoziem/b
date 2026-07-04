import { X, Keyboard } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
}

const SHORTCUTS: { keys: string[]; label: string }[] = [
  { keys: ['1'], label: 'Home' },
  { keys: ['2'], label: 'Friends' },
  { keys: ['3'], label: 'Media' },
  { keys: ['4'], label: 'Shop' },
  { keys: ['5'], label: 'Wishlist' },
  { keys: ['←', '→'], label: 'Cycle tabs' },
  { keys: ['Enter'], label: 'Select focused item' },
  { keys: ['Tab'], label: 'Move focus' },
  { keys: ['Hold Q'], label: 'Quick access menu' },
  { keys: ['S'], label: 'Open settings' },
  { keys: ['L'], label: 'Open library' },
  { keys: ['M'], label: 'Mute / unmute sounds' },
  { keys: ['?'], label: 'Toggle this help' },
  { keys: ['Esc'], label: 'Close modals' },
];

export function ShortcutsOverlay({ open, onClose }: Props) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[55] flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fadeIn" onClick={onClose} />
      <div className="relative w-full max-w-lg frost-glass border border-white/20 rounded-3xl p-6 animate-floatUp">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Keyboard size={16} className="text-white/70" />
            <h2 className="font-display font-bold text-lg text-white">Keyboard shortcuts</h2>
          </div>
          <button onClick={onClose} className="p-2 text-white/50 hover:text-white" aria-label="Close shortcuts">
            <X size={16} />
          </button>
        </div>
        <ul className="space-y-2">
          {SHORTCUTS.map((s) => (
            <li key={s.label} className="flex items-center justify-between rounded-lg bg-white/5 border border-white/10 px-3 py-2">
              <span className="text-sm text-white/85">{s.label}</span>
              <span className="flex items-center gap-1">
                {s.keys.map((k) => (
                  <kbd
                    key={k}
                    className="px-2 py-0.5 rounded-md bg-black/60 border border-white/20 text-[11px] font-mono text-white"
                  >
                    {k}
                  </kbd>
                ))}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[11px] font-mono uppercase tracking-widest text-white/40 text-center">
          Press ? anytime to reopen
        </p>
      </div>
    </div>
  );
}
