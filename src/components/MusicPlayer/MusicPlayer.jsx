import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { musicTracks } from '../../data/musicTracks';

/**
 * Optional floating music player shared across all routes.
 * Rules (01_PRD.md, 02_TRD.md, 03_APP_FLOW.md):
 * - Audio is stopped by default and NEVER autoplays.
 * - Mounted outside <Routes> so navigation never interrupts or restarts playback.
 * - Shows previous/next only when multiple tracks are configured.
 * - Collapsible so mobile viewports remain unobstructed while <audio> stays mounted.
 * - Handles empty track lists and missing/broken audio files gracefully.
 */
export function MusicPlayer() {
  const audioRef = useRef(null);
  const lastVolumeRef = useRef(0.7);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [errorMessage, setErrorMessage] = useState('');

  const activeTracks = useMemo(
    () =>
      musicTracks
        .filter((track) => track.is_active && track.audio_url)
        .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0)),
    []
  );

  const hasTracks = activeTracks.length > 0;
  const hasMultipleTracks = activeTracks.length > 1;
  const currentTrack = hasTracks ? activeTracks[trackIndex % activeTracks.length] : null;

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
    if (volume > 0) {
      lastVolumeRef.current = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (!isExpanded) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsExpanded(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isExpanded]);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
  };

  const handleTogglePlay = async () => {
    if (!currentTrack || !audioRef.current) return;
    setErrorMessage('');

    if (isPlaying) {
      audioRef.current.pause();
      return;
    }

    try {
      await audioRef.current.play();
    } catch {
      setIsPlaying(false);
      setErrorMessage('Audio could not be played. Check the track file.');
    }
  };

  const handleSelectTrack = (nextIndex) => {
    if (!hasMultipleTracks) return;
    setErrorMessage('');
    stopAudio();
    setTrackIndex((nextIndex + activeTracks.length) % activeTracks.length);
  };

  const handleToggleMute = () => {
    setVolume((prev) => (prev === 0 ? lastVolumeRef.current || 0.7 : 0));
  };

  return (
    <aside
      aria-label="Music player"
      className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-2"
    >
      {/* Keep <audio> mounted regardless of collapsed/expanded UI state */}
      {hasTracks && currentTrack && (
        <audio
          ref={audioRef}
          src={currentTrack.audio_url}
          preload="none"
          onPlay={() => {
            setIsPlaying(true);
            setErrorMessage('');
          }}
          onPause={() => setIsPlaying(false)}
          onEnded={() => {
            if (hasMultipleTracks) {
              handleSelectTrack(trackIndex + 1);
            } else {
              setIsPlaying(false);
            }
          }}
          onError={() => {
            setIsPlaying(false);
            setErrorMessage('Audio file unavailable.');
          }}
        />
      )}

      {isExpanded && (
        <div
          id="music-player-panel"
          role="region"
          aria-label="Music controls"
          className="w-72 max-w-[calc(100vw-2rem)] rounded-3xl border border-soft-blue bg-white p-4 shadow-lg"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-icy-blue text-royal-blue">
                <Music className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-sm font-semibold text-royal-blue">
                  {hasTracks ? currentTrack.title : 'Fellowship Music'}
                </p>
                <p className="truncate text-xs text-royal-blue/65">
                  {hasTracks
                    ? isPlaying
                      ? 'Now playing'
                      : 'Paused · tap Play to listen'
                    : 'No tracks configured yet'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsExpanded(false)}
              aria-label="Minimize music player"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-royal-blue hover:bg-icy-blue"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {hasTracks ? (
            <div className="mt-4 flex flex-col gap-3">
              <div className="flex items-center justify-center gap-3">
                {hasMultipleTracks && (
                  <button
                    type="button"
                    onClick={() => handleSelectTrack(trackIndex - 1)}
                    aria-label="Previous track"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-icy-blue text-royal-blue transition-colors hover:bg-soft-blue"
                  >
                    <SkipBack className="h-4 w-4" />
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? 'Pause music' : 'Play music'}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-royal-blue text-white shadow-sm transition-colors hover:bg-royal-blue-bright"
                >
                  {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 pl-0.5" />}
                </button>

                {hasMultipleTracks && (
                  <button
                    type="button"
                    onClick={() => handleSelectTrack(trackIndex + 1)}
                    aria-label="Next track"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-icy-blue text-royal-blue transition-colors hover:bg-soft-blue"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={volume === 0 ? 'Unmute music' : 'Mute music'}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-royal-blue hover:bg-icy-blue"
                >
                  {volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={volume}
                  onChange={(event) => setVolume(Number(event.target.value))}
                  aria-label="Music volume"
                  className="h-2 w-full cursor-pointer accent-royal-blue"
                />
                <span className="w-8 text-right text-[11px] font-bold tabular-nums text-royal-blue/70">
                  {Math.round(volume * 100)}%
                </span>
              </div>

              {errorMessage && (
                <p role="alert" className="rounded-xl bg-icy-blue px-3 py-2 text-xs text-royal-blue">
                  {errorMessage}
                </p>
              )}
            </div>
          ) : (
            <p className="mt-3 rounded-2xl bg-icy-blue px-3 py-2.5 text-xs leading-relaxed text-royal-blue/75">
              Music playback is optional and never autoplays. Add approved tracks in{' '}
              <code className="font-mono text-[11px]">src/data/musicTracks.js</code> to enable
              controls.
            </p>
          )}
        </div>
      )}

      <div className="flex items-center gap-1.5 rounded-full border border-soft-blue bg-white p-1.5 shadow-md">
        {hasTracks && (
          <button
            type="button"
            onClick={handleTogglePlay}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-royal-blue text-white transition-colors hover:bg-royal-blue-bright"
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 pl-0.5" />}
          </button>
        )}

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          aria-controls="music-player-panel"
          aria-label={isExpanded ? 'Hide music player' : 'Open music player'}
          className="inline-flex h-9 items-center gap-2 rounded-full px-3 text-xs font-bold text-royal-blue transition-colors hover:bg-icy-blue"
        >
          <Music
            className={`h-4 w-4 ${isPlaying ? 'text-royal-blue-bright' : 'text-royal-blue'}`}
            aria-hidden="true"
          />
          <span className="hidden sm:inline">
            {isPlaying ? 'Playing' : 'Music'}
          </span>
        </button>
      </div>
    </aside>
  );
}
