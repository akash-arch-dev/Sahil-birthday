import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import ContinueButton from '../components/ContinueButton.jsx';
import ProgressIndicator from '../components/ProgressIndicator.jsx';
import StageVisuals from '../components/StageVisuals.jsx';
import ChapterFiveFinale from './ChapterFiveFinale.jsx';
import {
  animateParagraphIn,
  animateParagraphOut,
  runChapterFadeTransition,
} from '../animations/storyTimeline.js';
import { playStorySfx } from '../utils/sfx.js';

/**
 * Mobile-first interactive cinematic memory-book scene.
 * Reveals one paragraph at a time with synchronized GSAP visuals,
 * atmospheric backdrop transitions, and subtle layered sound effects.
 */
export default function StoryScene({
  chapters,
  activeChapterIndex,
  activeBeatIndex,
  onChangeLocation,
  reducedMotion,
}) {
  const stageRef = useRef(null);
  const proseContainerRef = useRef(null);
  const leadRef = useRef(null);
  const lineRefs = useRef([]);
  const stanzaRefs = useRef([]);
  const previewRef = useRef(null);
  const nextBtnRef = useRef(null);
  const veilRef = useRef(null);

  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isTextRevealed, setIsTextRevealed] = useState(reducedMotion);
  const [veilData, setVeilData] = useState(null);

  const chapter = chapters[activeChapterIndex];
  const beats = chapter?.beats || [];
  const beat = beats[activeBeatIndex] || null;
  const totalBeats = beats.length;

  const isFirstOfStory = activeChapterIndex === 0 && activeBeatIndex === 0;
  const isLastBeatInChapter = activeBeatIndex >= totalBeats - 1;
  const nextChapter =
    activeChapterIndex < chapters.length - 1
      ? chapters[activeChapterIndex + 1]
      : null;

  // Run paragraph entrance animation + beat SFX whenever chapter/beat changes
  useEffect(() => {
    if (!chapter || !chapter.ready || !beat || chapter.isInteractiveFinale) {
      setIsTextRevealed(true);
      return undefined;
    }

    setIsTextRevealed(reducedMotion);
    window.scrollTo({ top: 0, behavior: 'auto' });
    lineRefs.current = lineRefs.current.slice(0, beat.lines.length);
    stanzaRefs.current = stanzaRefs.current.slice(
      0,
      beat.closingStanza ? beat.closingStanza.length : 0
    );

    if (proseContainerRef.current) {
      proseContainerRef.current.style.opacity = '1';
      proseContainerRef.current.style.transform = 'none';
    }

    if (beat.sfx) {
      playStorySfx(beat.sfx);
    }

    const cleanup = animateParagraphIn({
      scope: stageRef,
      leadEl: beat.leadPhrase ? leadRef.current : null,
      lineEls: lineRefs.current,
      stanzaEls: beat.closingStanza ? stanzaRefs.current : null,
      previewEl: beat.nextChapterPreview ? previewRef.current : null,
      nextButtonEl: nextBtnRef.current,
      textMode: beat.textMode,
      reducedMotion,
      onComplete: () => {
        setIsTextRevealed(true);
      },
    });

    return cleanup;
  }, [chapter?.id, chapter?.ready, beat?.id, reducedMotion]);

  if (!chapter) {
    return null;
  }

  const handleNext = async () => {
    if (isTransitioning || !isTextRevealed || !beat) {
      return;
    }

    setIsTransitioning(true);

    if (beat.exitSfx) {
      playStorySfx(beat.exitSfx);
    }

    await animateParagraphOut(
      [proseContainerRef.current, nextBtnRef.current],
      { reducedMotion }
    );

    if (!isLastBeatInChapter) {
      onChangeLocation(activeChapterIndex, activeBeatIndex + 1);
      setIsTransitioning(false);
      return;
    }

    // Chapter ending -> cinematic 1.6s transition into next chapter
    if (nextChapter) {
      setVeilData({
        chapter: nextChapter,
        quote: beat.transitionQuote || null,
      });
      await runChapterFadeTransition({
        overlayEl: veilRef.current,
        reducedMotion,
        onMidpoint: () => {
          onChangeLocation(activeChapterIndex + 1, 0);
        },
      });
      setVeilData(null);
    }

    setIsTransitioning(false);
  };

  const handlePrevious = async () => {
    if (isTransitioning || isFirstOfStory) {
      return;
    }

    setIsTransitioning(true);

    if (chapter.ready && proseContainerRef.current) {
      await animateParagraphOut(
        [proseContainerRef.current, nextBtnRef.current],
        { reducedMotion }
      );
    }

    if (activeBeatIndex > 0) {
      onChangeLocation(activeChapterIndex, activeBeatIndex - 1);
    } else if (activeChapterIndex > 0) {
      const prevChapter = chapters[activeChapterIndex - 1];
      const prevLastBeat = Math.max(0, (prevChapter?.beats?.length || 1) - 1);
      onChangeLocation(activeChapterIndex - 1, prevLastBeat);
    }

    setIsTransitioning(false);
  };

  const formattedChapterNum = String(chapter.number).padStart(2, '0');

  if (chapter.isInteractiveFinale) {
    return (
      <>
        <ProgressIndicator
          chapters={chapters}
          activeChapterIndex={activeChapterIndex}
          activeBeatIndex={activeBeatIndex}
          totalBeats={totalBeats}
        />

        <ChapterFiveFinale
          stageIndex={activeBeatIndex}
          onChangeStage={(nextStage) =>
            onChangeLocation(activeChapterIndex, nextStage)
          }
          onBackToChapterFour={() => {
            const prevChapter = chapters[activeChapterIndex - 1];
            const prevLast = Math.max(0, (prevChapter?.beats?.length || 1) - 1);
            onChangeLocation(activeChapterIndex - 1, prevLast);
          }}
          onReplayStory={() => onChangeLocation(0, 0)}
          reducedMotion={reducedMotion}
        />
      </>
    );
  }

  return (
    <>
      <ProgressIndicator
        chapters={chapters}
        activeChapterIndex={activeChapterIndex}
        activeBeatIndex={activeBeatIndex}
        totalBeats={totalBeats}
      />

      <section
        ref={stageRef}
        className="story-stage"
        aria-label={`Chapter ${chapter.number}: ${chapter.title}`}
      >
        {!chapter.ready || !beat ? (
          <div className="story-memory-body">
            <p className="story-chapter-kicker">Chapter {formattedChapterNum}</p>
            <h1 className="story-chapter-title">{chapter.title}</h1>
            <div className="story-hairline" aria-hidden="true" />
          </div>
        ) : (
          <div className="story-memory-body">
            <StageVisuals beat={beat} reducedMotion={reducedMotion} />

            <div ref={proseContainerRef} className="w-full flex flex-col items-center">
              <h1 className="story-scene-heading">{beat.title}</h1>

              <div className="story-prose-block">
                {beat.leadPhrase && (
                  <p ref={leadRef} className="story-lead-line">
                    {beat.leadPhrase}
                  </p>
                )}

                {beat.lines.map((line, index) => (
                  <p
                    key={`${beat.id}-${index}`}
                    ref={(el) => {
                      lineRefs.current[index] = el;
                    }}
                    className="story-narration-line"
                  >
                    {line}
                  </p>
                ))}
              </div>

              {beat.closingStanza && (
                <div className="story-closing-stanza">
                  {beat.closingStanza.map((stanzaLine, sIndex) => (
                    <p
                      key={`${beat.id}-stanza-${sIndex}`}
                      ref={(el) => {
                        stanzaRefs.current[sIndex] = el;
                      }}
                      className="story-closing-stanza-line"
                    >
                      {stanzaLine}
                    </p>
                  ))}
                </div>
              )}

              {beat.nextChapterPreview && (
                <div ref={previewRef} className="story-next-chapter-card">
                  {beat.previewLabel !== null && (
                    <p className="story-next-chapter-label">
                      {beat.previewLabel || 'Up Next'}
                    </p>
                  )}
                  <p className="story-next-chapter-title">
                    {beat.nextChapterPreview}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Mobile-first bottom navigation bar */}
      <div className="story-bottom-nav">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={isTransitioning || isFirstOfStory}
          aria-label="Previous memory"
          className="story-prev-btn"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.7} aria-hidden="true" />
          <span>Previous</span>
        </button>

        {chapter.ready && beat && (
          <ContinueButton
            ref={nextBtnRef}
            label={beat.ctaLabel || 'Next'}
            onClick={handleNext}
            disabled={isTransitioning || !isTextRevealed}
            className={!isTextRevealed ? 'pointer-events-none' : ''}
            ariaLabel={beat.ctaLabel || 'Next memory'}
          />
        )}
      </div>

      {/* 1.6s Cinematic Chapter Transition Veil */}
      <div
        ref={veilRef}
        className="story-chapter-veil"
        aria-hidden={!veilData}
      >
        {veilData && (
          <>
            {veilData.quote && (
              <p className="story-veil-quote">{veilData.quote}</p>
            )}
            <p className="story-chapter-kicker">
              Chapter {String(veilData.chapter.number).padStart(2, '0')}
            </p>
            <h2 className="story-chapter-title">{veilData.chapter.title}</h2>
            <div className="story-hairline" />
          </>
        )}
      </div>
    </>
  );
}
