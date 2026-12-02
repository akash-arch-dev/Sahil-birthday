import { useEffect, useRef, useState } from 'react';
import ContinueButton from '../components/ContinueButton.jsx';
import { runWelcomeTimeline } from '../animations/welcome.js';
import { transitionOutScene } from '../animations/transitions.js';

/**
 * Full-viewport cinematic welcome scene.
 * Plays the signature horizontal reveal animation once per page load.
 */
export default function WelcomeScene({
  hasPlayed,
  onAnimationComplete,
  onStartStory,
  reducedMotion,
}) {
  const stageRef = useRef(null);
  const greetingRef = useRef(null);
  const imaginationRef = useRef(null);
  const inlineRuleRef = useRef(null);
  const sweepBeamRef = useRef(null);
  const memorableMaskRef = useRef(null);
  const ctaRef = useRef(null);

  const initialHasPlayedRef = useRef(hasPlayed);
  const onAnimationCompleteRef = useRef(onAnimationComplete);
  onAnimationCompleteRef.current = onAnimationComplete;

  const [isReady, setIsReady] = useState(hasPlayed || reducedMotion);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const cleanup = runWelcomeTimeline({
      scope: stageRef,
      greetingEl: greetingRef.current,
      imaginationEl: imaginationRef.current,
      inlineRuleEl: inlineRuleRef.current,
      sweepBeamEl: sweepBeamRef.current,
      memorableMaskEl: memorableMaskRef.current,
      ctaEl: ctaRef.current,
      reducedMotion: reducedMotion || initialHasPlayedRef.current,
      onComplete: () => {
        setIsReady(true);
        if (onAnimationCompleteRef.current) {
          onAnimationCompleteRef.current();
        }
      },
    });

    return cleanup;
  }, [reducedMotion]);

  const handleLetsGo = async () => {
    if (!isReady || isExiting) {
      return;
    }

    setIsExiting(true);

    // Trigger background music immediately inside the user click gesture
    if (onStartStory) {
      onStartStory('start-audio');
    }

    await transitionOutScene(stageRef.current, { reducedMotion });

    if (onStartStory) {
      onStartStory('enter-story');
    }
  };

  return (
    <section
      ref={stageRef}
      className="welcome-stage"
      aria-label="Welcome"
    >
      <div className="welcome-lockup">
        <p ref={greetingRef} className="welcome-greeting-line">
          Hey Sahil, welcome to the world of
        </p>

        <h1 className="welcome-reveal-row m-0">
          <span ref={imaginationRef} className="welcome-imagination-word">
            imagination.
          </span>

          <span
            ref={inlineRuleRef}
            className="welcome-inline-rule hidden md:block"
            aria-hidden="true"
          />

          <span
            ref={memorableMaskRef}
            className="welcome-memorable-mask"
          >
            <span className="welcome-memorable-text">
              Memorable Imagination
            </span>
          </span>

          <span className="welcome-sweep-track" aria-hidden="true">
            <span ref={sweepBeamRef} className="welcome-sweep-beam" />
          </span>
        </h1>

        <div className="welcome-cta-wrapper">
          <ContinueButton
            ref={ctaRef}
            label="Let's Go"
            onClick={handleLetsGo}
            disabled={!isReady || isExiting}
            ariaLabel="Begin the story"
          />
        </div>
      </div>
    </section>
  );
}
