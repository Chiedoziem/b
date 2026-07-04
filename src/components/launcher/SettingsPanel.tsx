import { X, Palette, Image as ImageIcon, Layout, Sun, Moon, Volume2, Shield, Wifi, Bell, Gamepad2, MonitorSmartphone, UserCircle2, ChevronRight, HardDrive, Accessibility, Lock } from 'lucide-react';
import { useApp, ACCENT_PRESETS, type Density } from '../../context/AppContext';

const WALLPAPERS = [
  { label: 'Elden',     url: '/images/Elden_Ring_Box_art.jpg' },
  { label: 'Cyberpunk', url: '/images/Cyberpunk_2077_box_art.jpg' },
  { label: 'Baldur’s',  url: "/images/Baldur's_Gate_3_cover_art.jpg" },
  { label: 'Kratos',    url: '/images/God_of_War_4_cover.jpg' },
  { label: 'Abstract',  url: '/images/thumb-1920-795970.jpg' },
  { label: 'Circuit',   url: '/images/2d73099c-a2c5-4eff-8e9b-908328a8e963 copy copy.jpeg' },
];

const DENSITIES: { id: Density; label: string }[] = [
  { id: 'compact',  label: 'Compact'  },
  { id: 'comfy',    label: 'Comfy'    },
  { id: 'spacious', label: 'Spacious' },
];

