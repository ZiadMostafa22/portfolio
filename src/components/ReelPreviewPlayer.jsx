import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

function formatSeconds(sec) {
  const safe = Math.max(0, Math.floor(sec || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function ReelPreviewPlayer({
  src,
  poster,
  externalUrl,
  platform,
  previewSeconds = 10,
  lang = 'en',
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [previewLimit, setPreviewLimit] = useState(previewSeconds);
  const [previewEnded, setPreviewEnded] = useState(false);

  useEffect(() => {
    setCurrentTime(0);
    setPreviewLimit(previewSeconds);
    setPreviewEnded(false);
    setIsPlaying(false);

    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;

    const tryPlay = async () => {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        // Fallback to muted autoplay if browser blocks unmuted autoplay
        video.muted = true;
        setIsMuted(true);
        try {
          await video.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }
    };

    tryPlay();
  }, [src, previewSeconds]);

  const handleLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    // Cap preview to at most 45% of total duration for short clips so a portion remains on-platform
    const adaptiveCap =
      video.duration <= previewSeconds + 3
        ? Math.max(4, Math.floor(video.duration * 0.45))
        : previewSeconds;
    setPreviewLimit(adaptiveCap);
  };

  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.currentTime >= previewLimit) {
      video.pause();
      video.currentTime = previewLimit;
      setCurrentTime(previewLimit);
      setIsPlaying(false);
      setPreviewEnded(true);
      return;
    }

    setCurrentTime(video.currentTime);
  };

  const handleSeeking = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.currentTime > previewLimit) {
      video.currentTime = previewLimit;
    }
  };

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (previewEnded) {
      handleReplay();
      return;
    }

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const handleReplay = async () => {
    const video = videoRef.current;
    if (!video) return;
    setPreviewEnded(false);
    video.currentTime = 0;
    setCurrentTime(0);
    try {
      await video.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const handleSeekBar = (e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || previewLimit <= 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const target = ratio * previewLimit;
    video.currentTime = target;
    setCurrentTime(target);
    if (previewEnded && target < previewLimit) {
      setPreviewEnded(false);
    }
  };

  const progressPct = previewLimit > 0 ? Math.min(100, (currentTime / previewLimit) * 100) : 0;
  const platformName = platform || (lang === 'en' ? 'the platform' : 'المنصة');

  return (
    <div className="reel-player" onClick={togglePlay}>
      <video
        ref={videoRef}
        src={src}
        poster={poster || undefined}
        playsInline
        preload="metadata"
        muted={isMuted}
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onSeeking={handleSeeking}
        onEnded={() => {
          setIsPlaying(false);
          setPreviewEnded(true);
        }}
        disablePictureInPicture
        controlsList="nodownload noplaybackrate"
      />

      <div className="reel-player-top" onClick={(e) => e.stopPropagation()}>
        <span className="reel-preview-badge">
          {lang === 'en'
            ? `Preview · ${Math.round(previewLimit)}s`
            : `معاينة · ${Math.round(previewLimit)} ث`}
        </span>

        <button
          type="button"
          className="reel-icon-btn"
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>

      {!isPlaying && !previewEnded && (
        <button
          type="button"
          className="reel-center-play"
          onClick={(e) => {
            e.stopPropagation();
            togglePlay();
          }}
          aria-label="Play preview"
        >
          <Play size={26} fill="currentColor" />
        </button>
      )}

      {previewEnded && (
        <div className="reel-ended-overlay" onClick={(e) => e.stopPropagation()}>
          <div className="reel-ended-card">
            <span className="reel-ended-tag">
              {lang === 'en' ? 'Preview Ended' : 'انتهت المعاينة'}
            </span>
            <h4>
              {lang === 'en'
                ? 'Want to watch the rest of this Reel?'
                : 'عايز تشوف باقي الريل كامل؟'}
            </h4>
            <p>
              {lang === 'en'
                ? `This is a ${Math.round(previewLimit)}-second preview clip. Continue watching the full video directly on ${platformName}.`
                : `دي معاينة ${Math.round(previewLimit)} ثواني فقط. كمل مشاهدة الفيديو كامل مباشرة على ${platformName}.`}
            </p>

            <div className="reel-ended-actions">
              {externalUrl ? (
                <a
                  href={externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-pink"
                  style={{ width: '100%' }}
                >
                  <span>
                    {lang === 'en'
                      ? `Watch Full Reel on ${platformName}`
                      : `شاهد الريل كامل على ${platformName}`}
                  </span>
                  <ArrowUpRight size={16} />
                </a>
              ) : (
                <span className="reel-no-link-note">
                  {lang === 'en'
                    ? 'Platform link will appear here once added.'
                    : 'لينك المنصة هيظهر هنا بمجرد إضافته.'}
                </span>
              )}

              <button type="button" className="reel-replay-btn" onClick={handleReplay}>
                <RotateCcw size={14} />
                <span>{lang === 'en' ? 'Replay Preview' : 'إعادة المعاينة'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="reel-player-controls" onClick={(e) => e.stopPropagation()}>
        <div
          className="reel-progress-track"
          dir="ltr"
          onClick={handleSeekBar}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={previewLimit}
          aria-valuenow={Math.round(currentTime)}
        >
          <div className="reel-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <div className="reel-controls-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              type="button"
              className="reel-icon-btn"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause size={15} /> : <Play size={15} fill="currentColor" />}
            </button>
            <span className="reel-time-label" dir="ltr">
              {formatSeconds(currentTime)} / {formatSeconds(previewLimit)}
            </span>
          </div>

          {externalUrl && (
            <a
              href={externalUrl}
              target="_blank"
              rel="noreferrer"
              className="reel-watch-pill"
            >
              <span>{lang === 'en' ? 'Full Video' : 'الفيديو كامل'}</span>
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
