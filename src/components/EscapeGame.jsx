import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUp, RotateCcw } from 'lucide-react';
import { playStorySfx, resumeSfxContext } from '../utils/sfx.js';

const LOGICAL_WIDTH = 440;
const LOGICAL_HEIGHT = 220;
const GROUND_Y = 178;
const GAME_DURATION = 6.0;
const GRAVITY = 1520;
const JUMP_VELOCITY = -520;
const SCROLL_SPEED = 220;

const OBSTACLE_SCHEDULE = [
  { spawnAt: 1.05, type: 'bag', width: 24, height: 24 },
  { spawnAt: 2.65, type: 'bench', width: 34, height: 22 },
  { spawnAt: 4.25, type: 'books', width: 24, height: 28 },
];

function drawRoundedRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function drawCorridor(ctx, scrollOffset) {
  // Deep navy school corridor backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, 0, LOGICAL_HEIGHT);
  bgGrad.addColorStop(0, '#0D1322');
  bgGrad.addColorStop(0.75, '#131B2E');
  bgGrad.addColorStop(1, '#090C14');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, LOGICAL_WIDTH, LOGICAL_HEIGHT);

  // Ceiling lights & wall pillars scrolling
  const spacing = 110;
  const offset = scrollOffset % spacing;
  for (let x = -offset; x < LOGICAL_WIDTH + spacing; x += spacing) {
    // Wall pillar
    ctx.fillStyle = 'rgba(214, 185, 120, 0.06)';
    ctx.fillRect(x, 22, 10, GROUND_Y - 22);

    // Warm light glow
    const lightGrad = ctx.createRadialGradient(x + 55, 20, 2, x + 55, 20, 56);
    lightGrad.addColorStop(0, 'rgba(230, 201, 142, 0.2)');
    lightGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = lightGrad;
    ctx.fillRect(x, 0, 110, 85);

    // Corridor locker silhouette
    ctx.strokeStyle = 'rgba(217, 222, 233, 0.1)';
    ctx.lineWidth = 1;
    ctx.strokeRect(x + 24, 78, 56, GROUND_Y - 78);
  }

  // Floor line
  ctx.strokeStyle = 'rgba(214, 185, 120, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y);
  ctx.lineTo(LOGICAL_WIDTH, GROUND_Y);
  ctx.stroke();

  // Floor perspective dashes
  ctx.strokeStyle = 'rgba(217, 222, 233, 0.14)';
  ctx.lineWidth = 1;
  const floorOffset = (scrollOffset * 1.15) % 44;
  for (let x = -floorOffset; x < LOGICAL_WIDTH + 44; x += 44) {
    ctx.beginPath();
    ctx.moveTo(x, GROUND_Y + 14);
    ctx.lineTo(x + 20, GROUND_Y + 14);
    ctx.stroke();
  }
}

