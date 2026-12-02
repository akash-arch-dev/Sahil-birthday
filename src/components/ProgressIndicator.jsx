/**
 * Persistent mobile-first chapter & paragraph progress indicator.
 * Shows current chapter, paragraph counter (e.g., 01 / 07), and smooth progress fill.
 */
export default function ProgressIndicator({
  chapters,
  activeChapterIndex,
  activeBeatIndex,
  totalBeats,
}) {
  const chapter = chapters?.[activeChapterIndex];
  if (!chapter) {
    return null;
  }

  const chapterNum = String(chapter.number).padStart(2, '0');
  const beatNum = String(activeBeatIndex + 1).padStart(2, '0');
  const totalNum = String(Math.max(1, totalBeats)).padStart(2, '0');
  const progressPercent =
    totalBeats > 0 ? ((activeBeatIndex + 1) / totalBeats) * 100 : 0;

  return (
    <div className="story-top-progress" aria-label="Reading progress">
      <div className="flex items-center gap-3">
        <span className="story-chapter-badge">CHAPTER {chapterNum}</span>
        {totalBeats > 0 && (
          <span className="story-beat-counter">
            {beatNum} / {totalNum}
          </span>
        )}
      </div>

      {/* Chapter segment ticks + active chapter fill */}
      <div className="story-progress-track" aria-hidden="true">
        {chapters.map((item, idx) => {
          const isCompleted = idx < activeChapterIndex;
          const isCurrent = idx === activeChapterIndex;
          const width = isCompleted ? 100 : isCurrent ? progressPercent : 0;

          return (
            <div key={item.id} className="story-progress-segment">
              <div
                className="story-progress-segment-fill"
                style={{ width: `${width}%` }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
