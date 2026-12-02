import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import EscapeGame from '../components/EscapeGame.jsx';
import ConfettiOverlay from '../components/ConfettiOverlay.jsx';
import InteractiveCake from '../components/InteractiveCake.jsx';
import ContinueButton from '../components/ContinueButton.jsx';
import { playStorySfx, resumeSfxContext } from '../utils/sfx.js';

const FINAL_LETTER_PARAGRAPHS = [
  'To the one who made me, the ME.',
  'To the one who made our friendship, the FRIENDSHIP.',
  "From those ordinary journeys home to disturbing Pankaj Sir's maths classes, from sharing jokes to getting into trouble together — every memory has become a part of my story.",
  'Life may take us in different directions, and we may become different versions of ourselves.',
  "But I'll always be grateful for the person who helped create the version of me that I am today.",
  'Thank you for being part of my story.',
  "And here's to making many more memories together.",
  'Happy Birthday, my permanent partner in crime! ❤️',
];

function MiniChickenSvg({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <rect x="7" y="19" width="8" height="12" rx="2.5" fill="#3B82F6" stroke="#93C5FD" strokeWidth="1" />
      <ellipse cx="22" cy="28" rx="11" ry="9" fill="#F8FAFC" />
      <circle cx="29" cy="18" r="7" fill="#F8FAFC" />
      <circle cx="28" cy="10" r="2.5" fill="#EF4444" />
      <circle cx="31.5" cy="11" r="2.2" fill="#EF4444" />
      <polygon points="35,17 41,19 35,21" fill="#F59E0B" />
      <circle cx="31" cy="17" r="1.3" fill="#0B0E16" />
      <line x1="19" y1="36" x2="19" y2="43" stroke="#F59E0B" strokeWidth="2" />
      <line x1="25" y1="36" x2="25" y2="43" stroke="#F59E0B" strokeWidth="2" />
    </svg>
  );
}

/**
 * Chapter 05 — A New Chapter Begins
 * 5-stage interactive finale: Intro Chase -> Escape Game -> Birthday Surprise -> Cake -> Final Letter.
 */