export function SettingsPanel() {
  const {
    settingsOpen, setSettingsOpen,
    settingsSection, setSettingsSection,
    theme, toggleTheme,
    accent, setAccent,
    density, setDensity,
    wallpaperUrl, setWallpaperUrl,
  } = useApp();

  if (!settingsOpen) return null;

  const sections = [
    { id: 'general', label: 'General', icon: UserCircle2 },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'audio', label: 'Audio', icon: Volume2 },
    { id: 'display', label: 'Display', icon: MonitorSmartphone },
    { id: 'network', label: 'Network', icon: Wifi },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'accessories', label: 'Accessories', icon: Gamepad2 },
    { id: 'storage', label: 'Storage', icon: HardDrive },
    { id: 'accessibility', label: 'Accessibility', icon: Accessibility },
    { id: 'privacy', label: 'Privacy', icon: Lock },
  ];

  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fadeIn" onClick={() => setSettingsOpen(false)} />
      <aside className="relative ml-auto h-full w-[82rem] max-w-[100vw] bg-black/95 border-l border-white/15 shadow-card animate-slideInRight overflow-hidden">
        <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-5 bg-black/95 border-b border-white/10">
          <div>
            <h2 className="font-display font-bold text-2xl text-white">Console Settings</h2>
            <p className="text-sm text-white/40">Tune the full system experience, device preferences, and UX behavior.</p>
          </div>
          <button onClick={() => setSettingsOpen(false)} className="p-2 text-white/40 hover:text-white"><X size={18} /></button>
        </header>
        <div className="grid h-[calc(100%-84px)] grid-cols-[18rem_1fr]">
          <div className="border-r border-white/10 bg-white/[0.02] p-4 overflow-y-auto">
            <div className="space-y-2">
              {sections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setSettingsSection(section.id)}
                    className={"flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition-all " + (
                      settingsSection === section.id
                        ? 'bg-white text-black'
                        : 'text-white/70 hover:bg-white/5 hover:text-white'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon size={16} />
                      <span className="font-display font-semibold">{section.label}</span>
                    </div>
                    <ChevronRight size={14} />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-y-auto">
            <div className="p-6 space-y-8">
          <section className="rounded-3xl border border-white/10 bg-white/[0.03] p-5">
            <div className="flex items-center gap-3">
              <UserCircle2 size={32} className="text-white/70" />
              <div>
                <h3 className="font-display font-bold text-white text-lg">Console Profile</h3>
                <p className="text-sm text-white/45">Primary user, quick preferences, and device overview.</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">Storage</p>
                <p className="mt-1 font-display font-bold text-white">612 GB free</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <p className="text-[10px] font-mono uppercase tracking-widest text-white/40">System</p>
                <p className="mt-1 font-display font-bold text-white">Version 3.8.2</p>
              </div>
            </div>
          </section>

          {/* Theme */}
          {(settingsSection === 'general' || settingsSection === 'appearance') && <section>
            <div className="flex items-center gap-2 mb-3 text-white/60">
              {theme === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
              <span className="text-[10px] font-mono uppercase tracking-widest">Theme</span>
            </div>
            <div className="flex gap-2">
              {(['dark', 'light'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => { if (theme !== t) toggleTheme(); }}
                  className={`flex-1 rounded-2xl border px-4 py-3 text-sm font-display font-semibold transition-all ${
                    theme === t
                      ? 'bg-white text-black border-white'
                      : 'bg-white/5 text-white/60 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {t === 'dark' ? 'Dark' : 'Light'}
                </button>
              ))}
            </div>
          </section>}

          {/* Accent */}
          {(settingsSection === 'general' || settingsSection === 'appearance') && <section>
            <div className="flex items-center gap-2 mb-3 text-white/60">
              <Palette size={14} />
              <span className="text-[10px] font-mono uppercase tracking-widest">Accent</span>
            </div>
            <div className="grid grid-cols-6 gap-3">
              {ACCENT_PRESETS.map((c) => (
                <button
                  key={c}
                  onClick={() => setAccent(c)}
                  className={`h-10 rounded-xl border-2 transition-all ${accent === c ? 'border-white scale-110' : 'border-white/15 hover:border-white/40'}`}
                  style={{ background: c }}
                  aria-label={`Accent ${c}`}
                />
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs text-white/40 font-mono">Custom</span>
              <input
                type="color"
                value={accent}
                onChange={(e) => setAccent(e.target.value)}
                className="h-8 w-12 rounded cursor-pointer bg-transparent border border-white/15"
              />
              <span className="text-xs font-mono text-white/60">{accent}</span>
            </div>
          </section>}

          {/* Density */}
          {(settingsSection === 'general' || settingsSection === 'appearance') && <section>
            <div className="flex items-center gap-2 mb-3 text-white/60">
              <Layout size={14} />
              <span className="text-[10px] font-mono uppercase tracking-widest">Layout density</span>
            </div>
            <div className="flex gap-2">
              {DENSITIES.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDensity(d.id)}
                  className={`flex-1 rounded-2xl border px-3 py-2.5 text-sm font-display font-semibold transition-all ${
                    density === d.id
                      ? 'bg-white text-black border-white'
                      : 'bg-white/5 text-white/60 border-white/10 hover:border-white/30 hover:text-white'
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </section>}

          {(settingsSection === 'general' || settingsSection === 'audio') && <section>
            <div className="flex items-center gap-2 mb-3 text-white/60">
              <Volume2 size={14} />
              <span className="text-[10px] font-mono uppercase tracking-widest">Sound</span>
            </div>
            <div className="space-y-3">
              {[
                ['Master volume', '82%'],
                ['Music volume', '65%'],
                ['Effects volume', '90%'],
                ['Voice chat', '70%'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-display font-semibold text-white">{label}</span>
                    <span className="text-xs font-mono text-white/45">{value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: value, background: 'var(--accent)' }} />
                  </div>
                </div>
              ))}
            </div>
          </section>}

          {(settingsSection === 'general' || settingsSection === 'display') && <section>
            <div className="flex items-center gap-2 mb-3 text-white/60">
              <MonitorSmartphone size={14} />
              <span className="text-[10px] font-mono uppercase tracking-widest">Display and power</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['4K Output', '120 Hz Mode', 'HDR Enabled', 'Rest Mode'].map((label, idx) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-sm font-display font-semibold text-white">{label}</p>
                  <p className="mt-1 text-xs font-mono text-white/45">{idx === 3 ? '15 minutes' : 'Enabled'}</p>
                </div>
              ))}
            </div>
          </section>}

          {(settingsSection === 'general' || settingsSection === 'network') && <section>
            <div className="flex items-center gap-2 mb-3 text-white/60">
              <Wifi size={14} />
              <span className="text-[10px] font-mono uppercase tracking-widest">Network</span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-display font-semibold text-white">Wi-Fi</span>
                <span className="text-xs font-mono text-emerald-300">Connected</span>
              </div>
              <div className="flex items-center justify-between text-sm text-white/50">
                <span>Alpha Fiber 6E</span>
                <span>Download 482 Mbps</span>
              </div>
            </div>
          </section>}

          {(settingsSection === 'general' || settingsSection === 'notifications') && <section>
            <div className="flex items-center gap-2 mb-3 text-white/60">
              <Bell size={14} />
              <span className="text-[10px] font-mono uppercase tracking-widest">Notifications</span>
            </div>
            <div className="space-y-2">
              {['Friend requests', 'Wishlist price drops', 'Downloads complete', 'Achievement pop-ups'].map((label) => (
                <div key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <span className="text-sm font-display font-semibold text-white">{label}</span>
                  <span className="text-xs font-mono text-white/45">On</span>
                </div>
              ))}
            </div>
          </section>}

          {(settingsSection === 'general' || settingsSection === 'accessories') && <section>
            <div className="flex items-center gap-2 mb-3 text-white/60">
              <Gamepad2 size={14} />
              <span className="text-[10px] font-mono uppercase tracking-widest">Accessories</span>
            </div>
            <div className="space-y-2">
              {['DualSense Wireless Controller', 'Pulse 3D Headset'].map((label, idx) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-display font-semibold text-white">{label}</span>
                    <span className="text-xs font-mono text-white/45">{idx === 0 ? 'Battery 78%' : 'Connected'}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>}

          {(settingsSection === 'general' || settingsSection === 'privacy') && <section>
            <div className="flex items-center gap-2 mb-3 text-white/60">
              <Shield size={14} />
              <span className="text-[10px] font-mono uppercase tracking-widest">Privacy and safety</span>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {['Online status visible', 'Require passcode for purchases', 'Cloud save sync enabled'].map((label) => (
                <div key={label} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <span className="text-sm font-display font-semibold text-white">{label}</span>
                  <span className="text-xs font-mono text-white/45">Enabled</span>
                </div>
              ))}
            </div>
          </section>}

          {(settingsSection === 'general' || settingsSection === 'storage') && <section>
            <div className="flex items-center gap-2 mb-3 text-white/60">
              <HardDrive size={14} />
              <span className="text-[10px] font-mono uppercase tracking-widest">Storage</span>
            </div>
            <div className="space-y-3">
              {[
                ['Internal SSD', '612 GB free of 1 TB', '61% available'],
                ['Capture Gallery', '83 GB used', 'Auto-delete off'],
                ['Installed Games', '248 GB used', 'Sort by last played'],
              ].map(([label, value, meta]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-display font-semibold text-white">{label}</span>
                    <span className="text-xs font-mono text-white/45">{meta}</span>
                  </div>
                  <p className="mt-1 text-sm text-white/55">{value}</p>
                </div>
              ))}
            </div>
          </section>}

          {(settingsSection === 'general' || settingsSection === 'accessibility') && <section>
            <div className="flex items-center gap-2 mb-3 text-white/60">
              <Accessibility size={14} />
              <span className="text-[10px] font-mono uppercase tracking-widest">Accessibility</span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {[
                ['Captions', 'On'],
                ['Reduce motion', 'Off'],
                ['High contrast UI', 'Off'],
                ['Text scaling', 'Standard'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-sm font-display font-semibold text-white">{label}</p>
                  <p className="mt-1 text-xs font-mono text-white/45">{value}</p>
                </div>
              ))}
            </div>
          </section>}

          {/* Wallpaper */}
          {(settingsSection === 'general' || settingsSection === 'appearance') && <section>
            <div className="flex items-center gap-2 mb-3 text-white/60">
              <ImageIcon size={14} />
              <span className="text-[10px] font-mono uppercase tracking-widest">Wallpaper</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setWallpaperUrl(null)}
                className={`relative h-20 rounded-xl border-2 bg-gradient-to-br from-zinc-900 to-black overflow-hidden ${
                  wallpaperUrl === null ? 'border-white' : 'border-white/10 hover:border-white/30'
                }`}
              >
                <span className="absolute inset-0 flex items-center justify-center text-[11px] font-mono text-white/60">Default</span>
              </button>
              {WALLPAPERS.map((w) => (
                <button
                  key={w.url}
                  onClick={() => setWallpaperUrl(w.url)}
                  className={`relative h-20 rounded-xl border-2 overflow-hidden transition-all ${
                    wallpaperUrl === w.url ? 'border-white' : 'border-white/10 hover:border-white/30'
                  }`}
                >
                  <img src={w.url} alt={w.label} className="absolute inset-0 h-full w-full object-cover" />
                  <span className="absolute bottom-1 left-1 right-1 text-[9px] font-mono uppercase tracking-wider text-white/90 bg-black/50 rounded px-1">
                    {w.label}
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs text-white/40">Hovering a game still shows its art temporarily.</p>
          </section>}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
