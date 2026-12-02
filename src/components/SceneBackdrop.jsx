import { memo } from 'react';

const BACKDROP_STYLES = {
  'dim-blue-window': {
    gradient:
      'radial-gradient(ellipse 75% 65% at 72% 28%, rgba(42, 72, 128, 0.22), rgba(7, 10, 17, 0.96) 68%), linear-gradient(180deg, #06080E 0%, #090D16 100%)',
    accent: 'linear-gradient(135deg, rgba(84, 130, 210, 0.08) 0%, transparent 55%)',
  },
  'school-corridor': {
    gradient:
      'radial-gradient(ellipse 70% 60% at 50% 35%, rgba(56, 82, 130, 0.28), rgba(11, 15, 24, 0.96) 72%), linear-gradient(180deg, #0A0E18 0%, #101726 100%)',
    accent: 'linear-gradient(90deg, rgba(214, 185, 120, 0.06) 0%, transparent 45%, rgba(214, 185, 120, 0.06) 100%)',
  },
  'warm-courtyard': {
    gradient:
      'radial-gradient(ellipse 80% 65% at 50% 30%, rgba(164, 122, 66, 0.24), rgba(14, 17, 26, 0.96) 75%), linear-gradient(180deg, #0E121C 0%, #151822 100%)',
    accent: 'radial-gradient(circle at 50% 38%, rgba(230, 201, 142, 0.12), transparent 60%)',
  },
  'warm-radiance': {
    gradient:
      'radial-gradient(ellipse 85% 70% at 50% 36%, rgba(212, 162, 86, 0.28), rgba(15, 17, 25, 0.94) 76%), linear-gradient(180deg, #11141E 0%, #191B24 100%)',
    accent: 'radial-gradient(circle at 50% 42%, rgba(235, 204, 138, 0.18), transparent 58%)',
  },
  'classroom-chalkboard': {
    gradient:
      'radial-gradient(ellipse 75% 60% at 50% 32%, rgba(44, 78, 68, 0.34), rgba(11, 15, 22, 0.96) 74%), linear-gradient(180deg, #0D1418 0%, #10161F 100%)',
    accent: 'radial-gradient(circle at 50% 35%, rgba(214, 185, 120, 0.08), transparent 62%)',
  },
  'warm-dark-cinematic': {
    gradient:
      'radial-gradient(ellipse 68% 58% at 50% 38%, rgba(124, 92, 48, 0.22), rgba(9, 12, 19, 0.97) 72%), linear-gradient(180deg, #0A0D15 0%, #0E1018 100%)',
    accent: 'radial-gradient(circle at 50% 40%, rgba(230, 201, 142, 0.1), transparent 55%)',
  },
  'golden-evening-road': {
    gradient:
      'radial-gradient(ellipse 90% 60% at 50% 45%, rgba(196, 136, 62, 0.32), rgba(13, 14, 22, 0.95) 75%), linear-gradient(180deg, #101320 0%, #1A1618 100%)',
    accent: 'linear-gradient(180deg, transparent 25%, rgba(230, 188, 114, 0.14) 55%, rgba(14, 13, 18, 0.8) 100%)',
  },
  'desaturated-corridor': {
    gradient:
      'radial-gradient(ellipse 72% 58% at 50% 34%, rgba(74, 86, 108, 0.24), rgba(11, 14, 21, 0.96) 72%), linear-gradient(180deg, #0B0E15 0%, #12161E 100%)',
    accent: 'linear-gradient(90deg, rgba(160, 174, 196, 0.05) 0%, transparent 50%, rgba(160, 174, 196, 0.05) 100%)',
  },
  'playful-comic-corridor': {
    gradient:
      'radial-gradient(ellipse 76% 62% at 50% 34%, rgba(102, 82, 136, 0.24), rgba(12, 15, 24, 0.95) 72%), linear-gradient(180deg, #0E121E 0%, #151828 100%)',
    accent: 'radial-gradient(circle at 50% 38%, rgba(230, 201, 142, 0.11), transparent 62%)',
  },
  'afternoon-school-road': {
    gradient:
      'radial-gradient(ellipse 84% 62% at 62% 32%, rgba(186, 140, 74, 0.28), rgba(13, 16, 24, 0.95) 74%), linear-gradient(180deg, #101522 0%, #18171D 100%)',
    accent: 'linear-gradient(160deg, rgba(230, 194, 128, 0.12) 0%, transparent 55%)',
  },
  'gaming-dusk': {
    gradient:
      'radial-gradient(ellipse 78% 64% at 50% 36%, rgba(44, 88, 142, 0.32), rgba(10, 13, 22, 0.96) 74%), linear-gradient(180deg, #090E1A 0%, #111829 100%)',
    accent: 'radial-gradient(circle at 50% 38%, rgba(214, 185, 120, 0.12), transparent 58%)',
  },
  'golden-sunset-road': {
    gradient:
      'radial-gradient(ellipse 92% 62% at 50% 42%, rgba(208, 132, 64, 0.34), rgba(14, 13, 20, 0.95) 76%), linear-gradient(180deg, #13131E 0%, #1B1516 100%)',
    accent: 'radial-gradient(circle at 50% 44%, rgba(236, 186, 108, 0.16), transparent 60%)',
  },
  'duo-montage': {
    gradient:
      'radial-gradient(ellipse 82% 64% at 50% 36%, rgba(148, 112, 68, 0.28), rgba(12, 14, 22, 0.95) 74%), linear-gradient(180deg, #0E121D 0%, #161620 100%)',
    accent: 'radial-gradient(circle at 50% 40%, rgba(230, 201, 142, 0.13), transparent 58%)',
  },
  'warm-classroom-bench': {
    gradient:
      'radial-gradient(ellipse 80% 62% at 50% 36%, rgba(162, 120, 62, 0.3), rgba(12, 14, 21, 0.95) 75%), linear-gradient(180deg, #11141E 0%, #17151A 100%)',
    accent: 'radial-gradient(circle at 50% 40%, rgba(230, 201, 142, 0.16), transparent 62%)',
  },
  'golden-classroom-desk': {
    gradient:
      'radial-gradient(ellipse 82% 62% at 50% 34%, rgba(192, 142, 68, 0.3), rgba(13, 15, 22, 0.95) 75%), linear-gradient(180deg, #12141E 0%, #19161B 100%)',
    accent: 'radial-gradient(circle at 50% 38%, rgba(235, 202, 134, 0.16), transparent 60%)',
  },
  'maths-classroom': {
    gradient:
      'radial-gradient(ellipse 76% 60% at 50% 32%, rgba(48, 86, 72, 0.34), rgba(10, 14, 21, 0.96) 74%), linear-gradient(180deg, #0C1418 0%, #11181F 100%)',
    accent: 'radial-gradient(circle at 50% 35%, rgba(214, 185, 120, 0.1), transparent 62%)',
  },
  'exam-hall-split': {
    gradient:
      'radial-gradient(ellipse 78% 60% at 50% 36%, rgba(112, 96, 68, 0.28), rgba(11, 14, 21, 0.96) 75%), linear-gradient(180deg, #0E121B 0%, #151720 100%)',
    accent: 'linear-gradient(90deg, rgba(217, 222, 233, 0.05) 0%, transparent 50%, rgba(230, 201, 142, 0.07) 100%)',
  },
  'coding-monitor-dark': {
    gradient:
      'radial-gradient(ellipse 70% 58% at 50% 35%, rgba(32, 78, 122, 0.3), rgba(7, 10, 18, 0.97) 72%), linear-gradient(180deg, #070A12 0%, #0B111E 100%)',
    accent: 'radial-gradient(circle at 50% 38%, rgba(112, 188, 240, 0.12), transparent 58%)',
  },
  'new-school-muted-blue': {
    gradient:
      'radial-gradient(ellipse 76% 62% at 50% 34%, rgba(58, 84, 134, 0.28), rgba(10, 14, 22, 0.96) 74%), linear-gradient(180deg, #0B101C 0%, #101728 100%)',
    accent: 'linear-gradient(180deg, rgba(116, 152, 214, 0.08) 0%, transparent 60%)',
  },
  'muted-reflection-slate': {
    gradient:
      'radial-gradient(ellipse 72% 58% at 50% 36%, rgba(62, 74, 96, 0.26), rgba(9, 12, 19, 0.97) 74%), linear-gradient(180deg, #0A0D15 0%, #111520 100%)',
    accent: 'radial-gradient(circle at 50% 40%, rgba(148, 163, 184, 0.07), transparent 60%)',
  },
  'quiet-golden-echo': {
    gradient:
      'radial-gradient(ellipse 68% 58% at 50% 38%, rgba(76, 70, 68, 0.24), rgba(8, 10, 16, 0.97) 74%), linear-gradient(180deg, #080B13 0%, #0E111B 100%)',
    accent: 'radial-gradient(circle at 60% 42%, rgba(230, 201, 142, 0.09), transparent 55%)',
  },
  'streetlight-reunion-amber': {
    gradient:
      'radial-gradient(ellipse 88% 64% at 50% 34%, rgba(206, 148, 68, 0.34), rgba(13, 13, 20, 0.95) 75%), linear-gradient(180deg, #11131D 0%, #1A1514 100%)',
    accent: 'radial-gradient(circle at 50% 35%, rgba(240, 202, 128, 0.2), transparent 58%)',
  },
  'corridor-chase-dark': {
    gradient:
      'radial-gradient(ellipse 76% 60% at 50% 36%, rgba(44, 68, 114, 0.28), rgba(7, 10, 17, 0.97) 74%), linear-gradient(180deg, #070A12 0%, #0E1526 100%)',
    accent: 'linear-gradient(90deg, rgba(239, 68, 68, 0.06) 0%, transparent 45%, rgba(230, 201, 142, 0.06) 100%)',
  },
  'birthday-celebration-gold': {
    gradient:
      'radial-gradient(ellipse 86% 68% at 50% 34%, rgba(212, 162, 74, 0.32), rgba(11, 13, 22, 0.95) 74%), linear-gradient(180deg, #0E111C 0%, #1A1614 100%)',
    accent: 'radial-gradient(circle at 50% 36%, rgba(242, 208, 134, 0.2), transparent 60%)',
  },
  'cake-warm-glow': {
    gradient:
      'radial-gradient(ellipse 78% 60% at 50% 42%, rgba(196, 134, 58, 0.28), rgba(10, 12, 20, 0.96) 74%), linear-gradient(180deg, #0D101B 0%, #161317 100%)',
    accent: 'radial-gradient(circle at 50% 46%, rgba(245, 175, 72, 0.16), transparent 58%)',
  },
  'final-letter-warm': {
    gradient:
      'radial-gradient(ellipse 84% 62% at 50% 34%, rgba(146, 104, 52, 0.26), rgba(9, 11, 18, 0.97) 75%), linear-gradient(180deg, #090C15 0%, #131217 100%)',
    accent: 'radial-gradient(circle at 50% 35%, rgba(230, 201, 142, 0.12), transparent 62%)',
  },
};

/**
 * Crossfading atmospheric backdrop layers.
 * Stacked layers transition opacity smoothly over 1.0s without abrupt swaps.
 */
function SceneBackdrop({ activeBackdrop = 'dim-blue-window', reducedMotion = false }) {
  const keys = Object.keys(BACKDROP_STYLES);

  return (
    <div
      className="fixed inset-0 pointer-events-none select-none overflow-hidden"
      style={{ zIndex: 1 }}
      aria-hidden="true"
    >
      {keys.map((key) => {
        const isActive = key === activeBackdrop;
        const styleDef = BACKDROP_STYLES[key];

        return (
          <div
            key={key}
            className="absolute inset-0"
            style={{
              opacity: isActive ? 1 : 0,
              transition: reducedMotion
                ? 'none'
                : 'opacity 1000ms cubic-bezier(0.16, 1, 0.3, 1)',
              background: styleDef.gradient,
            }}
          >
            <div
              className="absolute inset-0"
              style={{ background: styleDef.accent }}
            />
          </div>
        );
      })}
    </div>
  );
}

export default memo(SceneBackdrop);
