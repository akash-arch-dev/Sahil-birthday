import { memo, useEffect, useRef } from 'react';

/**
 * Atmospheric dark navy backdrop with subtle ambient blue lighting,
 * lightweight floating dust particles, and gentle film-grain texture.
 */
function Background({ ambientTint = 'rgba(24, 42, 78, 0.34)', reducedMotion = false }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return undefined;
    }

    let animationFrameId = null;
    let width = 0;
    let height = 0;
    let particles = [];

    const createParticles = (viewportWidth, viewportHeight) => {
      const count = viewportWidth < 768 ? 20 : 36;
      const items = [];
      for (let i = 0; i < count; i += 1) {
        const isWarm = i % 3 === 0;
        items.push({
          x: Math.random() * viewportWidth,
          y: Math.random() * viewportHeight,
          radius: 0.65 + Math.random() * 1.15,
          vx: (Math.random() - 0.5) * 0.14,
          vy: -0.06 - Math.random() * 0.14,
          baseAlpha: 0.12 + Math.random() * 0.24,
          phase: Math.random() * Math.PI * 2,
          phaseSpeed: 0.004 + Math.random() * 0.008,
          color: isWarm ? '230, 201, 142' : '217, 222, 233',
        });
      }
      return items;
    };

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawStaticFrame = () => {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.baseAlpha})`;
        ctx.fill();
      }
    };

    const renderLoop = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.phaseSpeed;

        if (p.y < -8) {
          p.y = height + 8;
          p.x = Math.random() * width;
        }
        if (p.x < -8) {
          p.x = width + 8;
        } else if (p.x > width + 8) {
          p.x = -8;
        }

        const twinkle = 0.65 + 0.35 * Math.sin(p.phase);
        const alpha = (p.baseAlpha * twinkle).toFixed(3);

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(renderLoop);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas, { passive: true });

    if (reducedMotion) {
      drawStaticFrame();
    } else {
      animationFrameId = window.requestAnimationFrame(renderLoop);
    }

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [reducedMotion]);

  return (
    <>
      <div
        className="fixed inset-0 pointer-events-none select-none overflow-hidden"
        style={{ zIndex: 0, backgroundColor: '#0B0E16' }}
        aria-hidden="true"
      >
        {/* Primary subtle ambient blue glow */}
        <div
          className="ambient-layer-primary absolute -inset-[12%]"
          style={{
            background: `radial-gradient(ellipse 62% 52% at 50% 42%, ${ambientTint}, transparent 72%)`,
            transition: 'background 1.2s ease',
          }}
        />

        {/* Secondary soft midnight horizon depth */}
        <div
          className="ambient-layer-secondary absolute -inset-[10%]"
          style={{
            background:
              'radial-gradient(circle 48vmax at 22% 78%, rgba(19, 32, 60, 0.35), transparent 68%), radial-gradient(circle 42vmax at 80% 24%, rgba(28, 39, 68, 0.22), transparent 65%)',
          }}
        />

        {/* Subtle golden warmth whisper behind center focal area */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 42% 30% at 50% 50%, rgba(230, 201, 142, 0.035), transparent 70%)',
          }}
        />
      </div>

      {/* Particles, vignette, and grain sit above backdrop mood layers */}
      <div
        className="fixed inset-0 pointer-events-none select-none overflow-hidden"
        style={{ zIndex: 2 }}
        aria-hidden="true"
      >
        <canvas ref={canvasRef} className="absolute inset-0 block" />
        <div className="cinematic-vignette absolute inset-0" />
        <div className="film-grain-overlay absolute inset-0" />
      </div>
    </>
  );
}

export default memo(Background);
