import React, { useEffect, useMemo, useRef } from 'react';
import { ACT_META } from '../data/i18n';

interface SeasonalAtmosphereProps {
  act: number;
  fireworks?: boolean;
}

export const SeasonalAtmosphere: React.FC<SeasonalAtmosphereProps> = ({ act, fireworks = false }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const meta = ACT_META[act] || ACT_META[1];

  const flakes = useMemo(
    () =>
      Array.from({ length: 34 }, (_, i) => ({
        id: i,
        left: `${(i * 3.1 + (i % 5) * 4.7) % 100}%`,
        size: 3 + (i % 5) * 1.4,
        duration: 7 + (i % 8) * 1.6,
        delay: -(i * 0.8),
        opacity: 0.35 + (i % 4) * 0.14,
      })),
    []
  );

  const bulbs = useMemo(() => {
    const colors = ['#fbbf24', '#f87171', '#34d399', '#60a5fa', '#f472b6', '#fde047'];
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      color: colors[i % colors.length],
      delay: `${(i % 6) * 0.35}s`,
      drop: i % 2 === 0 ? 6 : 11,
    }));
  }, []);

  useEffect(() => {
    if (!fireworks) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      alpha: number;
      color: string;
      radius: number;
    }

    const particles: Particle[] = [];
    const palette = ['#fcd34d', '#fb7185', '#38bdf8', '#fde68a', '#c084fc', '#34d399'];

    const spawnBurst = () => {
      const cx = (0.15 + Math.random() * 0.7) * canvas.width;
      const cy = (0.1 + Math.random() * 0.42) * canvas.height;
      const color = palette[Math.floor(Math.random() * palette.length)];
      for (let i = 0; i < 32; i++) {
        const angle = (Math.PI * 2 * i) / 32 + Math.random() * 0.18;
        const speed = 1.4 + Math.random() * 3.4;
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          color,
          radius: 1.5 + Math.random() * 2,
        });
      }
    };

    let tick = 0;
    spawnBurst();
    const loop = () => {
      tick += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (tick % 75 === 0) spawnBurst();

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.vx *= 0.985;
        p.alpha -= 0.015;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      rafId = window.requestAnimationFrame(loop);
    };
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [fireworks]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Act-tinted storybook backdrop */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 transition-all duration-1000"
        style={{ backgroundImage: `url(${meta.backdrop})` }}
      />
      <div className={`absolute inset-0 bg-gradient-to-b ${meta.gradient} transition-all duration-1000`} />

      {/* Warm fireplace radial vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 18%, rgba(251, 191, 36, 0.14), transparent 58%), radial-gradient(circle at 85% 85%, rgba(225, 29, 72, 0.12), transparent 50%)',
        }}
      />

      {/* Twinkling fairy lights string along top edge */}
      <div className="absolute top-0 left-0 right-0 flex items-start justify-between px-4 sm:px-10">
        {bulbs.map((b) => (
          <div key={b.id} className="flex flex-col items-center">
            <div className="w-[1px] bg-amber-200/25" style={{ height: `${b.drop}px` }} />
            <div
              className="h-2.5 w-2.5 rounded-full animate-twinkle"
              style={{
                backgroundColor: b.color,
                boxShadow: `0 0 12px ${b.color}, 0 0 22px ${b.color}66`,
                animationDelay: b.delay,
              }}
            />
          </div>
        ))}
      </div>

      {/* Falling Snow */}
      {flakes.map((f) => (
        <span
          key={f.id}
          className="absolute top-0 rounded-full bg-white animate-snowfall"
          style={{
            left: f.left,
            width: `${f.size}px`,
            height: `${f.size}px`,
            opacity: f.opacity,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
          }}
        />
      ))}

      {/* NYE Fireworks Canvas */}
      {fireworks && <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />}
    </div>
  );
};
