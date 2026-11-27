import React, { useEffect, useRef, useState, useCallback } from 'react';
import './IntroSplash.css';

const INTRO_AUDIO_SRC = '/intro.mp3';
const COLLISION_VOLUME = 1.0;
const COLLISION_SOUND_DELAY_MS = 250;
const EXIT_START_MS = 1500;
const EXIT_TRANSITION_MS = 400;

export const IntroSplash = ({ onComplete, onAutoplayBlocked }) => {
  const dialogRef = useRef(null);
  const audioRef = useRef(null);
  const hasExitedRef = useRef(false);
  const hasPlayedAudioRef = useRef(false);
  const soundTimerRef = useRef(null);
  const exitStartTimerRef = useRef(null);
  const unmountTimerRef = useRef(null);
  const fadeIntervalRef = useRef(null);

  const [isExiting, setIsExiting] = useState(false);

  const stopAudioImmediately = useCallback(() => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      try {
        audio.currentTime = 0;
      } catch {
        // Ignore if not seekable yet
      }
    }
  }, []);

  const fadeOutAudioDuringExit = useCallback((durationMs) => {
    const audio = audioRef.current;
    if (!audio || audio.paused || audio.ended) return;

    const startVol = audio.volume;
    const steps = 10;
    const stepMs = Math.max(20, Math.floor(durationMs / steps));
    let currentStep = 0;

    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
    }

    fadeIntervalRef.current = setInterval(() => {
      currentStep += 1;
      const nextVol = Math.max(0, startVol * (1 - currentStep / steps));
      if (audioRef.current) {
        audioRef.current.volume = Number(nextVol.toFixed(3));
      }
      if (currentStep >= steps) {
        stopAudioImmediately();
      }
    }, stepMs);
  }, [stopAudioImmediately]);

  const triggerExit = useCallback((immediateStop = false) => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;

    if (soundTimerRef.current) {
      clearTimeout(soundTimerRef.current);
      soundTimerRef.current = null;
    }
    if (exitStartTimerRef.current) {
      clearTimeout(exitStartTimerRef.current);
      exitStartTimerRef.current = null;
    }

    setIsExiting(true);

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const waitMs = prefersReducedMotion ? 300 : EXIT_TRANSITION_MS;

    if (immediateStop) {
      stopAudioImmediately();
    } else {
      fadeOutAudioDuringExit(waitMs);
    }

    unmountTimerRef.current = setTimeout(() => {
      stopAudioImmediately();
      const dialog = dialogRef.current;
      if (dialog?.open) {
        dialog.close();
      }
      onComplete?.();
    }, waitMs);
  }, [fadeOutAudioDuringExit, onComplete, stopAudioImmediately]);

  // Open in top layer as modal dialog & prevent page scroll underneath
  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open && typeof dialog.showModal === 'function') {
      try {
        dialog.showModal();
      } catch {
        // Fallback if already open or unsupported
      }
    }

    const preventScroll = (e) => e.preventDefault();
    const preventScrollKeys = (e) => {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Space', 'Home', 'End'].includes(e.code)) {
        e.preventDefault();
      }
    };

    window.addEventListener('wheel', preventScroll, { passive: false });
    window.addEventListener('touchmove', preventScroll, { passive: false });
    window.addEventListener('keydown', preventScrollKeys);

    return () => {
      window.removeEventListener('wheel', preventScroll);
      window.removeEventListener('touchmove', preventScroll);
      window.removeEventListener('keydown', preventScrollKeys);
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  // Trigger /intro.mp3 at 90% volume at exact 550ms collision mark + graceful autoplay handling
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.volume = COLLISION_VOLUME;
      audio.load();
    }

    let unlockAttached = false;

    const removeUnlockListeners = () => {
      if (!unlockAttached) return;
      unlockAttached = false;
      window.removeEventListener('pointerdown', handleGestureUnlock, true);
      window.removeEventListener('keydown', handleGestureUnlock, true);
    };

    const playCollisionSound = () => {
      if (hasExitedRef.current || hasPlayedAudioRef.current) return;
      const el = audioRef.current;
      if (!el) return;

      el.volume = COLLISION_VOLUME;
      try {
        el.currentTime = 0;
      } catch {
        // Ignore if not seekable yet
      }

      const playPromise = el.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            hasPlayedAudioRef.current = true;
            removeUnlockListeners();
          })
          .catch(() => {
            // Autoplay blocked on fresh F5 refresh prior to user gesture
            onAutoplayBlocked?.();
            if (!unlockAttached && !hasExitedRef.current) {
              unlockAttached = true;
              window.addEventListener('pointerdown', handleGestureUnlock, { once: true, capture: true });
              window.addEventListener('keydown', handleGestureUnlock, { once: true, capture: true });
            }
          });
      } else {
        hasPlayedAudioRef.current = true;
      }
    };

    function handleGestureUnlock() {
      removeUnlockListeners();
      playCollisionSound();
    }

    // Fire collision sound at exact 250ms impact moment
    soundTimerRef.current = setTimeout(() => {
      playCollisionSound();
    }, COLLISION_SOUND_DELAY_MS);

    // Begin smooth 0.4s exit at 1.5s (~1.9s total)
    exitStartTimerRef.current = setTimeout(() => {
      removeUnlockListeners();
      triggerExit(false);
    }, EXIT_START_MS);

    return () => {
      removeUnlockListeners();
      if (soundTimerRef.current) {
        clearTimeout(soundTimerRef.current);
      }
      if (exitStartTimerRef.current) {
        clearTimeout(exitStartTimerRef.current);
      }
      if (unmountTimerRef.current) {
        clearTimeout(unmountTimerRef.current);
      }
      stopAudioImmediately();
    };
  }, [onAutoplayBlocked, stopAudioImmediately, triggerExit]);

  const handleDialogCancel = (e) => {
    e.preventDefault();
    triggerExit(true);
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleDialogCancel}
      className={`intro-splash-dialog ${isExiting ? 'is-exiting' : ''}`}
      aria-label="Shady Hawwary Portfolio Intro"
    >
      {/* Dedicated HTML5 Audio element synced to 550ms collision at 90% volume */}
      <audio ref={audioRef} src={INTRO_AUDIO_SRC} preload="auto" />

      <div className="intro-ambient-glow" aria-hidden="true" />

      {/* Step 1: Dual Horizontal Line Collision + Impact Spark */}
      <div className="intro-collision-track" aria-hidden="true">
        <span className="intro-beam intro-beam-left" />
        <span className="intro-beam intro-beam-right" />
        <span className="intro-impact-spark" />
        <span className="intro-impact-ring" />
      </div>

      {/* Step 2: Name Reveal + Animated SVG Border Trace */}
      <div className="intro-frame-stage">
        <div className="intro-name-box">
          <svg className="intro-border-svg" aria-hidden="true">
            <rect
              className="intro-border-rect"
              x="0"
              y="0"
              width="100%"
              height="100%"
              rx="10"
              ry="10"
              pathLength="100"
            />
          </svg>
          <p className="intro-name-text">SHADY HAWWARY</p>
        </div>
      </div>

      <button
        type="button"
        className="intro-skip-btn"
        onClick={() => triggerExit(true)}
        aria-label="Skip intro animation"
      >
        Skip
      </button>
    </dialog>
  );
};
