import { X, Bell, Users, Tag, Trophy, Wrench } from 'lucide-react';
import { useApp, type Notification } from '../../context/AppContext';

const iconFor = (k: Notification['kind']) => {
  switch (k) {
    case 'friend':      return Users;
    case 'sale':        return Tag;
    case 'achievement': return Trophy;
    case 'system':      return Wrench;
  }
};

export function NotificationCenter() {
  const { bellOpen, setBellOpen, notifications, markAllRead, unreadCount } = useApp();
  if (!bellOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40 animate-fadeIn" onClick={() => setBellOpen(false)} />
      <aside className="absolute top-20 right-6 w-96 max-w-[92vw] rounded-3xl frost-glass border border-white/15 shadow-card animate-slideInRight overflow-hidden">
        <header className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div className="flex items-center gap-2">
            <Bell size={16} className="text-white/70" />
            <h3 className="font-display font-bold text-white">Notifications</h3>
            {unreadCount > 0 && (
              <span className="text-[10px] font-mono accent-text uppercase tracking-wider">{unreadCount} new</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button onClick={markAllRead} className="text-xs font-display font-semibold text-white/50 hover:text-white transition">
              Mark all read
            </button>
            <button onClick={() => setBellOpen(false)} className="p-1 text-white/40 hover:text-white"><X size={16} /></button>
          </div>
        </header>
        <div className="max-h-[60vh] overflow-y-auto">
          {notifications.length === 0 && (
            <p className="px-5 py-10 text-center text-sm text-white/40">All clear. No notifications.</p>
          )}
          {notifications.map((n) => {
            const Icon = iconFor(n.kind);
            return (
              <div
                key={n.id}
                className={`group flex items-start gap-3 px-5 py-4 border-b border-white/5 last:border-0 transition-colors ${
                  n.read ? 'opacity-60' : 'bg-white/[0.03]'
                }`}
              >
                <div
                  className="shrink-0 h-9 w-9 rounded-xl border border-white/15 flex items-center justify-center"
                  style={{ background: !n.read ? 'color-mix(in oklab, var(--accent) 18%, transparent)' : 'rgba(255,255,255,0.05)' }}
                >
                  <Icon size={15} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-display font-semibold text-white truncate">{n.title}</p>
                    {!n.read && <span className="h-2 w-2 rounded-full accent-bg shrink-0" />}
                  </div>
                  <p className="text-xs text-white/50 mt-0.5">{n.body}</p>
                  <p className="text-[10px] text-white/30 font-mono mt-1">{n.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
