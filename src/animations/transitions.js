import gsap from 'gsap';

/**
 * Smoothly fades a scene out using compositor-only properties.
 */
export function transitionOutScene(element, { reducedMotion = false } = {}) {
  if (!element) {
    return Promise.resolve();
  }

  if (reducedMotion) {
    gsap.set(element, { opacity: 0 });
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    gsap.to(element, {
      opacity: 0,
      y: -10,
      duration: 0.6,
      ease: 'power2.inOut',
      onComplete: resolve,
    });
  });
}

/**
 * Smoothly reveals an entering scene using compositor-only properties.
 */
export function transitionInScene(element, { reducedMotion = false } = {}) {
  if (!element) {
    return () => {};
  }

  if (reducedMotion) {
    gsap.set(element, { opacity: 1, y: 0 });
    return () => {};
  }

  const tween = gsap.fromTo(
    element,
    { opacity: 0, y: 12 },
    {
      opacity: 1,
      y: 0,
      duration: 0.75,
      ease: 'power2.out',
      clearProps: 'transform',
    }
  );

  return () => tween.kill();
}
