import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ContinueButton from './ContinueButton.jsx';
import { playStorySfx, resumeSfxContext } from '../utils/sfx.js';

const CANDLE_COUNT = 5;

/**
 * Interactive birthday cake scene (Chapter 5, Stage 4).
 * Tap each candle to blow it out with smoke animation, then cut the cake.
 */
export default function InteractiveCake({
  onSoftConfetti,
  onCakeCutComplete,
  reducedMotion = false,
}) {
  const containerRef = useRef(null);
  const knifeRef = useRef(null);
  const sliceRef = useRef(null);
  const smokeRefs = useRef([]);

  const [litCandles, setLitCandles] = useState(
    Array.from({ length: CANDLE_COUNT }, () => true)
  );
  const [isCut, setIsCut] = useState(false);
  const [isCutting, setIsCutting] = useState(false);

  const remainingCount = litCandles.filter(Boolean).length;
  const allOut = remainingCount === 0;

  // Subtle ambient flame crackle while candles remain lit
  useEffect(() => {
    if (allOut || reducedMotion) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      playStorySfx('flameCrackle');
    }, 2400);

    return () => window.clearInterval(intervalId);
  }, [allOut, reducedMotion]);

  const handleBlowCandle = (index) => {
    if (!litCandles[index] || isCut) {
      return;
    }

    resumeSfxContext();
    playStorySfx('candleBlow');

    setLitCandles((prev) => {
      const next = [...prev];
      next[index] = false;
      if (next.every((v) => !v)) {
        window.setTimeout(() => playStorySfx('allCandlesOut'), 220);
      }
      return next;
    });

    const smokeEl = smokeRefs.current[index];
    if (smokeEl && !reducedMotion) {
      gsap.fromTo(
        smokeEl,
        { opacity: 0.85, y: 0, scale: 0.7 },
        {
          opacity: 0,
          y: -26,
          scale: 1.5,
          duration: 1.15,
          ease: 'power1.out',
        }
      );
    }
  };

  const handleCutCake = () => {
    if (!allOut || isCutting || isCut) {
      return;
    }

    resumeSfxContext();
    setIsCutting(true);
    playStorySfx('cakeCut');

    if (onSoftConfetti) {
      onSoftConfetti();
    }

    if (reducedMotion) {
      setIsCut(true);
      setIsCutting(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        setIsCut(true);
        setIsCutting(false);
      },
    });

    tl.fromTo(
      knifeRef.current,
      { opacity: 0, y: -48, rotation: -18 },
      { opacity: 1, y: 12, rotation: -4, duration: 0.55, ease: 'power2.in' }
    )
      .to(knifeRef.current, {
        y: 38,
        duration: 0.35,
        ease: 'power1.out',
      })
      .to(
        sliceRef.current,
        {
          x: 24,
          y: 4,
          rotation: 4,
          duration: 0.7,
          ease: 'power2.out',
        },
        '-=0.15'
      )
      .to(knifeRef.current, {
        opacity: 0,
        y: -24,
        duration: 0.45,
      });
  };

  return (
    <div
      ref={containerRef}
      className="w-full max-w-[380px] mx-auto flex flex-col items-center text-center"
    >
      <p className="font-display text-lg sm:text-xl text-[#E6C98E] mb-2">
        {allOut
          ? isCut
            ? 'Happy Birthday, Sahil!'
            : 'Make a wish, Sahil!'
          : 'Well, enough talking... It\u2019s time for cake!'}
      </p>

      <p className="text-xs tracking-wider text-[#9AA3B5] mb-5">
        {allOut
          ? isCut
            ? 'A sweet slice for a lifetime of memories.'
            : 'All candles are out — time to cut the cake.'
          : `Tap each candle to blow it out (${remainingCount} left)`}
      </p>

      {/* Interactive Cake Stage */}
      <div className="relative w-full max-w-[300px] h-[225px] flex flex-col items-center justify-end pb-3 select-none">
        {/* Animated Knife */}
        <div
          ref={knifeRef}
          className="absolute top-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none opacity-0"
          aria-hidden="true"
        >
          <svg width="26" height="90" viewBox="0 0 26 90" fill="none">
            <rect x="10" y="0" width="6" height="32" rx="3" fill="#D6B978" />
            <path d="M9 32H17L15 86C14 89 12 89 11 86L9 32Z" fill="#E2E8F0" />
          </svg>
        </div>

        {/* Row of 5 Tappable Candles */}
        <div className="relative z-10 flex items-end justify-center gap-1.5 sm:gap-2.5 -mb-2">
          {litCandles.map((isLit, index) => (
            <button
              key={index}
              type="button"
              onClick={() => handleBlowCandle(index)}
              disabled={!isLit || isCut}
              aria-label={
                isLit
                  ? `Blow out candle ${index + 1}`
                  : `Candle ${index + 1} extinguished`
              }
              className={`relative flex flex-col items-center justify-end min-w-[44px] min-h-[72px] pb-1 bg-transparent border-none ${
                isLit ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              {/* Smoke curl on extinguish */}
              <span
                ref={(el) => {
                  smokeRefs.current[index] = el;
                }}
                className="pointer-events-none absolute top-1 w-2.5 h-5 rounded-full bg-[#D9DEE9]/45 blur-[2px] opacity-0"
                aria-hidden="true"
              />

              {/* Flame */}
              <span
                className={`relative block w-3 h-5 mb-0.5 transition-opacity duration-200 ${
                  isLit ? 'opacity-100' : 'opacity-0'
                }`}
                aria-hidden="true"
              >
                <span className="absolute inset-0 rounded-full bg-amber-400/35 blur-xs animate-pulse" />
                <svg viewBox="0 0 12 20" className="w-full h-full">
                  <path
                    d="M6 1C8.5 5 10.5 8.5 10.5 12.2C10.5 15.6 8.5 18.5 6 18.5C3.5 18.5 1.5 15.6 1.5 12.2C1.5 8.5 3.5 5 6 1Z"
                    fill="#F59E0B"
                  />
                  <path
                    d="M6 6.5C7.3 9 8.2 10.8 8.2 12.8C8.2 14.8 7.2 16.5 6 16.5C4.8 16.5 3.8 14.8 3.8 12.8C3.8 10.8 4.7 9 6 6.5Z"
                    fill="#FEF3C7"
                  />
                </svg>
              </span>

              {/* Wick */}
              <span className="w-[1.5px] h-1.5 bg-[#9AA3B5]" aria-hidden="true" />

              {/* Candle body */}
              <span
                className="w-2.5 h-9 rounded-xs border border-[#E6C98E]/40"
                style={{
                  background:
                    index % 2 === 0
                      ? 'linear-gradient(180deg, #F4EDE0 0%, #D6B978 100%)'
                      : 'linear-gradient(180deg, #93C5FD 0%, #3B82F6 100%)',
                }}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>

        {/* Layered Birthday Cake + Separated Slice */}
        <div className="relative flex items-end justify-center">
          <svg
            width="220"
            height="108"
            viewBox="0 0 220 108"
            fill="none"
            className="overflow-visible"
            aria-hidden="true"
          >
            {/* Cake Plate */}
            <ellipse cx="110" cy="98" rx="98" ry="8" fill="#1E293B" stroke="#D6B978" strokeOpacity="0.45" />

            {/* Left / Main Cake Body */}
            <g>
              <rect x="34" y="42" width="112" height="50" rx="6" fill="#2A1D24" stroke="#D6B978" strokeOpacity="0.35" />
              <rect x="34" y="65" width="112" height="5" fill="#E6C98E" fillOpacity="0.3" />
              {/* Frosting top */}
              <path
                d="M34 46C34 41 38 38 43 38H146V52C140 55 134 50 128 53C121 56 115 50 108 54C101 57 94 50 86 53C78 56 71 50 63 53C55 56 46 50 34 52V46Z"
                fill="#F4EDE0"
              />
            </g>

            {/* Right / Sliceable Portion */}
            <g ref={sliceRef}>
              <rect x="146" y="42" width="40" height="50" rx="5" fill="#32222A" stroke="#D6B978" strokeOpacity="0.4" />
              <rect x="146" y="65" width="40" height="5" fill="#E6C98E" fillOpacity="0.3" />
              <path
                d="M146 38H177C182 38 186 41 186 46V52C180 55 173 50 166 53C159 56 152 51 146 52V38Z"
                fill="#F4EDE0"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Action Button */}
      <div className="mt-5 min-h-[48px]">
        {allOut && !isCut && (
          <ContinueButton
            label="LET'S CUT THE CAKE!"
            onClick={handleCutCake}
            disabled={isCutting}
            showArrow={false}
          />
        )}

        {isCut && (
          <ContinueButton
            label="Read Final Note"
            onClick={onCakeCutComplete}
          />
        )}
      </div>
    </div>
  );
}
