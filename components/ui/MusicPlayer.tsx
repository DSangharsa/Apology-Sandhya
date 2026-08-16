"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Music2, Pause, Play, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const MUSIC_SOURCES = ["/music/Love%20song.mp3", "/music/Love song.mp3", "/music/song.mp3"];
const TARGET_VOLUME = 0.28;

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeFrameRef = useRef<number | null>(null);
  const sourceIndexRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUnavailable, setIsUnavailable] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isMobilePanelOpen, setIsMobilePanelOpen] = useState(false);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    const audio = new Audio(MUSIC_SOURCES[sourceIndexRef.current]);
    audio.loop = true;
    audio.volume = 0;
    audio.preload = "auto";

    const onEnded = () => setIsPlaying(false);
    const onError = () => {
      const nextIndex = sourceIndexRef.current + 1;
      if (nextIndex < MUSIC_SOURCES.length) {
        sourceIndexRef.current = nextIndex;
        audio.src = MUSIC_SOURCES[nextIndex];
        audio.load();
        return;
      }

      setIsUnavailable(true);
      setIsPlaying(false);
      setIsTransitioning(false);
    };

    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);
    audioRef.current = audio;

    return () => {
      if (fadeFrameRef.current !== null) {
        cancelAnimationFrame(fadeFrameRef.current);
      }
      audio.pause();
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowHint(false);
    }, 5000);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  const fadeVolume = useCallback((from: number, to: number, duration: number, onDone?: () => void) => {
    const audio = audioRef.current;
    if (!audio) {
      onDone?.();
      return;
    }

    if (fadeFrameRef.current !== null) {
      cancelAnimationFrame(fadeFrameRef.current);
      fadeFrameRef.current = null;
    }

    const start = performance.now();
    const delta = to - from;

    const tick = (time: number) => {
      const rawProgress = (time - start) / duration;
      const progress = Math.max(0, Math.min(rawProgress, 1));
      const nextVolume = from + delta * progress;
      audio.volume = Math.max(0, Math.min(nextVolume, 1));

      if (progress < 1) {
        fadeFrameRef.current = requestAnimationFrame(tick);
      } else {
        fadeFrameRef.current = null;
        onDone?.();
      }
    };

    fadeFrameRef.current = requestAnimationFrame(tick);
  }, []);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || isUnavailable || isTransitioning) {
      return false;
    }

    setIsTransitioning(true);

    try {
      audio.volume = 0;
      await audio.play();
      setIsPlaying(true);
      setShowHint(false);

      fadeVolume(0, TARGET_VOLUME, 1900, () => {
        setIsTransitioning(false);
      });

      return true;
    } catch {
      setIsTransitioning(false);
      return false;
    }
  }, [fadeVolume, isTransitioning, isUnavailable]);

  const pausePlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || isTransitioning) {
      return;
    }

    setIsTransitioning(true);
    fadeVolume(audio.volume, 0, 650, () => {
      audio.pause();
      audio.muted = false;
      audio.volume = TARGET_VOLUME;
      setIsPlaying(false);
      setIsTransitioning(false);
    });
  }, [fadeVolume, isTransitioning]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio || isUnavailable || isTransitioning) {
      return;
    }

    if (isPlaying) {
      pausePlayback();
      return;
    }

    await startPlayback();
  };

  return (
    <>
      <AnimatePresence>
        {showHint && !isPlaying && !isUnavailable ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="fixed right-4 top-16 z-40 rounded-full border border-[rgba(255,143,199,0.35)] bg-[rgba(8,8,23,0.82)] px-3 py-1.5 text-xs text-white shadow-[0_0_24px_rgba(255,111,174,0.2)] backdrop-blur-md md:right-5 md:top-16"
            aria-live="polite"
          >
            ♪ Play music for better experience
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="fixed right-5 top-5 z-40 hidden flex-col items-end gap-2 md:flex">
        <Button
          type="button"
          onClick={toggleMusic}
          variant="secondary"
          disabled={isTransitioning}
          aria-label={isPlaying ? "Pause music" : "Play our song"}
          className="flex items-center gap-2 px-4 py-2 text-sm"
        >
          <Music2 size={14} aria-hidden="true" />
          {isPlaying ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
          <span>{isPlaying ? "Pause music" : "♪ Play our song"}</span>
        </Button>
        {isUnavailable ? (
          <span className="text-right text-xs text-[var(--color-text-2)]">
            Add your song to /public/music/song.mp3
          </span>
        ) : null}
      </div>

      <div className="fixed right-4 top-4 z-40 md:hidden">
        <Button
          type="button"
          variant="secondary"
          className="h-11 w-11 rounded-full p-0"
          onClick={() => setIsMobilePanelOpen((value) => !value)}
          aria-expanded={isMobilePanelOpen}
          aria-controls="mobile-music-panel"
          aria-label="Music controls"
        >
          {isMobilePanelOpen ? <X size={16} aria-hidden="true" /> : <Music2 size={16} aria-hidden="true" />}
        </Button>

        <AnimatePresence>
          {isMobilePanelOpen ? (
            <motion.div
              id="mobile-music-panel"
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="mt-2 w-52 rounded-2xl border border-[var(--color-border)] bg-[rgba(8,8,23,0.88)] p-3 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            >
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--color-text-2)]">Our song</p>
              <Button
                type="button"
                onClick={toggleMusic}
                variant="secondary"
                disabled={isTransitioning}
                className="mt-2 flex w-full items-center justify-center gap-2 px-3 py-2 text-xs"
              >
                {isPlaying ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
                {isPlaying ? "Pause" : "Play"}
              </Button>
              {isUnavailable ? (
                <p className="mt-2 text-xs text-[var(--color-text-2)]">Add your song to /public/music/song.mp3</p>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </>
  );
}