function drawChicken(ctx, x, footY, stridePhase, isCelebrating, celebHop) {
  const yOffset = isCelebrating ? -Math.abs(Math.sin(celebHop)) * 22 : 0;
  const y = footY + yOffset;
  const legSwing = Math.sin(stridePhase) * 5;

  ctx.save();
  ctx.translate(x, y);

  // Shadow on ground
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, footY - y + 2, 13, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  ctx.strokeStyle = '#F59E0B';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-3, -10);
  ctx.lineTo(-3 - legSwing, 0);
  ctx.moveTo(4, -10);
  ctx.lineTo(4 + legSwing, 0);
  ctx.stroke();

  // School bag on back
  ctx.fillStyle = '#3B82F6';
  ctx.strokeStyle = '#93C5FD';
  ctx.lineWidth = 1;
  drawRoundedRect(ctx, -16, -29, 10, 15, 3);
  ctx.fill();
  ctx.stroke();

  // Chicken body
  ctx.fillStyle = '#F8FAFC';
  ctx.beginPath();
  ctx.ellipse(0, -20, 13, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wing
  ctx.fillStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.ellipse(-2, -19, 7, 4.5, isCelebrating ? -0.45 : 0.15, 0, Math.PI * 2);
  ctx.fill();

  // Head
  ctx.fillStyle = '#F8FAFC';
  ctx.beginPath();
  ctx.arc(8, -32, 8.5, 0, Math.PI * 2);
  ctx.fill();

  // Red comb
  ctx.fillStyle = '#EF4444';
  ctx.beginPath();
  ctx.arc(7, -41, 3, 0, Math.PI * 2);
  ctx.arc(11, -40, 2.6, 0, Math.PI * 2);
  ctx.fill();

  // Beak
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.moveTo(15, -33);
  ctx.lineTo(22, -31);
  ctx.lineTo(15, -28);
  ctx.closePath();
  ctx.fill();

  // Eye
  ctx.fillStyle = '#0B0E16';
  ctx.beginPath();
  ctx.arc(11, -33, 1.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawTeacher(ctx, x, footY, stridePhase) {
  const bob = Math.abs(Math.sin(stridePhase)) * 3;
  const legSwing = Math.sin(stridePhase) * 7;

  ctx.save();
  ctx.translate(x, footY - bob);

  // Shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.ellipse(0, bob + 2, 18, 4.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  ctx.strokeStyle = '#9AA3B5';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-6, -18);
  ctx.lineTo(-6 - legSwing, 0);
  ctx.moveTo(6, -18);
  ctx.lineTo(6 + legSwing, 0);
  ctx.stroke();

  // Oversized torso
  ctx.fillStyle = '#D9DEE9';
  drawRoundedRect(ctx, -18, -56, 36, 40, 10);
  ctx.fill();

  // Tie
  ctx.fillStyle = '#E6C98E';
  ctx.beginPath();
  ctx.moveTo(4, -52);
  ctx.lineTo(8, -32);
  ctx.lineTo(1, -32);
  ctx.closePath();
  ctx.fill();

  // Head
  ctx.fillStyle = '#E2E8F0';
  ctx.beginPath();
  ctx.arc(2, -68, 12, 0, Math.PI * 2);
  ctx.fill();

  // Glasses
  ctx.strokeStyle = '#0B0E16';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(2, -72, 7, 5);

  // Stick raised in hand
  ctx.save();
  ctx.translate(15, -45);
  ctx.rotate(-0.45 + Math.sin(stridePhase * 1.2) * 0.18);
  ctx.strokeStyle = '#D6B978';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(26, -24);
  ctx.stroke();
  ctx.restore();

  ctx.restore();
}

function drawObstacle(ctx, obs) {
  const { x, type, width, height } = obs;
  const top = GROUND_Y - height;

  ctx.save();
  if (type === 'bag') {
    ctx.fillStyle = '#1E3A5F';
    ctx.strokeStyle = '#E6C98E';
    ctx.lineWidth = 1.4;
    drawRoundedRect(ctx, x, top, width, height, 5);
    ctx.fill();
    ctx.stroke();
    // Flap
    ctx.fillStyle = '#2B5182';
    ctx.fillRect(x + 3, top + 4, width - 6, 7);
  } else if (type === 'bench') {
    ctx.fillStyle = '#785432';
    ctx.strokeStyle = '#D6B978';
    ctx.lineWidth = 1.2;
    ctx.fillRect(x, top, width, 7);
    ctx.strokeRect(x, top, width, 7);
    ctx.fillRect(x + 4, top + 7, 4, height - 7);
    ctx.fillRect(x + width - 8, top + 7, 4, height - 7);
  } else {
    // Stacked books
    const colors = ['#991B1B', '#1E40AF', '#B45309'];
    const sliceH = height / 3;
    for (let i = 0; i < 3; i += 1) {
      ctx.fillStyle = colors[i];
      ctx.strokeStyle = '#E6C98E';
      ctx.lineWidth = 1;
      ctx.fillRect(x + (i % 2) * 2, top + i * sliceH, width - 2, sliceH - 1);
      ctx.strokeRect(x + (i % 2) * 2, top + i * sliceH, width - 2, sliceH - 1);
    }
  }
  ctx.restore();
}

/**
 * Mobile-first 2D Escape Runner Mini-Game (Chapter 5, Stage 2).
 */
export default function EscapeGame({ onWin, reducedMotion = false }) {
  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const onWinRef = useRef(onWin);
  onWinRef.current = onWin;

  const [gameState, setGameState] = useState('PLAYING'); // PLAYING | CAUGHT | WON
  const [timeLeft, setTimeLeft] = useState(Math.ceil(GAME_DURATION));

  const initGameState = useCallback(() => {
    stateRef.current = {
      status: 'PLAYING',
      elapsed: 0,
      scrollOffset: 0,
      chickenY: GROUND_Y,
      chickenVy: 0,
      isGrounded: true,
      stride: 0,
      stepAccum: 0,
      teacherStepAccum: 0,
      celebHop: 0,
      spawnedIndices: new Set(),
      obstacles: [],
    };
    setGameState('PLAYING');
    setTimeLeft(Math.ceil(GAME_DURATION));
  }, []);

  const triggerJump = useCallback(() => {
    resumeSfxContext();
    const s = stateRef.current;
    if (!s || s.status !== 'PLAYING') {
      return;
    }
    if (s.isGrounded) {
      s.chickenVy = JUMP_VELOCITY;
      s.isGrounded = false;
      playStorySfx('jump');
    }
  }, []);

  // Keyboard bindings (Space / ArrowUp)
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.code === 'Space' || event.code === 'ArrowUp') {
        event.preventDefault();
        triggerJump();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerJump]);

  // Main 60fps requestAnimationFrame game loop
  useEffect(() => {
    initGameState();

    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return undefined;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LOGICAL_WIDTH * dpr;
    canvas.height = LOGICAL_HEIGHT * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let rafId = null;
    let lastTime = performance.now();
    let winTimeoutId = null;

    const loop = (now) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const s = stateRef.current;

      if (s.status === 'PLAYING') {
        s.elapsed += dt;
        s.scrollOffset += SCROLL_SPEED * dt;
        s.stride += dt * 16;

        // Synthesized running footsteps & subtle teacher chase rhythm
        if (s.isGrounded) {
          s.stepAccum += dt;
          if (s.stepAccum >= 0.24) {
            s.stepAccum = 0;
            playStorySfx('runStep');
          }
        }
        s.teacherStepAccum += dt;
        if (s.teacherStepAccum >= 0.38) {
          s.teacherStepAccum = 0;
          playStorySfx('teacherStep');
        }

        // Jump & landing physics
        if (!s.isGrounded) {
          s.chickenVy += GRAVITY * dt;
          s.chickenY += s.chickenVy * dt;
          if (s.chickenY >= GROUND_Y) {
            s.chickenY = GROUND_Y;
            s.chickenVy = 0;
            s.isGrounded = true;
            playStorySfx('land');
          }
        }

        // Spawn scheduled obstacles
        OBSTACLE_SCHEDULE.forEach((item, idx) => {
          if (!s.spawnedIndices.has(idx) && s.elapsed >= item.spawnAt) {
            s.spawnedIndices.add(idx);
            s.obstacles.push({
              x: LOGICAL_WIDTH + 20,
              type: item.type,
              width: item.width,
              height: item.height,
            });
          }
        });

        // Move obstacles & check forgiving hitbox collisions
        const chickenBox = {
          left: 146 - 9,
          right: 146 + 9,
          top: s.chickenY - 34,
          bottom: s.chickenY - 3,
        };

        for (let i = s.obstacles.length - 1; i >= 0; i -= 1) {
          const obs = s.obstacles[i];
          obs.x -= SCROLL_SPEED * dt;

          const obsBox = {
            left: obs.x + 4,
            right: obs.x + obs.width - 4,
            top: GROUND_Y - obs.height + 5,
            bottom: GROUND_Y,
          };

          const hit =
            chickenBox.right > obsBox.left &&
            chickenBox.left < obsBox.right &&
            chickenBox.bottom > obsBox.top &&
            chickenBox.top < obsBox.bottom;

          if (hit) {
            s.status = 'CAUGHT';
            setGameState('CAUGHT');
            playStorySfx('collision');
            break;
          }

          if (obs.x + obs.width < -20) {
            s.obstacles.splice(i, 1);
          }
        }

        const remaining = Math.max(0, Math.ceil(GAME_DURATION - s.elapsed));
        setTimeLeft(remaining);

        if (s.status === 'PLAYING' && s.elapsed >= GAME_DURATION) {
          s.status = 'WON';
          setGameState('WON');
          setTimeLeft(0);
          playStorySfx('escapeVictory');
          winTimeoutId = window.setTimeout(() => {
            if (onWinRef.current) {
              onWinRef.current();
            }
          }, reducedMotion ? 400 : 1250);
        }
      } else if (s.status === 'WON') {
        s.celebHop += dt * 11;
      }

      // Render frame
      drawCorridor(ctx, s.scrollOffset);
      s.obstacles.forEach((obs) => drawObstacle(ctx, obs));
      drawTeacher(ctx, 44, GROUND_Y, s.stride * 0.85);
      drawChicken(
        ctx,
        146,
        s.chickenY,
        s.stride,
        s.status === 'WON',
        s.celebHop
      );

      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (winTimeoutId !== null) {
        window.clearTimeout(winTimeoutId);
      }
    };
  }, [initGameState, reducedMotion]);

  const formattedTimer = `00:${String(timeLeft).padStart(2, '0')}`;

  return (
    <div className="w-full max-w-[460px] mx-auto flex flex-col items-center">
      {/* Game HUD header */}
      <div className="w-full flex items-center justify-between px-1 mb-2.5">
        <span className="text-xs font-medium tracking-[0.22em] uppercase text-[#E6C98E]">
          ESCAPE!
        </span>
        <span className="text-sm font-mono tabular-nums tracking-wider text-[#D9DEE9]">
          {formattedTimer}
        </span>
      </div>

      {/* Playable Game Viewport */}
      <div
        onPointerDown={() => {
          if (gameState === 'PLAYING') {
            triggerJump();
          }
        }}
        className="relative w-full aspect-[2/1] rounded-sm overflow-hidden border border-[#D6B978]/35 bg-[#090D16] shadow-[0_0_32px_rgba(0,0,0,0.55)] touch-manipulation select-none cursor-pointer"
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
        />

        {/* Subtle status footer inside arena */}
        {gameState === 'PLAYING' && (
          <div className="absolute bottom-2 inset-x-0 flex justify-center pointer-events-none">
            <span className="text-[10px] tracking-[0.24em] uppercase text-[#D9DEE9]/65">
              JUMP! · SURVIVE
            </span>
          </div>
        )}

        {/* Funny Retry Overlay */}
        {gameState === 'CAUGHT' && (
          <div className="absolute inset-0 bg-[#070A12]/88 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center">
            <p className="font-display text-lg sm:text-xl text-[#E6C98E] mb-3">
              &ldquo;अरे जोकरवा! पकड़ा गया!&rdquo;
            </p>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                initGameState();
              }}
              className="cinematic-action-btn"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>TRY AGAIN</span>
            </button>
          </div>
        )}

        {/* Brief Victory Freeze Banner */}
        {gameState === 'WON' && (
          <div className="absolute top-3 inset-x-0 flex justify-center pointer-events-none">
            <span className="px-3 py-1 border border-[#E6C98E]/60 bg-[#0B0E16]/85 text-[11px] tracking-[0.22em] uppercase text-[#E6C98E]">
              ESCAPED!
            </span>
          </div>
        )}
      </div>

      {/* Dedicated mobile touchscreen Jump button */}
      <div className="mt-4 w-full flex flex-col items-center gap-2">
        <button
          type="button"
          onPointerDown={(e) => {
            e.preventDefault();
            triggerJump();
          }}
          disabled={gameState !== 'PLAYING'}
          className="cinematic-action-btn w-full max-w-[240px] min-h-[52px]"
          aria-label="Jump over obstacle"
        >
          <ArrowUp className="w-4 h-4" strokeWidth={2} />
          <span>JUMP!</span>
        </button>
        <p className="text-[11px] text-[#9AA3B5]/75 tracking-wide m-0">
          Tap screen or press Space / Up Arrow to jump
        </p>
      </div>
    </div>
  );
}
