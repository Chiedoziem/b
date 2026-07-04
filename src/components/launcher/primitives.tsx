import { useEffect, useState } from 'react';

export function Sparkline({ data, className = '' }: { data: number[]; className?: string }) {
  if (!data || data.length < 2) return null;
  const w = 60;
  const h = 20;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1)) * w;
    const y = h - ((v - min) / range) * h;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const d = `M${pts.join(' L')}`;
  return (
    <svg className={`sparkline ${className}`} width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
      <path d={d} stroke="#a3e635" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={w} cy={h - ((data[data.length - 1] - min) / range) * h} r="2" fill="#a3e635" />
    </svg>
  );
}

export function StoreBadge({ store }: { store: string }) {
  return (
    <span className="glass-pill absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold tracking-wider text-white/50 uppercase">
      {store}
    </span>
  );
}

export function DustParticles() {
  // Avoid hydration mismatch: only render randomized particles after mount.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <div className="absolute inset-x-0 bottom-0 h-24 overflow-hidden pointer-events-none" />;
  return (
    <div className="absolute inset-x-0 bottom-0 h-24 overflow-hidden pointer-events-none">
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full bg-white/50 animate-dust"
          style={{
            left: `${(i / 14) * 100 + Math.random() * 4}%`,
            width: `${1 + Math.random() * 2}px`,
            height: `${1 + Math.random() * 2}px`,
            animationDelay: `${Math.random() * 2.4}s`,
            animationDuration: `${2 + Math.random() * 1.6}s`,
          }}
        />
      ))}
    </div>
  );
}

export function HoloSheen() {
  return <div className="sheen-layer" />;
}

export function useHoldKey(key: string, ms: number, onTrigger: () => void) {
  useEffect(() => {
    let timer: number | undefined;
    const down = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === key.toLowerCase() && !timer) {
        timer = window.setTimeout(onTrigger, ms);
      }
    };
    const up = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === key.toLowerCase() && timer) {
        clearTimeout(timer);
        timer = undefined;
      }
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      if (timer) clearTimeout(timer);
    };
  }, [key, ms, onTrigger]);
}

export function useClock(): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now;
}


