import gsap from 'gsap';

/**
 * Animates paragraph lines entering the memory stage.
 * Reveals the Next button only after the text choreography completes.
 */
export function animateParagraphIn({
  scope,
  leadEl,
  lineEls,
  stanzaEls,
  previewEl,
  nextButtonEl,
  textMode = 'line-by-line',
  reducedMotion = false,
  onComplete,
}) {
  const ctx = gsap.context(() => {
    const validLines = (lineEls || []).filter(Boolean);
    const validStanza = (stanzaEls || []).filter(Boolean);

    if (reducedMotion) {
      if (leadEl) gsap.set(leadEl, { opacity: 1, y: 0 });
      if (validLines.length) gsap.set(validLines, { opacity: 1, y: 0 });
      if (validStanza.length) gsap.set(validStanza, { opacity: 1, y: 0 });
      if (previewEl) gsap.set(previewEl, { opacity: 1, y: 0 });
      if (nextButtonEl) gsap.set(nextButtonEl, { opacity: 1, y: 0 });
      if (onComplete) onComplete();
      return;
    }

    if (leadEl) gsap.set(leadEl, { opacity: 0, y: 12 });
    if (validLines.length) gsap.set(validLines, { opacity: 0, y: 12 });
    if (validStanza.length) gsap.set(validStanza, { opacity: 0, y: 10 });
    if (previewEl) gsap.set(previewEl, { opacity: 0, y: 10 });
    if (nextButtonEl) gsap.set(nextButtonEl, { opacity: 0, y: 8 });

    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      },
    });

    let cursor = 0.12;

    if (leadEl) {
      tl.to(
        leadEl,
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
        },
        cursor
      );
      cursor += 0.8;
    }

    const lineDuration =
      textMode === 'slow-fade'
        ? 0.72
        : textMode === 'short-bursts'
        ? 0.45
        : 0.56;

    const lineGap =
      textMode === 'slow-fade'
        ? 0.52
        : textMode === 'short-bursts'
        ? 0.38
        : textMode === 'lead-first'
        ? 0.62
        : 0.45;

    validLines.forEach((el, index) => {
      const isFirstSoloLine = textMode === 'lead-first' && !leadEl && index === 0;
      const isPauseFinale =
        textMode === 'pause-finale' && index === validLines.length - 1;

      if (isPauseFinale) {
        cursor += 0.32;
      }

      tl.to(
        el,
        {
          opacity: 1,
          y: 0,
          duration: isFirstSoloLine ? 0.72 : lineDuration,
          ease: 'power2.out',
        },
        cursor
      );

      cursor += isFirstSoloLine ? 0.85 : lineGap;
    });

    if (validStanza.length) {
      cursor += 0.25;
      validStanza.forEach((el) => {
        tl.to(
          el,
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            ease: 'power2.out',
          },
          cursor
        );
        cursor += 0.55;
      });
    }

    if (previewEl) {
      tl.to(
        previewEl,
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: 'power2.out',
        },
        cursor
      );
      cursor += 0.45;
    }

    if (nextButtonEl) {
      tl.to(
        nextButtonEl,
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power2.out',
        },
        cursor + 0.08
      );
    }
  }, scope);

  return () => ctx.revert();
}

/**
 * Paragraph exit: fade + slight downward movement.
 */
export function animateParagraphOut(targets, { reducedMotion = false } = {}) {
  const validTargets = Array.isArray(targets)
    ? targets.filter(Boolean)
    : targets
    ? [targets]
    : [];

  if (validTargets.length === 0) {
    return Promise.resolve();
  }

  if (reducedMotion) {
    gsap.set(validTargets, { opacity: 0 });
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    gsap.to(validTargets, {
      opacity: 0,
      y: 10,
      duration: 0.42,
      ease: 'power2.in',
      onComplete: resolve,
    });
  });
}

/**
 * Chapter transition: cinematic fade (1.6s total) between chapters.
 */
export function runChapterFadeTransition({
  overlayEl,
  reducedMotion = false,
  onMidpoint,
}) {
  if (!overlayEl || reducedMotion) {
    if (onMidpoint) onMidpoint();
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const tl = gsap.timeline({ onComplete: resolve });
    tl.fromTo(
      overlayEl,
      { opacity: 0 },
      { opacity: 1, duration: 0.75, ease: 'power2.inOut' }
    )
      .call(() => {
        if (onMidpoint) onMidpoint();
      })
      .to(overlayEl, {
        opacity: 1,
        duration: 0.3,
      })
      .to(overlayEl, {
        opacity: 0,
        duration: 0.75,
        ease: 'power2.inOut',
      });
  });
}
