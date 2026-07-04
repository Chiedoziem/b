import { useState } from 'react';
import { X, UserPlus, Settings } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
  onSettings?: () => void;
}

const users = [
  { name: 'Alpha', pin: '0000', avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120' },
  { name: 'Player 2', pin: '1234', avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=120' },
];

export function ProfileGateway({ open, onClose, onSettings }: Props) {
  const [selected, setSelected] = useState<string | null>(null);
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  if (!open) return null;

  const submit = () => {
    const u = users.find((x) => x.name === selected);
    if (u && pin === u.pin) {
      onClose();
      setSelected(null);
      setPin('');
      setError(false);
    } else {
      setError(true);
      setPin('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md animate-fadeIn" onClick={onClose} />
      <div className="relative w-full max-w-md rounded-3xl bg-black/90 border border-white/15 p-8 shadow-card animate-modalEnter">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-bold text-xl text-white">Switch Profile</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onSettings?.();
              }}
              className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-white/50 hover:text-white hover:border-white/30 transition-all text-sm font-display font-semibold"
            >
              <Settings size={15} /> Settings
            </button>
            <button onClick={onClose} data-sfx="back" className="p-2 text-white/30 hover:text-white transition-colors">
              <X size={18} />
            </button>
          </div>
        </div>

        {!selected ? (
          <div className="grid grid-cols-2 gap-4">
            {users.map((u) => (
              <button
                key={u.name}
                onClick={() => { setSelected(u.name); setError(false); }}
                className="group flex flex-col items-center gap-3 rounded-2xl bg-white/5 border border-white/10 p-5 hover:border-white/30 transition-all"
              >
                <img src={u.avatar} alt={u.name} className="h-20 w-20 rounded-full object-cover ring-2 ring-white/10 group-hover:ring-white/40 transition-all" />
                <span className="font-display font-semibold text-white">{u.name}</span>
              </button>
            ))}
            <button className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/15 p-5 text-white/30 hover:text-white/60 hover:border-white/30 transition-all">
              <UserPlus size={32} />
              <span className="font-display font-semibold text-sm">Add</span>
            </button>
          </div>
        ) : (
          <div>
            <p className="text-sm text-white/50 mb-4">PIN for <span className="text-white font-semibold">{selected}</span></p>
            <input
              type="password"
              inputMode="numeric"
              maxLength={4}
              value={pin}
              autoFocus
              onChange={(e) => { setPin(e.target.value.replace(/\D/g, '')); setError(false); }}
              onKeyDown={(e) => e.key === 'Enter' && submit()}
              placeholder="••••"
              className={`w-full rounded-xl bg-white/5 border ${error ? 'border-red-500' : 'border-white/10'} px-4 py-3 text-center text-2xl font-mono tracking-[0.5em] text-white focus:outline-none focus:border-white/40 transition-colors`}
            />
            {error && <p className="mt-2 text-xs text-red-400 font-mono">Incorrect PIN</p>}
            <div className="mt-4 flex gap-3">
              <button onClick={() => { setSelected(null); setPin(''); }} data-sfx="back" className="flex-1 rounded-xl bg-white/5 border border-white/10 py-3 text-sm font-display text-white/60 hover:text-white transition-colors">
                Back
              </button>
              <button onClick={submit} className="flex-1 rounded-xl bg-white py-3 text-sm font-display font-bold text-black hover:bg-white/90 transition-colors">
                Unlock
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
