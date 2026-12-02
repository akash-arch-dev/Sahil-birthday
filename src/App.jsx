import { useCallback, useEffect, useRef, useState } from 'react';
import Background from './components/Background.jsx';
import SceneBackdrop from './components/SceneBackdrop.jsx';
import MusicController from './components/MusicController.jsx';
import WelcomeScene from './scenes/WelcomeScene.jsx';
import StoryScene from './scenes/StoryScene.jsx';
import { CHAPTERS } from './data/story.js';

const BACKGROUND_MUSIC_SRC =
  '/assets/aistudio/nastelbom-background-music-602454_6fcb629b.mp3';

function usePrefersReducedMotion() {
  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return undefined;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event) => setReducedMotion(event.matches);

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }

    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  return reducedMotion;
}

export default function App() {
  const musicRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  const [activeScene, setActiveScene] = useState('welcome');
  const [welcomePlayed, setWelcomePlayed] = useState(false);
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [activeBeatIndex, setActiveBeatIndex] = useState(0);

  const activeChapter = CHAPTERS[activeChapterIndex];
  const activeBeat = activeChapter?.beats?.[activeBeatIndex] || null;

  const ambientTint =
    activeScene === 'story' && activeBeat?.ambientTint
      ? activeBeat.ambientTint
      : activeScene === 'story' && activeChapter?.theme?.ambientTint
      ? activeChapter.theme.ambientTint
      : 'rgba(24, 42, 78, 0.34)';

  const handleWelcomeComplete = useCallback(() => {
    setWelcomePlayed(true);
  }, []);

  const handleStartStory = useCallback((phase) => {
    if (phase === 'start-audio') {
      musicRef.current?.startIfNotPlaying();
    } else if (phase === 'enter-story') {
      setActiveChapterIndex(0);
      setActiveBeatIndex(0);
      setActiveScene('story');
    }
  }, []);

  const handleChangeLocation = useCallback((chapterIdx, beatIdx) => {
    setActiveChapterIndex(chapterIdx);
    setActiveBeatIndex(beatIdx);
  }, []);

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#0B0E16] text-[#D9DEE9]">
      <Background ambientTint={ambientTint} reducedMotion={reducedMotion} />

      {activeScene === 'story' && activeBeat && (
        <SceneBackdrop
          activeBackdrop={activeBeat.backdrop}
          reducedMotion={reducedMotion}
        />
      )}

      <MusicController ref={musicRef} src={BACKGROUND_MUSIC_SRC} />

      <main className="relative z-10 w-full">
        {activeScene === 'welcome' ? (
          <WelcomeScene
            hasPlayed={welcomePlayed}
            onAnimationComplete={handleWelcomeComplete}
            onStartStory={handleStartStory}
            reducedMotion={reducedMotion}
          />
        ) : (
          <StoryScene
            chapters={CHAPTERS}
            activeChapterIndex={activeChapterIndex}
            activeBeatIndex={activeBeatIndex}
            onChangeLocation={handleChangeLocation}
            reducedMotion={reducedMotion}
          />
        )}
      </main>
    </div>
  );
}