export default function ChapterFiveFinale({
  stageIndex,
  onChangeStage,
  onBackToChapterFour,
  onReplayStory,
  reducedMotion = false,
}) {
  const stageContainerRef = useRef(null);
  const onChangeStageRef = useRef(onChangeStage);
  onChangeStageRef.current = onChangeStage;

  const [countdownText, setCountdownText] = useState('3');
  const [softCakeConfetti, setSoftCakeConfetti] = useState(false);
  const [letterDone, setLetterDone] = useState(reducedMotion);
  const [surpriseReady, setSurpriseReady] = useState(reducedMotion);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [stageIndex]);

  // Stage 1: Animated chase intro + 3... 2... 1... RUN! countdown
  useEffect(() => {
    if (stageIndex !== 0) {
      return undefined;
    }

    const scope = stageContainerRef.current;
    if (!scope) {
      return undefined;
    }

    setCountdownText('3');
    playStorySfx('challengeIntro');

    const timers = [];

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        setCountdownText('RUN!');
        timers.push(window.setTimeout(() => onChangeStageRef.current(1), 900));
        return;
      }

      gsap.fromTo(
        '.ch5-intro-chicken',
        { x: -120, opacity: 0 },
        { x: 42, opacity: 1, duration: 0.9, ease: 'power2.out' }
      );
      gsap.fromTo(
        '.ch5-intro-teacher',
        { x: -160, opacity: 0 },
        { x: -42, opacity: 1, duration: 1.0, delay: 0.25, ease: 'power2.out' }
      );
      gsap.to('.ch5-chase-bob', {
        y: -5,
        duration: 0.22,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.fromTo(
        '.ch5-intro-line',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, stagger: 0.35, duration: 0.5, delay: 0.35 }
      );
    }, scope);

    timers.push(
      window.setTimeout(() => {
        setCountdownText('3');
        playStorySfx('countdownBeep');
      }, 1900)
    );
    timers.push(
      window.setTimeout(() => {
        setCountdownText('2');
        playStorySfx('countdownBeep');
      }, 2650)
    );
    timers.push(
      window.setTimeout(() => {
        setCountdownText('1');
        playStorySfx('countdownBeep');
      }, 3400)
    );
    timers.push(
      window.setTimeout(() => {
        setCountdownText('RUN!');
        playStorySfx('countdownGo');
      }, 4150)
    );
    timers.push(
      window.setTimeout(() => {
        onChangeStageRef.current(1);
      }, 4850)
    );

    return () => {
      ctx.revert();
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [stageIndex, reducedMotion]);

  // Stage 3: Birthday Surprise reveal animation + celebratory SFX
  useEffect(() => {
    if (stageIndex !== 2) {
      return undefined;
    }

    setSurpriseReady(reducedMotion);
    playStorySfx('confettiSparkle');

    const scope = stageContainerRef.current;
    if (!scope) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        setSurpriseReady(true);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => setSurpriseReady(true),
      });

      tl.fromTo('.ch5-mission-badge', { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.5 })
        .fromTo(
          '.ch5-bday-title',
          { opacity: 0, scale: 0.78 },
          { opacity: 1, scale: 1, duration: 0.75, ease: 'back.out(1.7)' }
        )
        .fromTo(
          '.ch5-bday-sub',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, stagger: 0.45, duration: 0.55 }
        )
        .fromTo('.ch5-bday-cta', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.45 });

      gsap.to('.ch5-celeb-chicken', {
        y: -10,
        duration: 0.38,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, scope);

    return () => ctx.revert();
  }, [stageIndex, reducedMotion]);

  // Stage 4: Reset soft confetti flag on entry
  useEffect(() => {
    if (stageIndex === 3) {
      setSoftCakeConfetti(false);
    }
  }, [stageIndex]);

  // Stage 5: Final Thank-You Letter reveal + warm chord
  useEffect(() => {
    if (stageIndex !== 4) {
      return undefined;
    }

    setLetterDone(reducedMotion);
    playStorySfx('finalRevealChord');

    const scope = stageContainerRef.current;
    if (!scope) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (reducedMotion) {
        setLetterDone(true);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => setLetterDone(true),
      });

      tl.fromTo('.ch5-letter-head', { opacity: 0, y: 10 }, { opacity: 1, y: 0, stagger: 0.4, duration: 0.65 })
        .fromTo(
          '.ch5-letter-para',
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, stagger: 0.5, duration: 0.65 }
        )
        .fromTo(
          '.ch5-letter-ending',
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.8 },
          '+=0.3'
        )
        .fromTo(
          '.ch5-letter-actions',
          { opacity: 0 },
          { opacity: 1, duration: 0.55 }
        );
    }, scope);

    return () => ctx.revert();
  }, [stageIndex, reducedMotion]);

  return (
    <section
      ref={stageContainerRef}
      className="story-stage"
      aria-label="Chapter 5: A New Chapter Begins"
    >
      {/* Confetti Layers */}
      <ConfettiOverlay
        active={stageIndex === 2}
        mode="burst"
        reducedMotion={reducedMotion}
      />
      <ConfettiOverlay
        active={stageIndex === 3 && softCakeConfetti}
        mode="soft"
        reducedMotion={reducedMotion}
      />

      <div className="story-memory-body">
        {/* STAGE 1: Unexpected Challenge & Chase Intro */}
        {stageIndex === 0 && (
          <div className="w-full flex flex-col items-center">
            <div className="relative w-full max-w-[340px] sm:max-w-[440px] h-[145px] mb-5 overflow-hidden rounded-sm border border-[#D6B978]/20 bg-[#070A12]/70 flex items-end justify-center pb-4">
              {/* Oversized teacher with stick */}
              <div className="ch5-intro-teacher ch5-chase-bob relative flex items-end">
                <svg viewBox="0 0 60 90" className="w-14 h-22" fill="none" aria-hidden="true">
                  <circle cx="24" cy="18" r="10" fill="#D9DEE9" />
                  <rect x="10" y="30" width="28" height="36" rx="8" fill="#D9DEE9" />
                  <line x1="17" y1="66" x2="14" y2="86" stroke="#9AA3B5" strokeWidth="4" />
                  <line x1="30" y1="66" x2="34" y2="86" stroke="#9AA3B5" strokeWidth="4" />
                  <line x1="36" y1="42" x2="56" y2="18" stroke="#D6B978" strokeWidth="3" />
                </svg>
              </div>

              {/* Cartoon chicken with bag */}
              <div className="ch5-intro-chicken ch5-chase-bob relative flex items-end">
                <MiniChickenSvg className="w-12 h-12" />
              </div>
            </div>

            <p className="ch5-intro-line font-display text-xl sm:text-2xl text-[#E6C98E] mb-2">
              &ldquo;कि रे जोकरवा, भाग!&rdquo;
            </p>
            <p className="ch5-intro-line text-xs tracking-[0.22em] uppercase text-amber-200/90 font-semibold mb-3">
              PANKAJ SIR HAS CAUGHT YOU!
            </p>
            <p className="ch5-intro-line story-narration-line">
              One last challenge awaits.
            </p>
            <p className="ch5-intro-line text-sm tracking-[0.2em] uppercase text-[#E6C98E] font-medium my-1">
              RUN FOR YOUR LIFE!
            </p>
            <p className="ch5-intro-line text-xs text-[#9AA3B5] mb-5">
              A familiar classroom memory has returned.
            </p>

            {/* Countdown */}
            <div className="min-h-[58px] flex items-center justify-center">
              <span className="font-display text-4xl sm:text-5xl text-[#E6C98E] tracking-widest drop-shadow-[0_0_20px_rgba(230,201,142,0.35)]">
                {countdownText}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-4">
              <button
                type="button"
                onClick={onBackToChapterFour}
                className="story-prev-btn text-xs"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  resumeSfxContext();
                  onChangeStage(1);
                }}
                className="text-xs tracking-wider uppercase text-[#9AA3B5] hover:text-[#E6C98E] underline underline-offset-4 cursor-pointer bg-transparent border-none py-2 px-2"
              >
                Start Now
              </button>
            </div>
          </div>
        )}

        {/* STAGE 2: Escape Game */}
        {stageIndex === 1 && (
          <EscapeGame
            onWin={() => onChangeStage(2)}
            reducedMotion={reducedMotion}
          />
        )}

        {/* STAGE 3: Birthday Surprise */}
        {stageIndex === 2 && (
          <div className="relative w-full flex flex-col items-center py-2">
            <span className="ch5-mission-badge text-[11px] tracking-[0.28em] uppercase text-[#E6C98E] border border-[#E6C98E]/45 px-3.5 py-1 mb-4 bg-[#E6C98E]/10">
              MISSION PASSED!
            </span>

            <div className="relative flex flex-col items-center mb-5">
              <div
                className="absolute -inset-6 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(230, 201, 142, 0.22) 0%, transparent 68%)',
                }}
                aria-hidden="true"
              />
              <h1 className="ch5-bday-title relative font-display text-3xl sm:text-5xl text-[#F4EDE0] tracking-tight text-balance">
                HAPPY BIRTHDAY, SAHIL!
              </h1>
            </div>

            <div className="space-y-3 max-w-md mb-7">
              <p className="ch5-bday-sub font-display italic text-lg sm:text-xl text-[#E6C98E]">
                To the one who made me, the ME.
              </p>
              <p className="ch5-bday-sub font-display italic text-lg sm:text-xl text-[#E6C98E]">
                Who made our friendship, the FRIENDSHIP.
              </p>
              <p className="ch5-bday-sub text-sm text-[#9AA3B5] pt-1">
                A surprise after four chapters of memories.
              </p>
            </div>

            <div className="ch5-bday-cta">
              <ContinueButton
                label="Time for Cake"
                onClick={() => onChangeStage(3)}
                disabled={!surpriseReady}
              />
            </div>

            {/* Celebratory chicken in corner */}
            <div
              className="ch5-celeb-chicken fixed bottom-5 right-5 z-20 pointer-events-none opacity-90"
              aria-hidden="true"
            >
              <MiniChickenSvg className="w-12 h-12" />
            </div>
          </div>
        )}

        {/* STAGE 4: Interactive Birthday Cake */}
        {stageIndex === 3 && (
          <InteractiveCake
            onSoftConfetti={() => setSoftCakeConfetti(true)}
            onCakeCutComplete={() => onChangeStage(4)}
            reducedMotion={reducedMotion}
          />
        )}

        {/* STAGE 5: Final Thank-You Letter */}
        {stageIndex === 4 && (
          <div className="w-full max-w-[34rem] mx-auto flex flex-col items-center pb-10">
            <p className="ch5-letter-head font-display italic text-lg sm:text-xl text-[#E6C98E] mb-2">
              To the one who made me, the ME. ❤️
            </p>
            <h1 className="ch5-letter-head font-display text-2xl sm:text-4xl text-[#F4EDE0] mb-6">
              Happy Birthday, Sahil!
            </h1>

            <div className="story-hairline !mt-0 !mb-6" aria-hidden="true" />

            <div className="story-prose-block text-center">
              {FINAL_LETTER_PARAGRAPHS.map((para, idx) => (
                <p key={idx} className="ch5-letter-para story-narration-line">
                  {para}
                </p>
              ))}
            </div>

            <p className="ch5-letter-ending mt-8 font-display italic text-base sm:text-lg text-[#E6C98E] tracking-wide">
              Our story doesn&apos;t end here...
            </p>

            {letterDone && (
              <div className="ch5-letter-actions mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => onChangeStage(0)}
                  className="story-prev-btn"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay Game &amp; Cake</span>
                </button>
                <ContinueButton
                  label="Revisit Story"
                  onClick={onReplayStory}
                  showArrow={false}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
