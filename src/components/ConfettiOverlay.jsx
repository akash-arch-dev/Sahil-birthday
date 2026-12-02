import { useEffect, useRef } from 'react';

const PALETTE = ['#E6C98E', '#D6B978', '#F4EDE0', '#93C5FD', '#FCD34D'];

/**
 * Lightweight canvas confetti layer supporting burst and soft gentle drift modes.
 */
export default function ConfettiOverlay({
  active = false,
  mode = 'burst',
  reducedMotion = false,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active || reducedMotion) {
      return undefined;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return undefined;
    }

    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = mode === 'burst' ? 75 : 36;
    const pieces = Array.from({ length: count }, () => {
      if (mode === 'burst') {
        const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.4;
        const speed = 5 + Math.random() * 8;
        return {
          x: width / 2 + (Math.random() - 0.5) * 60,
          y: height * 0.45,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          w: 5 + Math.random() * 5,
          h: 3 + Math.random() * 4,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.16,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          alpha: 0.95,
          gravity: 0.16,
        };
      }

      return {
        x: Math.random() * width,
        y: -20 - Math.random() * height * 0.6,
        vx: (Math.random() - 0.5) * 0.9,
        vy: 1.1 + Math.random() * 1.4,
        w: 5 + Math.random() * 4,
        h: 3 + Math.random() * 3,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        alpha: 0.72,
        gravity: 0.008,
      };
    });

    const tick = () => {
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      for (let i = 0; i < pieces.length; i += 1) {
        const p = pieces[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.vx *= 0.992;
        p.rot += p.vRot;

        if (p.y > height + 24) {
          if (mode === 'soft') {
            p.y = -15;
            p.x = Math.random() * width;
            p.vy = 1.1 + Math.random() * 1.3;
          } else {
            p.alpha -= 0.03;
          }
        }

        if (p.alpha > 0.02) {
          alive = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }

      if (alive) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [active, mode, reducedMotion]);

  if (!active || reducedMotion) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none select-none"
      style={{ zIndex: 25 }}
      aria-hidden="true"
    />
  );
}
