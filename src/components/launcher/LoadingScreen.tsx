interface Props {
  fadingOut?: boolean;
}

export function LoadingScreen({ fadingOut = false }: Props) {
  return (
    <div className={"fixed inset-0 z-[100] flex items-center justify-center bg-black animate-fadeIn " + (fadingOut ? 'animate-bootFadeOut pointer-events-none' : '')}>
      <div className="absolute inset-0 boot-noise opacity-30" />
      <div className="absolute inset-0 boot-vignette" />
      <div className="relative flex flex-col items-center justify-center gap-6" style={{ width: 320, height: 320 }}>
        <div className="text-[11px] font-mono uppercase tracking-[0.45em] text-white/35 animate-fadeIn">Alpha Launcher</div>
        <div className="relative flex items-center justify-center" style={{ width: 220, height: 220 }}>
        <svg
          className="absolute inset-0"
          viewBox="0 0 100 100"
          style={{ animation: 'spin-border 1.2s linear infinite' }}
        >
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="rgba(239,68,68,0.15)"
            strokeWidth="3"
          />
          <circle
            cx="50"
            cy="50"
            r="44"
            fill="none"
            stroke="#ef4444"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="80 200"
            style={{ filter: 'drop-shadow(0 0 10px rgba(239,68,68,0.7))' }}
          />
        </svg>
        <span
          className="font-display font-black select-none"
          style={{
            fontSize: 120,
            color: '#ef4444',
            lineHeight: 1,
            textShadow: '0 0 24px rgba(239,68,68,0.75), 0 0 60px rgba(239,68,68,0.4)',
          }}
        >
          α
        </span>
        </div>
        <div className="w-52">
          <div className="h-[3px] rounded-full bg-white/10 overflow-hidden">
            <div className="h-full rounded-full bg-red-500 animate-bootProgress" />
          </div>
          <div className="mt-3 text-center text-[10px] font-mono uppercase tracking-[0.35em] text-white/35">Initializing system</div>
        </div>
      </div>
    </div>
  );
}
