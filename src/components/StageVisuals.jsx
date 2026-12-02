import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Crosshair, Flame, Shield, Smartphone, Terminal, Trophy } from 'lucide-react';

function PersonSilhouette({ className = '', tone = 'default', withBag = false }) {
  const fill =
    tone === 'gold'
      ? '#E6C98E'
      : tone === 'muted'
      ? '#647087'
      : '#D9DEE9';

  return (
    <svg
      viewBox="0 0 48 92"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {withBag && (
        <rect
          x="3"
          y="33"
          width="10"
          height="24"
          rx="3"
          fill={fill}
          opacity="0.55"
        />
      )}
      <circle cx="24" cy="14" r="9.5" fill={fill} opacity="0.92" />
      <path
        d="M10 40C10 31.7157 16.268 25 24 25C31.732 25 38 31.7157 38 40V60C38 62.2091 36.2091 64 34 64H31V87C31 89.2091 29.2091 91 27 91H21C18.7909 91 17 89.2091 17 87V64H14C11.7909 64 10 62.2091 10 60V40Z"
        fill={fill}
        opacity="0.88"
      />
    </svg>
  );
}

/**
 * Mobile-first animated visual stage synchronized to each story paragraph.
 */
export default function StageVisuals({ beat, reducedMotion = false }) {
  const stageRef = useRef(null);

  useEffect(() => {
    const scope = stageRef.current;
    if (!scope || !beat) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        gsap.set('[data-anim]', {
          opacity: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotation: 0,
        });
        return;
      }

      gsap.fromTo(
        scope,
        { opacity: 0 },
        { opacity: 1, duration: 0.65, ease: 'power2.out' }
      );

      switch (beat.visual) {
        case 'solitary-window':
          gsap.fromTo('.vis-window-beam', { opacity: 0 }, { opacity: 1, duration: 1.2, ease: 'sine.out' });
          gsap.fromTo('.vis-solo', { opacity: 0, y: 8 }, { opacity: 0.78, y: 0, duration: 0.9, delay: 0.25 });
          break;

        case 'corridor-meet':
          gsap.fromTo('.vis-camera', { scale: 1 }, { scale: 1.08, duration: 3.2, ease: 'sine.inOut' });
          gsap.fromTo('.vis-sahil', { opacity: 0, x: 26 }, { opacity: 1, x: 0, duration: 1.0, delay: 0.55, ease: 'power2.out' });
          break;

        case 'courtyard-sit':
          gsap.fromTo('.vis-pair', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.85, ease: 'power2.out' });
          gsap.to('.vis-orbit-dot', {
            y: -8,
            opacity: 0.9,
            duration: 1.8,
            stagger: { each: 0.35, repeat: -1, yoyo: true },
            ease: 'sine.inOut',
          });
          break;

        case 'expressive-shift':
          gsap.fromTo('.vis-aura', { scale: 0.8, opacity: 0 }, { scale: 1.05, opacity: 1, duration: 1.1, ease: 'power2.out' });
          gsap.to('.vis-expressive', { y: -5, rotation: 2.5, duration: 0.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
          break;

        case 'topper-backbencher':
          gsap.fromTo('.vis-tag-left', { opacity: 0, x: -16 }, { opacity: 1, x: 0, duration: 0.55, delay: 0.2, ease: 'power2.out' });
          gsap.fromTo('.vis-tag-right', { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.55, delay: 0.45, ease: 'power2.out' });
          gsap.fromTo('.vis-stamp', { opacity: 0, scale: 2.1, rotation: -16 }, { opacity: 1, scale: 1, rotation: -7, duration: 0.45, delay: 1.15, ease: 'back.out(2)' });
          break;

        case 'side-by-side-glow':
          gsap.fromTo('.vis-halo', { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 1.2, ease: 'sine.out' });
          gsap.fromTo('.vis-duo-stand', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 1.0, delay: 0.2 });
          break;

        case 'golden-road-walk':
          gsap.fromTo('.vis-walkers', { y: 12, scale: 1.08, opacity: 0 }, { y: -8, scale: 0.86, opacity: 1, duration: 2.6, ease: 'power1.out' });
          break;

        case 'apart-question':
          gsap.fromTo('.vis-left-apart', { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.7 });
          gsap.fromTo('.vis-right-apart', { opacity: 0, x: 14 }, { opacity: 1, x: 0, duration: 0.7, delay: 0.15 });
          gsap.fromTo('.vis-qmark', { opacity: 0, scale: 0.4, y: 8 }, { opacity: 1, scale: 1, y: 0, duration: 0.55, delay: 0.75, ease: 'back.out(2.2)' });
          break;

        case 'boss-minion':
          gsap.fromTo('.vis-boss-badge', { opacity: 0, y: -20, scale: 0.6 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, delay: 0.35, ease: 'bounce.out' });
          gsap.fromTo('.vis-minion-badge', { opacity: 0, y: -20, scale: 0.6 }, { opacity: 1, y: 0, scale: 1, duration: 0.55, delay: 0.65, ease: 'bounce.out' });
          break;

        case 'school-gate-walk':
          gsap.fromTo('.vis-gate-left', { scaleX: 1 }, { scaleX: 0.3, duration: 1.0, ease: 'power2.inOut' });
          gsap.fromTo('.vis-gate-right', { scaleX: 1 }, { scaleX: 0.3, duration: 1.0, ease: 'power2.inOut' });
          gsap.fromTo('.vis-gate-walkers', { opacity: 0, y: 12 }, { opacity: 1, y: -4, duration: 1.8, delay: 0.4, ease: 'power1.out' });
          break;

        case 'phone-gaming-icons':
          gsap.fromTo('.vis-phone', { opacity: 0, scale: 0.9, y: 8 }, { opacity: 1, scale: 1, y: 0, duration: 0.65, ease: 'power2.out' });
          gsap.fromTo('.vis-game-icon', { opacity: 0, scale: 0.5 }, { opacity: 0.9, scale: 1, duration: 0.55, stagger: 0.14, delay: 0.3, ease: 'back.out(1.8)' });
          gsap.to('.vis-game-icon', { y: -6, duration: 1.6, stagger: { each: 0.25, repeat: -1, yoyo: true }, delay: 0.9, ease: 'sine.inOut' });
          break;

        case 'closer-sunset-walk':
          gsap.fromTo('.vis-closer-left', { x: -24 }, { x: -4, duration: 1.8, ease: 'power2.inOut' });
          gsap.fromTo('.vis-closer-right', { x: 24 }, { x: 4, duration: 1.8, ease: 'power2.inOut' });
          gsap.fromTo('.vis-pullback', { scale: 1.08 }, { scale: 0.96, duration: 2.4, ease: 'sine.out' });
          break;

        case 'duo-emblem-walk':
          gsap.fromTo('.vis-duo-badge', { opacity: 0, scale: 0.75 }, { opacity: 1, scale: 1, duration: 0.7, ease: 'back.out(1.7)' });
          gsap.to('.vis-sync-step', { y: -3, duration: 0.42, repeat: -1, yoyo: true, ease: 'sine.inOut' });
          break;

        case 'partners-in-crime': {
          const tl = gsap.timeline();
          tl.fromTo('.vis-old-labels', { opacity: 0, y: -6 }, { opacity: 1, y: 0, duration: 0.5, delay: 0.2 })
            .to('.vis-old-labels', { opacity: 0, y: -8, duration: 0.45, delay: 0.95 })
            .fromTo('.vis-crime-label', { opacity: 0, scale: 0.82, y: 6 }, { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'back.out(1.8)' });
          break;
        }

        // Chapter 03 visuals
        case 'unbreakable-duo-bench': {
          const tl = gsap.timeline();
          tl.fromTo('.vis-bench-cam', { scale: 0.96 }, { scale: 1.08, duration: 2.6, ease: 'sine.inOut' }, 0)
            .fromTo('.vis-bag-left', { opacity: 0, x: -38 }, { opacity: 1, x: 0, duration: 0.85, ease: 'power2.out' }, 0.35)
            .fromTo('.vis-bag-right', { opacity: 0, x: 38 }, { opacity: 1, x: 0, duration: 0.85, ease: 'power2.out' }, 0.45)
            .fromTo('.vis-partners-pop', { opacity: 0, scale: 0.7, y: 8 }, { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(2)' }, 1.25);
          break;
        }

        case 'pankaj-sir-class': {
          const tl = gsap.timeline();
          tl.fromTo('.vis-math-eq', { opacity: 0 }, { opacity: 0.75, stagger: 0.2, duration: 0.45 }, 0.15)
            .fromTo('.vis-sweet-pack', { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.4, ease: 'back.out(1.8)' }, 0.55)
            .fromTo('.vis-sir', { opacity: 0, x: -10 }, { opacity: 1, x: 0, duration: 0.55 }, 0.8)
            .fromTo('.vis-speech-bubble', { opacity: 0, scale: 0.65, y: 6 }, { opacity: 1, scale: 1, y: 0, duration: 0.45, ease: 'back.out(2)' }, 1.2)
            .to(scope, { x: -3, duration: 0.06, repeat: 5, yoyo: true, ease: 'none', clearProps: 'x' }, 1.24);
          break;
        }

        case 'punishment-exam-split': {
          const tl = gsap.timeline();
          tl.fromTo('.vis-punish-phase', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.55 }, 0.1)
            .to('.vis-punish-phase', { opacity: 0, y: -6, duration: 0.45, delay: 1.0 })
            .fromTo('.vis-exam-phase', { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' });
          break;
        }

        case 'coding-monitor': {
          const tl = gsap.timeline();
          tl.fromTo('.vis-monitor-frame', { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, 0.15)
            .fromTo('.vis-code-line', { opacity: 0, x: -8 }, { opacity: 1, x: 0, stagger: 0.24, duration: 0.35 }, 0.55)
            .fromTo('.vis-code-tagline', { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.6 }, 1.35)
            .fromTo('.vis-distant-kids', { opacity: 0.55 }, { opacity: 0.18, duration: 1.4 }, 1.2);
          break;
        }

        // Chapter 04 visuals
        case 'new-school-split': {
          const tl = gsap.timeline();
          tl.fromTo('.vis-old-school', { opacity: 0.5 }, { opacity: 0, duration: 0.8 }, 0.1)
            .fromTo('.vis-new-school', { opacity: 0 }, { opacity: 0.45, duration: 0.9 }, 0.35)
            .fromTo('.vis-fork-left', { x: 0, opacity: 0 }, { x: -24, opacity: 1, duration: 1.6, ease: 'power2.out' }, 0.55)
            .fromTo('.vis-fork-right', { x: 0, opacity: 0 }, { x: 24, opacity: 1, duration: 1.6, ease: 'power2.out' }, 0.55);
          break;
        }

        case 'different-choices': {
          const tl = gsap.timeline();
          tl.fromTo('.vis-faded-topper', { opacity: 0.55 }, { opacity: 0.12, duration: 1.4 }, 0.2)
            .fromTo('.vis-diverge-left', { x: -4 }, { x: -26, duration: 1.7, ease: 'power2.inOut' }, 0.3)
            .fromTo('.vis-diverge-right', { x: 4 }, { x: 26, duration: 1.7, ease: 'power2.inOut' }, 0.3)
            .fromTo('.vis-mist', { opacity: 0, y: 8 }, { opacity: 0.35, y: -12, duration: 1.8, ease: 'sine.out' }, 0.7);
          break;
        }

        case 'golden-echo-dim': {
          const tl = gsap.timeline();
          tl.fromTo('.vis-echo-memory', { opacity: 0 }, { opacity: 0.22, duration: 1.0 }, 0.25)
            .fromTo('.vis-sahil-glow', { opacity: 0, scale: 0.85 }, { opacity: 0.95, scale: 1.05, duration: 1.1 }, 0.3)
            .to('.vis-sahil-glow', { opacity: 0.22, scale: 0.9, duration: 1.5, ease: 'sine.inOut' }, 2.1);
          break;
        }

        case 'streetlight-reunion': {
          const tl = gsap.timeline();
          tl.fromTo('.vis-lamp-glow', { opacity: 0.25, scale: 0.9 }, { opacity: 0.95, scale: 1.05, duration: 1.4, ease: 'sine.out' }, 0.2)
            .fromTo('.vis-meet-left', { x: -32, opacity: 0.7 }, { x: -4, opacity: 1, duration: 1.6, ease: 'power2.out' }, 0.3)
            .fromTo('.vis-meet-right', { x: 32, opacity: 0.7 }, { x: 4, opacity: 1, duration: 1.6, ease: 'power2.out' }, 0.3);
          break;
        }

        default:
          break;
      }
    }, scope);

    return () => ctx.revert();
  }, [beat?.id, beat?.visual, reducedMotion]);

  if (!beat) {
    return null;
  }

  return (
    <div
      ref={stageRef}
      className="relative w-full max-w-[340px] sm:max-w-[440px] h-[165px] sm:h-[195px] mx-auto mb-5 sm:mb-6 flex items-center justify-center overflow-hidden rounded-sm border border-[#D6B978]/15 bg-[#0B0E16]/35 backdrop-blur-[2px]"
      aria-hidden="true"
    >
      {beat.visual === 'solitary-window' && (
        <div className="relative w-full h-full flex items-end justify-center pb-4">
          <div className="absolute right-6 top-4 w-14 h-20 border border-sky-300/20 bg-sky-400/5">
            <div className="w-full h-1/2 border-b border-sky-300/15" />
            <div className="absolute inset-y-0 left-1/2 w-px bg-sky-300/15" />
          </div>
          <div
            className="vis-window-beam absolute right-6 top-10 w-52 h-32 pointer-events-none"
            style={{ background: 'linear-gradient(225deg, rgba(110, 165, 240, 0.16) 0%, transparent 72%)' }}
          />
          <PersonSilhouette className="vis-solo w-10 h-20 -translate-x-8" tone="muted" />
        </div>
      )}

      {beat.visual === 'corridor-meet' && (
        <div className="vis-camera relative w-full h-full flex items-end justify-center pb-4">
          <svg viewBox="0 0 320 160" className="absolute inset-0 w-full h-full opacity-25">
            <line x1="20" y1="150" x2="120" y2="65" stroke="#9AA3B5" strokeWidth="1" />
            <line x1="300" y1="150" x2="200" y2="65" stroke="#9AA3B5" strokeWidth="1" />
            <rect x="120" y="35" width="80" height="65" fill="none" stroke="#9AA3B5" strokeWidth="0.8" />
          </svg>
          <div className="relative flex items-end gap-4">
            <PersonSilhouette className="w-9 h-20" />
            <PersonSilhouette className="vis-sahil w-9 h-20" tone="gold" />
          </div>
        </div>
      )}

      {beat.visual === 'courtyard-sit' && (
        <div className="relative w-full h-full flex items-end justify-center pb-5">
          <div className="vis-pair relative flex flex-col items-center">
            <div className="flex items-end gap-3 -mb-2">
              <PersonSilhouette className="w-8 h-16" />
              <PersonSilhouette className="w-8 h-16" tone="gold" />
            </div>
            <div className="w-32 h-2 rounded-xs bg-[#D6B978]/35 border border-[#D6B978]/30" />
          </div>
          <span className="vis-orbit-dot absolute left-16 top-10 w-1.5 h-1.5 rounded-full bg-[#E6C98E]/70" />
          <span className="vis-orbit-dot absolute right-16 top-8 w-2 h-2 rounded-full bg-[#E6C98E]/55" />
          <span className="vis-orbit-dot absolute left-1/2 top-6 w-1.5 h-1.5 rounded-full bg-[#E6C98E]/80" />
        </div>
      )}

      {beat.visual === 'expressive-shift' && (
        <div className="relative w-full h-full flex items-end justify-center pb-4">
          <div
            className="vis-aura absolute inset-6 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(230, 201, 142, 0.2) 0%, transparent 68%)' }}
          />
          <div className="relative flex items-end gap-5">
            <PersonSilhouette className="vis-expressive w-10 h-20" tone="gold" />
            <PersonSilhouette className="w-10 h-20" />
          </div>
        </div>
      )}

      {beat.visual === 'topper-backbencher' && (
        <div className="relative w-full h-full flex flex-col items-center justify-center px-4">
          <div className="absolute inset-2 border border-emerald-200/15 rounded-xs pointer-events-none" />
          <div className="flex items-center justify-between w-full max-w-[290px] gap-2">
            <div className="vis-tag-left flex-1 py-2 px-2.5 border border-[#D9DEE9]/25 bg-[#0B0E16]/50 text-center">
              <div className="text-[10px] tracking-[0.18em] text-[#9AA3B5] uppercase">Topper</div>
              <div className="text-xs font-medium tracking-wider text-[#E6C98E] mt-0.5">EXCELLENT</div>
            </div>
            <div className="vis-tag-right flex-1 py-2 px-2.5 border border-[#D9DEE9]/25 bg-[#0B0E16]/50 text-center">
              <div className="text-[10px] tracking-[0.18em] text-[#9AA3B5] uppercase">Backbencher</div>
              <div className="text-xs font-medium tracking-wider text-[#E6C98E] mt-0.5">LEGENDARY</div>
            </div>
          </div>
          <div className="vis-stamp mt-2 px-4 py-1 border-2 border-[#E6C98E] text-[#E6C98E] font-display text-sm sm:text-base font-semibold tracking-[0.2em] bg-[#0B0E16]/85 shadow-[0_0_20px_rgba(230,201,142,0.28)]">
            BOTH!
          </div>
        </div>
      )}

      {beat.visual === 'side-by-side-glow' && (
        <div className="relative w-full h-full flex items-end justify-center pb-4">
          <div
            className="vis-halo absolute w-40 h-40 rounded-full top-3 pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(230, 201, 142, 0.22) 0%, transparent 68%)' }}
          />
          <div className="vis-duo-stand relative flex items-end gap-2.5">
            <PersonSilhouette className="w-10 h-20" />
            <PersonSilhouette className="w-10 h-20" tone="gold" />
          </div>
        </div>
      )}

      {beat.visual === 'golden-road-walk' && (
        <div className="relative w-full h-full flex items-end justify-center">
          <svg viewBox="0 0 320 160" className="absolute inset-0 w-full h-full">
            <defs>
              <linearGradient id="roadGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E6C98E" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#E6C98E" stopOpacity="0.06" />
              </linearGradient>
            </defs>
            <circle cx="160" cy="48" r="24" fill="#E6C98E" opacity="0.22" />
            <polygon points="145,56 175,56 260,160 60,160" fill="url(#roadGlow)" />
          </svg>
          <div className="vis-walkers relative flex items-end gap-2 pb-5">
            <PersonSilhouette className="w-7 h-14" />
            <PersonSilhouette className="w-7 h-14" tone="gold" />
          </div>
        </div>
      )}

      {beat.visual === 'apart-question' && (
        <div className="relative w-full h-full flex items-end justify-center pb-4">
          <div className="flex items-end justify-between w-52 sm:w-64 relative">
            <PersonSilhouette className="vis-left-apart w-9 h-20" tone="muted" />
            <span className="vis-qmark self-start -mt-1 font-display text-2xl text-[#E6C98E] font-medium">?</span>
            <PersonSilhouette className="vis-right-apart w-9 h-20" />
          </div>
        </div>
      )}

      {beat.visual === 'boss-minion' && (
        <div className="relative w-full h-full flex items-end justify-center pb-4">
          <div className="flex items-end gap-10 sm:gap-14">
            <div className="flex flex-col items-center gap-1.5">
              <span className="vis-boss-badge px-2.5 py-0.5 text-[10px] tracking-[0.2em] font-semibold uppercase border border-[#E6C98E]/70 bg-[#E6C98E]/15 text-[#E6C98E]">
                BOSS
              </span>
              <PersonSilhouette className="w-9 h-18" tone="gold" />
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <span className="vis-minion-badge px-2.5 py-0.5 text-[10px] tracking-[0.2em] font-semibold uppercase border border-[#D9DEE9]/40 bg-[#D9DEE9]/10 text-[#D9DEE9]">
                MINION
              </span>
              <PersonSilhouette className="w-8 h-16" />
            </div>
          </div>
        </div>
      )}

      {beat.visual === 'school-gate-walk' && (
        <div className="relative w-full h-full flex items-end justify-center pb-4">
          <div className="absolute inset-x-10 top-5 bottom-8 flex justify-between pointer-events-none">
            <div
              className="vis-gate-left w-1/2 h-full border-r border-t border-l border-[#D6B978]/35 origin-left"
              style={{ background: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(214,185,120,0.12) 10px, rgba(214,185,120,0.12) 11px)' }}
            />
            <div
              className="vis-gate-right w-1/2 h-full border-l border-t border-r border-[#D6B978]/35 origin-right"
              style={{ background: 'repeating-linear-gradient(90deg, transparent, transparent 10px, rgba(214,185,120,0.12) 10px, rgba(214,185,120,0.12) 11px)' }}
            />
          </div>
          <div className="vis-gate-walkers relative flex items-end gap-3">
            <PersonSilhouette className="w-8 h-16" />
            <PersonSilhouette className="w-8 h-16" tone="gold" />
          </div>
        </div>
      )}

      {beat.visual === 'phone-gaming-icons' && (
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="vis-phone relative flex items-center justify-center w-16 h-24 rounded-md border border-[#E6C98E]/50 bg-[#0D1628]/80 shadow-[0_0_24px_rgba(70,130,220,0.25)]">
            <Smartphone className="w-6 h-6 text-[#E6C98E]/80" strokeWidth={1.5} />
          </div>
          <div className="vis-game-icon absolute left-14 sm:left-24 top-6 p-2 rounded-xs border border-[#D6B978]/30 bg-[#0B0E16]/70">
            <Crosshair className="w-4 h-4 text-[#E6C98E]" strokeWidth={1.7} />
          </div>
          <div className="vis-game-icon absolute right-14 sm:right-24 top-7 p-2 rounded-xs border border-[#D6B978]/30 bg-[#0B0E16]/70">
            <Shield className="w-4 h-4 text-sky-300" strokeWidth={1.7} />
          </div>
          <div className="vis-game-icon absolute left-16 sm:left-28 bottom-6 p-2 rounded-xs border border-[#D6B978]/30 bg-[#0B0E16]/70">
            <Flame className="w-4 h-4 text-amber-300" strokeWidth={1.7} />
          </div>
          <div className="vis-game-icon absolute right-16 sm:right-28 bottom-6 p-2 rounded-xs border border-[#D6B978]/30 bg-[#0B0E16]/70">
            <Trophy className="w-4 h-4 text-[#E6C98E]" strokeWidth={1.7} />
          </div>
        </div>
      )}

      {beat.visual === 'closer-sunset-walk' && (
        <div className="vis-pullback relative w-full h-full flex items-end justify-center pb-4">
          <div
            className="absolute inset-x-0 top-4 h-20 pointer-events-none"
            style={{ background: 'radial-gradient(circle at 50% 45%, rgba(230, 178, 96, 0.25), transparent 65%)' }}
          />
          <div className="relative flex items-end gap-2">
            <PersonSilhouette className="vis-closer-left w-9 h-20" />
            <PersonSilhouette className="vis-closer-right w-9 h-20" tone="gold" />
          </div>
        </div>
      )}

      {beat.visual === 'duo-emblem-walk' && (
        <div className="relative w-full h-full flex flex-col items-center justify-end pb-4">
          <div className="vis-duo-badge mb-2 px-3 py-0.5 border border-[#E6C98E]/60 text-[11px] tracking-[0.28em] font-medium text-[#E6C98E] bg-[#0B0E16]/75 shadow-[0_0_16px_rgba(230,201,142,0.2)]">
            DUO
          </div>
          <div className="flex items-end gap-3">
            <PersonSilhouette className="vis-sync-step w-9 h-18" />
            <PersonSilhouette className="vis-sync-step w-9 h-18" tone="gold" />
          </div>
        </div>
      )}

      {beat.visual === 'partners-in-crime' && (
        <div className="relative w-full h-full flex flex-col items-center justify-end pb-4">
          <div className="relative h-7 mb-2 flex items-center justify-center">
            <span className="vis-old-labels absolute whitespace-nowrap text-[11px] tracking-[0.2em] uppercase text-[#D9DEE9]/70">
              BOSS &amp; MINION
            </span>
            <span className="vis-crime-label whitespace-nowrap px-3 py-0.5 border border-[#E6C98E]/75 bg-[#E6C98E]/12 text-[11px] tracking-[0.22em] font-medium uppercase text-[#E6C98E]">
              PARTNERS IN CRIME
            </span>
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-end gap-3 -mb-2">
              <PersonSilhouette className="w-8 h-16" />
              <PersonSilhouette className="w-8 h-16" tone="gold" />
            </div>
            <div className="w-32 h-2 rounded-xs bg-[#D6B978]/40 border border-[#D6B978]/35" />
          </div>
        </div>
      )}

      {/* Chapter 03 Visuals */}
      {beat.visual === 'unbreakable-duo-bench' && (
        <div className="vis-bench-cam relative w-full h-full flex flex-col items-center justify-end pb-4">
          <div className="vis-partners-pop mb-2 px-3 py-0.5 border border-[#E6C98E]/70 bg-[#0B0E16]/80 text-[11px] tracking-[0.2em] uppercase text-[#E6C98E]">
            Partners in Crime
          </div>
          <div className="flex flex-col items-center">
            <div className="flex items-end gap-3 -mb-2">
              <PersonSilhouette className="vis-bag-left w-9 h-16" withBag />
              <PersonSilhouette className="vis-bag-right w-9 h-16" tone="gold" withBag />
            </div>
            <div className="w-36 h-2 rounded-xs bg-[#D6B978]/35 border border-[#D6B978]/30" />
          </div>
        </div>
      )}

      {beat.visual === 'pankaj-sir-class' && (
        <div className="relative w-full h-full flex flex-col justify-between p-3">
          <div className="flex items-start justify-between">
            <div className="flex flex-col gap-0.5 text-[10px] font-mono text-emerald-200/70">
              <span className="vis-math-eq">a² + b² = c²</span>
              <span className="vis-math-eq">∫ f(x) dx</span>
            </div>
            <div className="vis-speech-bubble px-2.5 py-1.5 rounded-sm border border-[#E6C98E]/75 bg-[#0B0E16]/90 text-[11px] sm:text-xs text-[#E6C98E] shadow-[0_0_16px_rgba(230,201,142,0.2)]">
              &ldquo;कि रे जोकरवा, ना सुधरेगा!&rdquo;
            </div>
          </div>

          <div className="flex items-end justify-between px-3 pb-1">
            <div className="vis-sir flex items-end gap-1.5">
              <PersonSilhouette className="w-9 h-18" tone="muted" />
              <span className="text-[9px] tracking-widest uppercase text-[#9AA3B5] mb-3">Sir</span>
            </div>

            <div className="flex items-end gap-2">
              <div className="vis-sweet-pack mb-3 px-2 py-0.5 rounded-xs border border-amber-300/45 bg-amber-400/15 text-[9px] tracking-wider uppercase text-amber-200">
                Sweets
              </div>
              <PersonSilhouette className="w-7 h-14" />
              <PersonSilhouette className="w-7 h-14" tone="gold" />
            </div>
          </div>
        </div>
      )}

      {beat.visual === 'punishment-exam-split' && (
        <div className="relative w-full h-full flex items-center justify-center px-3">
          {/* Initial punishment pose */}
          <div className="vis-punish-phase absolute inset-0 flex flex-col items-center justify-end pb-4">
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#9AA3B5] mb-1">
              Stand outside!
            </span>
            <div className="flex items-end gap-5">
              <PersonSilhouette className="w-8 h-16" />
              <PersonSilhouette className="w-8 h-16" tone="gold" />
            </div>
          </div>

          {/* Exam Hall Split */}
          <div className="vis-exam-phase grid grid-cols-2 gap-2.5 w-full max-w-[360px]">
            <div className="p-2.5 border border-[#D9DEE9]/25 bg-[#0B0E16]/65 text-center rounded-xs">
              <div className="text-[10px] tracking-[0.22em] text-[#9AA3B5] uppercase">YOU</div>
              <div className="text-xs sm:text-sm font-medium tracking-wider text-[#D9DEE9] mt-1">
                THEORY
              </div>
              <div className="text-[10px] text-[#9AA3B5]/85 mt-1 leading-tight">
                The explanation department
              </div>
            </div>

            <div className="p-2.5 border border-[#E6C98E]/40 bg-[#E6C98E]/8 text-center rounded-xs">
              <div className="text-[10px] tracking-[0.22em] text-[#E6C98E]/80 uppercase">SAHIL</div>
              <div className="text-xs sm:text-sm font-medium tracking-wider text-[#E6C98E] mt-1">
                GRAMMAR + SPELLINGS
              </div>
              <div className="text-[10px] text-[#E6C98E]/75 mt-1 leading-tight">
                The language department
              </div>
            </div>
          </div>
        </div>
      )}

      {beat.visual === 'coding-monitor' && (
        <div className="relative w-full h-full flex flex-col items-center justify-center px-4">
          <div className="vis-monitor-frame w-full max-w-[270px] rounded-sm border border-sky-300/35 bg-[#080F1D]/90 p-2.5 shadow-[0_0_24px_rgba(56,189,248,0.16)]">
            <div className="flex items-center gap-1.5 mb-1.5 text-[10px] text-sky-300/75 font-mono">
              <Terminal className="w-3 h-3" />
              <span>main.js</span>
            </div>
            <div className="font-mono text-[10px] sm:text-[11px] leading-relaxed text-left space-y-0.5">
              <div className="vis-code-line text-sky-300">const push = &quot;Sahil&quot;;</div>
              <div className="vis-code-line text-emerald-300/90">startJourney(push);</div>
              <div className="vis-code-line text-[#E6C98E]">
                // thank you<span className="animate-pulse">_</span>
              </div>
            </div>
          </div>
          <p className="vis-code-tagline mt-2 text-[11px] tracking-wide text-[#E6C98E]/90 font-display italic">
            One small push. A whole new direction.
          </p>
          <div className="vis-distant-kids absolute bottom-1.5 right-4 flex items-end gap-1.5 opacity-30">
            <PersonSilhouette className="w-4 h-8" />
            <PersonSilhouette className="w-4 h-8" tone="gold" />
          </div>
        </div>
      )}

      {/* Chapter 04 Visuals */}
      {beat.visual === 'new-school-split' && (
        <div className="relative w-full h-full flex flex-col items-center justify-end pb-4">
          <div className="vis-old-school absolute top-4 left-6 text-[10px] tracking-[0.2em] uppercase text-[#E6C98E]/50">
            Old School
          </div>
          <div className="vis-new-school absolute top-4 inset-x-0 flex flex-col items-center">
            <div className="w-28 h-12 border border-sky-300/30 bg-sky-400/5 flex items-end justify-center pb-1">
              <div className="w-8 h-6 border border-sky-300/35" />
            </div>
          </div>
          <div className="relative flex items-end justify-center gap-4">
            <PersonSilhouette className="vis-fork-left w-8 h-16" />
            <PersonSilhouette className="vis-fork-right w-8 h-16" tone="muted" />
          </div>
        </div>
      )}

      {beat.visual === 'different-choices' && (
        <div className="relative w-full h-full flex items-end justify-center pb-4">
          <div className="vis-faded-topper absolute top-4 px-2.5 py-0.5 border border-[#9AA3B5]/25 text-[10px] tracking-[0.2em] uppercase text-[#9AA3B5]">
            TOPPER
          </div>
          {/* Abstract symbolic mist */}
          <div
            className="vis-mist absolute right-14 top-8 w-16 h-16 rounded-full pointer-events-none blur-md"
            style={{ background: 'radial-gradient(circle, rgba(180, 194, 214, 0.32) 0%, transparent 70%)' }}
          />
          <div className="relative flex items-end justify-center gap-8">
            <PersonSilhouette className="vis-diverge-left w-9 h-18" />
            <PersonSilhouette className="vis-diverge-right w-9 h-18" tone="muted" />
          </div>
        </div>
      )}

      {beat.visual === 'golden-echo-dim' && (
        <div className="relative w-full h-full flex items-end justify-center pb-4">
          {/* Faint memory echo */}
          <div className="vis-echo-memory absolute top-4 flex items-center gap-2 opacity-20">
            <div className="w-16 h-0.5 bg-[#D6B978]/50" />
            <span className="text-[10px] tracking-[0.2em] uppercase text-[#E6C98E]">Memories</span>
            <div className="w-16 h-0.5 bg-[#D6B978]/50" />
          </div>
          <div className="relative flex items-end gap-12">
            <PersonSilhouette className="w-9 h-18" tone="muted" />
            <div className="relative flex items-end justify-center">
              <div
                className="vis-sahil-glow absolute -inset-4 rounded-full pointer-events-none"
                style={{ background: 'radial-gradient(circle, rgba(230, 201, 142, 0.38) 0%, transparent 68%)' }}
              />
              <PersonSilhouette className="relative w-9 h-18" tone="gold" />
            </div>
          </div>
        </div>
      )}

      {beat.visual === 'streetlight-reunion' && (
        <div className="relative w-full h-full flex items-end justify-center pb-4">
          {/* Two curving roads converging beneath a warm streetlight */}
          <svg viewBox="0 0 320 160" className="absolute inset-0 w-full h-full opacity-55">
            <path d="M 45 155 Q 110 115 160 95" stroke="#D6B978" strokeWidth="1.5" fill="none" opacity="0.5" />
            <path d="M 275 155 Q 210 115 160 95" stroke="#D6B978" strokeWidth="1.5" fill="none" opacity="0.5" />
            <line x1="160" y1="22" x2="160" y2="112" stroke="#E6C98E" strokeWidth="1.6" opacity="0.7" />
            <circle cx="160" cy="22" r="4" fill="#E6C98E" />
          </svg>
          <div
            className="vis-lamp-glow absolute top-2 w-44 h-36 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle at 50% 25%, rgba(238, 198, 120, 0.32) 0%, transparent 72%)' }}
          />
          <div className="relative flex items-end gap-3">
            <PersonSilhouette className="vis-meet-left w-9 h-18" />
            <PersonSilhouette className="vis-meet-right w-9 h-18" tone="gold" />
          </div>
        </div>
      )}
    </div>
  );
}
