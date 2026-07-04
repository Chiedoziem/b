import { useEffect, useState } from 'react';
import { useApp } from '../../context/AppContext';

const FALLBACK_BG = '/images/2d73099c-a2c5-4eff-8e9b-908328a8e963 copy copy.jpeg';

interface Props {
  cover: string | null;
}

export function WallpaperBackdrop({ cover }: Props) {
  const { wallpaperUrl } = useApp();
  const DEFAULT_BG = wallpaperUrl ?? FALLBACK_BG;
  const [current, setCurrent] = useState<string | null>(cover);
  const [next, setNext] = useState<string | null>(null);


  useEffect(() => {
    if (cover === current) return;
    setNext(cover);
    const t = setTimeout(() => {
      setCurrent(cover);
      setNext(null);
    }, 250);
    return () => clearTimeout(t);
  }, [cover, current]);

  const activeBg = current ?? DEFAULT_BG;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base */}
      <div className="absolute inset-0 bg-black" />

      {/* Active background */}
      <div
        key={activeBg}
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out"
        style={{ backgroundImage: `url(${activeBg})`, transform: 'scale(1.03)' }}
      />

      {next && (
        <div
          key={next + '-next'}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${next ?? DEFAULT_BG})`,
            animation: 'zoomIn 0.25s ease-out forwards',
          }}
        />
      )}

      {/* Dark overlay — slightly heavier for circuit bg readability */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Bottom gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0) 70%)',
        }}
      />
      {/* Top vignette */}
      <div
        className="absolute inset-x-0 top-0 h-36"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.7), transparent)' }}
      />

      <style>{`@keyframes zoomIn { from { opacity:0; transform: scale(1.0);} to { opacity:1; transform: scale(1.03);} }`}</style>
    </div>
  );
}
