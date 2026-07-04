import { MessageSquare, Gamepad2, UserPlus } from 'lucide-react';

interface Friend {
  name: string;
  avatar: string;
  status: 'online' | 'idle' | 'offline';
  game?: string;
  playtime?: string;
}

const friends: Friend[] = [
  { name: 'kxrn',    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=120',  status: 'online',  game: 'Elden Ring',      playtime: '2h 14m' },
  { name: 'v0id',    avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=120', status: 'online',  game: 'Cyberpunk 2077',  playtime: '45m' },
  { name: 'n3on',    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=120',   status: 'idle' },
  { name: 'blaze',   avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=120', status: 'online',  game: "Baldur's Gate 3", playtime: '5h 02m' },
  { name: 'solaris', avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=120',   status: 'offline' },
  { name: 'drxke',   avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=120', status: 'online',  game: 'God of War',      playtime: '1h 30m' },
];

const statusDot: Record<Friend['status'], string> = {
  online:  'bg-emerald-400',
  idle:    'bg-amber-400',
  offline: 'bg-white/20',
};

const statusLabel: Record<Friend['status'], string> = {
  online:  'Online',
  idle:    'Away',
  offline: 'Offline',
};

function FriendRow({ f }: { f: Friend }) {
  return (
    <div className="group flex items-center gap-5 rounded-2xl bg-white/[0.04] border border-white/8 px-6 py-5 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-200 focus-within:border-white/30">
      <div className="relative shrink-0">
        <img src={f.avatar} alt={f.name} className="h-14 w-14 rounded-full object-cover ring-2 ring-white/10" />
        <span className={`absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-black ${statusDot[f.status]}`} />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold text-white text-base">{f.name}</span>
          <span className="text-xs text-white/30 font-mono">{statusLabel[f.status]}</span>
        </div>
        {f.game ? (
          <div className="flex items-center gap-2 mt-1">
            <Gamepad2 size={12} className="text-white/40" />
            <span className="text-sm text-white/50 truncate">{f.game}</span>
            <span className="text-xs text-white/25 ml-1 font-mono">{f.playtime}</span>
          </div>
        ) : (
          <span className="text-sm text-white/25 mt-1 block">Not playing</span>
        )}
      </div>

      <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
        {f.game && (
          <button className="flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-5 py-2.5 text-sm font-bold text-white hover:bg-white/20 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60">
            <Gamepad2 size={13} /> Join
          </button>
        )}
        <button className="rounded-xl bg-white/5 border border-white/10 p-2.5 text-white/50 hover:text-white hover:bg-white/15 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60">
          <MessageSquare size={16} />
        </button>
      </div>
    </div>
  );
}

export function FriendsTab() {
  const online = friends.filter((f) => f.status === 'online');
  const others  = friends.filter((f) => f.status !== 'online');

  return (
    <div className="min-h-screen px-12 pt-28 pb-12">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-display font-black text-4xl text-white">Friends</h2>
          <button className="flex items-center gap-2.5 rounded-xl bg-white/8 border border-white/15 px-6 py-3 text-base font-bold text-white/70 hover:text-white hover:bg-white/15 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60">
            <UserPlus size={18} /> Add
          </button>
        </div>

        <div className="mb-8">
          <p className="text-xs font-mono uppercase tracking-widest text-white/30 mb-4">Online — {online.length}</p>
          <div className="flex flex-col gap-3">
            {online.map((f) => <FriendRow key={f.name} f={f} />)}
          </div>
        </div>

        <div>
          <p className="text-xs font-mono uppercase tracking-widest text-white/30 mb-4">Others — {others.length}</p>
          <div className="flex flex-col gap-3">
            {others.map((f) => <FriendRow key={f.name} f={f} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
