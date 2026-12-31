"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import type { InvitationConfig } from "@/config/invitation";
import { BotanicalDivider } from "./BotanicalDecor";
import { MusicPlayer } from "./MusicPlayer";
import { OpeningEnvelope } from "./OpeningEnvelope";

interface YouTubePlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  setVolume: (volume: number) => void;
  unMute: () => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YouTubePlayerEvent {
  target: YouTubePlayer;
  data: number;
}

interface YouTubeAPI {
  Player: new (
    element: HTMLElement,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: YouTubePlayerEvent) => void;
        onStateChange?: (event: YouTubePlayerEvent) => void;
        onError?: () => void;
      };
    }
  ) => YouTubePlayer;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YouTubeAPI;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface InvitationExperienceProps {
  config: InvitationConfig;
  children: React.ReactNode;
}

export function InvitationExperience({
  config,
  children,
}: InvitationExperienceProps) {
  const youtubeVideoId = config.music.youtubeVideoId?.trim() || "";
  const useYouTube = Boolean(youtubeVideoId);

  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [needsUnlock, setNeedsUnlock] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytContainerRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YouTubePlayer | null>(null);
  const ytReadyRef = useRef(false);
  const pendingPlayRef = useRef(false);
  const userPausedRef = useRef(false);
  const unlockCheckTimerRef = useRef<number | null>(null);

  const clearUnlockTimer = useCallback(() => {
    if (unlockCheckTimerRef.current !== null) {
      window.clearTimeout(unlockCheckTimerRef.current);
      unlockCheckTimerRef.current = null;
    }
  }, []);

  const targetYouTubeVolume = Math.round(
    Math.max(0, Math.min(1, config.music.defaultVolume)) * 100
  );

  // Initialize local <audio> listeners when not using YouTube
  useEffect(() => {
    if (useYouTube) return;
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = config.music.defaultVolume;

    const handleEnded = () => setIsPlaying(false);
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => {
      setIsPlaying(true);
      setNeedsUnlock(false);
    };

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);

    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
    };
  }, [useYouTube, config.music.defaultVolume]);

  // Helper to verify whether YouTube actually started playing after a deferred/auto attempt
  const schedulePlaybackCheck = useCallback(() => {
    clearUnlockTimer();
    unlockCheckTimerRef.current = window.setTimeout(() => {
      unlockCheckTimerRef.current = null;
      if (userPausedRef.current) return;
      const player = ytPlayerRef.current;
      try {
        const state = player?.getPlayerState();
        if (state !== window.YT?.PlayerState.PLAYING) {
          setNeedsUnlock(true);
        }
      } catch {
        setNeedsUnlock(true);
      }
    }, 900);
  }, [clearUnlockTimer]);

  // Initialize official YouTube IFrame Player API when youtubeVideoId is set
  useEffect(() => {
    if (!useYouTube) return;
    let cancelled = false;

    const createPlayer = () => {
      if (cancelled || !ytContainerRef.current || !window.YT?.Player) return;
      if (ytPlayerRef.current) return;

      const mountNode = document.createElement("div");
      ytContainerRef.current.replaceChildren(mountNode);

      ytPlayerRef.current = new window.YT.Player(mountNode, {
        width: 200,
        height: 200,
        videoId: youtubeVideoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          enablejsapi: 1,
          fs: 0,
          loop: 1,
          modestbranding: 1,
          origin: window.location.origin,
          playlist: youtubeVideoId,
          playsinline: 1,
          rel: 0,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            ytReadyRef.current = true;
            event.target.setVolume(targetYouTubeVolume);
            if (pendingPlayRef.current && !userPausedRef.current) {
              pendingPlayRef.current = false;
              event.target.unMute();
              event.target.playVideo();
              schedulePlaybackCheck();
            }
          },
          onStateChange: (event) => {
            if (cancelled || !window.YT) return;
            if (event.data === window.YT.PlayerState.PLAYING) {
              clearUnlockTimer();
              setIsPlaying(true);
              setNeedsUnlock(false);
            } else if (event.data === window.YT.PlayerState.PAUSED) {
              setIsPlaying(false);
              if (!userPausedRef.current) {
                setNeedsUnlock(true);
              }
            } else if (event.data === window.YT.PlayerState.ENDED) {
              event.target.seekTo(0, true);
              event.target.playVideo();
            }
          },
          onError: () => {
            if (cancelled) return;
            clearUnlockTimer();
            pendingPlayRef.current = false;
            setIsPlaying(false);
            setNeedsUnlock(false);
          },
        },
      });
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const prevReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevReady?.();
        createPlayer();
      };

      const apiSrc = "https://www.youtube.com/iframe_api";
      if (!document.querySelector(`script[src="${apiSrc}"]`)) {
        const script = document.createElement("script");
        script.src = apiSrc;
        script.async = true;
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      clearUnlockTimer();
      ytReadyRef.current = false;
      pendingPlayRef.current = false;
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore teardown errors if iframe was already removed
        }
        ytPlayerRef.current = null;
      }
    };
  }, [
    useYouTube,
    youtubeVideoId,
    targetYouTubeVolume,
    clearUnlockTimer,
    schedulePlaybackCheck,
  ]);

  const tryStartMusic = useCallback(() => {
    userPausedRef.current = false;

    if (useYouTube) {
      const player = ytPlayerRef.current;
      if (player && ytReadyRef.current) {
        try {
          player.setVolume(targetYouTubeVolume);
          player.unMute();
          player.playVideo();
          schedulePlaybackCheck();
        } catch {
          setIsPlaying(false);
          setNeedsUnlock(true);
        }
      } else {
        // Player script still loading; start onReady and arm one-tap fallback unlock
        pendingPlayRef.current = true;
        setNeedsUnlock(true);
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = config.music.defaultVolume;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setNeedsUnlock(false);
        })
        .catch(() => {
          // Browser autoplay policy blocked playback; retry on next tap
          setIsPlaying(false);
          setNeedsUnlock(true);
        });
    }
  }, [useYouTube, targetYouTubeVolume, config.music.defaultVolume, schedulePlaybackCheck]);

  // If mobile autoplay was blocked after opening the envelope, retry automatically
  // on the guest's very next tap anywhere outside the music toggle button.
  useEffect(() => {
    if (!needsUnlock || isPlaying) return;

    const handleGestureUnlock = (event: Event) => {
      if (userPausedRef.current) return;
      const target = event.target as Element | null;
      if (target?.closest?.('[data-music-toggle="true"]')) return;
      tryStartMusic();
    };

    window.addEventListener("touchend", handleGestureUnlock, {
      passive: true,
      capture: true,
    });
    window.addEventListener("click", handleGestureUnlock, {
      passive: true,
      capture: true,
    });

    return () => {
      window.removeEventListener("touchend", handleGestureUnlock, {
        capture: true,
      });
      window.removeEventListener("click", handleGestureUnlock, {
        capture: true,
      });
    };
  }, [needsUnlock, isPlaying, tryStartMusic]);

  const handleToggleMusic = useCallback(() => {
    if (useYouTube) {
      const player = ytPlayerRef.current;
      if (!player || !ytReadyRef.current) {
        const nextPending = !pendingPlayRef.current;
        pendingPlayRef.current = nextPending;
        userPausedRef.current = !nextPending;
        setNeedsUnlock(nextPending);
        return;
      }
      try {
        const currentlyPlaying =
          player.getPlayerState() === window.YT?.PlayerState.PLAYING || isPlaying;
        if (currentlyPlaying) {
          userPausedRef.current = true;
          pendingPlayRef.current = false;
          clearUnlockTimer();
          setNeedsUnlock(false);
          player.pauseVideo();
          setIsPlaying(false);
        } else {
          userPausedRef.current = false;
          player.setVolume(targetYouTubeVolume);
          player.unMute();
          player.playVideo();
          schedulePlaybackCheck();
        }
      } catch {
        setIsPlaying(false);
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      tryStartMusic();
    } else {
      userPausedRef.current = true;
      setNeedsUnlock(false);
      audio.pause();
      setIsPlaying(false);
    }
  }, [
    useYouTube,
    isPlaying,
    targetYouTubeVolume,
    clearUnlockTimer,
    schedulePlaybackCheck,
    tryStartMusic,
  ]);

  return (
    <>
      {useYouTube ? (
        /* Kept inside viewport behind <main> at 200x200 so mobile browsers don't throttle it */
        <div
          ref={ytContainerRef}
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 left-0 z-0 h-[200px] w-[200px] overflow-hidden opacity-[0.01]"
        />
      ) : (
        /* Hidden looping audio element controlled strictly by user interaction */
        <audio
          ref={audioRef}
          src={config.music.src}
          loop
          preload="auto"
          aria-hidden="true"
        />
      )}

      {/* Full-screen Luxury Opening Envelope */}
      <OpeningEnvelope
        config={config}
        isOpen={envelopeOpen}
        onStartOpening={tryStartMusic}
        onOpenComplete={() => setEnvelopeOpen(true)}
      />

      {/* Main SSR Invitation Content */}
      <main
        className={`relative z-10 flex flex-1 flex-col bg-ivory transition-opacity duration-700 ${
          envelopeOpen ? "opacity-100" : "opacity-95"
        }`}
      >
        {children}

        {/* Editorial Footer */}
        <footer className="relative overflow-hidden border-t border-dusty-rose/25 bg-ivory-warm px-5 pt-14 pb-24 text-center sm:px-8 sm:pt-16 sm:pb-20">
          <div className="mx-auto flex max-w-xl flex-col items-center">
            <p className="font-serif text-3xl font-light tracking-[0.14em] text-warm-brown-deep sm:text-4xl">
              {config.initials.combined}
            </p>
            <BotanicalDivider className="my-4 max-w-[180px]" />
            <p className="font-serif text-lg italic text-ink-muted">
              {config.groom.firstName} &amp; {config.bride.firstName} —{" "}
              {config.event.ceremonyTitle}
            </p>
            <p className="mt-2 text-[11px] tracking-[0.22em] text-ink-muted uppercase">
              {config.event.displayDate}
            </p>

            <p className="mt-8 text-[11px] tracking-[0.12em] text-ink-muted/80">
              Made with love for our celebration
            </p>
          </div>
        </footer>
      </main>

      {/* Persistent Floating Music Control */}
      <MusicPlayer
        visible={envelopeOpen}
        isPlaying={isPlaying}
        needsAttention={needsUnlock}
        onToggle={handleToggleMusic}
        title={config.music.title}
        subtitle={config.music.subtitle}
      />
    </>
  );
}
