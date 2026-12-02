import gsap from 'gsap';

/**
 * Builds the signature GSAP welcome choreography.
 * Uses clip-path reveal so the original greeting never shifts position.
 */
export function runWelcomeTimeline({
  scope,
  greetingEl,
  imaginationEl,
  inlineRuleEl,
  sweepBeamEl,
  memorableMaskEl,
  ctaEl,
  reducedMotion = false,
  onComplete,
}) {
  const ctx = gsap.context(() => {
    if (reducedMotion) {
      gsap.set([greetingEl, imaginationEl, ctaEl], {
        opacity: 1,
        y: 0,
        clearProps: 'transform',
      });
      gsap.set(imaginationEl, {
        color: '#F4EDE0',
        textShadow: '0 0 26px rgba(230, 201, 142, 0.24)',
      });
      gsap.set(inlineRuleEl, {
        opacity: 0.85,
        scaleX: 1,
      });
      gsap.set(sweepBeamEl, {
        opacity: 0.14,
        scaleX: 1,
      });
      gsap.set(memorableMaskEl, {
        opacity: 1,
        clipPath: 'inset(0 0% 0 0)',
      });

      if (onComplete) {
        onComplete();
      }
      return;
    }

    // Initial pre-animation state
    gsap.set(greetingEl, { opacity: 0, y: 10 });
    gsap.set(imaginationEl, { opacity: 0, y: 14 });
    gsap.set(inlineRuleEl, { opacity: 0, scaleX: 0 });
    gsap.set(sweepBeamEl, { opacity: 0, scaleX: 0 });
    gsap.set(memorableMaskEl, {
      opacity: 1,
      clipPath: 'inset(0 100% 0 0)',
    });
    gsap.set(ctaEl, { opacity: 0, y: 10 });

    const tl = gsap.timeline({
      defaults: { ease: 'power2.out' },
      onComplete: () => {
        if (onComplete) {
          onComplete();
        }
      },
    });

    // 0.5s - 1.1s: Greeting text fades in
    tl.to(
      greetingEl,
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
      },
      0.5
    );

    // 1.1s - 1.7s: Main "imagination." phrase settles into position
    tl.to(
      imaginationEl,
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        ease: 'power3.out',
      },
      1.1
    );

    // 1.7s - 2.2s: "imagination." becomes luminously prominent
    tl.to(
      imaginationEl,
      {
        color: '#F4EDE0',
        textShadow: '0 0 28px rgba(230, 201, 142, 0.28)',
        duration: 0.5,
        ease: 'sine.inOut',
      },
      1.7
    );

    // 2.2s - 3.0s: Thin golden horizontal line sweeps across the screen
    tl.to(
      sweepBeamEl,
      {
        opacity: 0.78,
        scaleX: 1,
        duration: 0.8,
        ease: 'power2.inOut',
      },
      2.2
    );

    // Inline golden hairline bridges "imagination." and "Memorable Imagination"
    tl.to(
      inlineRuleEl,
      {
        opacity: 0.85,
        scaleX: 1,
        duration: 0.5,
        ease: 'power2.out',
      },
      2.45
    );

    // 2.7s - 3.6s: Synchronized clip-path horizontal reveal of "Memorable Imagination"
    tl.to(
      memorableMaskEl,
      {
        clipPath: 'inset(0 0% 0 0)',
        duration: 0.9,
        ease: 'power2.inOut',
      },
      2.7
    );

    // Gently settle the full-screen golden beam after sweep finishes
    tl.to(
      sweepBeamEl,
      {
        opacity: 0.14,
        duration: 0.85,
        ease: 'sine.out',
      },
      3.1
    );

    // 3.8s - 4.5s: "Let's Go" button appears
    tl.to(
      ctaEl,
      {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power2.out',
      },
      3.8
    );
  }, scope);

  return () => ctx.revert();
}
