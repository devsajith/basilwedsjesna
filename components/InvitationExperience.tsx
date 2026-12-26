"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Mail } from "lucide-react";
import type { InvitationConfig } from "@/config/invitation";
import { BotanicalDivider } from "./BotanicalDecor";
import { MusicPlayer } from "./MusicPlayer";
import { OpeningEnvelope } from "./OpeningEnvelope";

interface InvitationExperienceProps {
  config: InvitationConfig;
  children: React.ReactNode;
}

export function InvitationExperience({
  config,
  children,
}: InvitationExperienceProps) {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [envelopeKey, setEnvelopeKey] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = config.music.defaultVolume;

    const handleEnded = () => setIsPlaying(false);
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);

    return () => {
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
    };
  }, [config.music.defaultVolume]);

  const tryStartMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = config.music.defaultVolume;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Browser autoplay policy blocked playback; user can tap floating button
          setIsPlaying(false);
        });
    }
  }, [config.music.defaultVolume]);

  const handleToggleMusic = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      tryStartMusic();
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [tryStartMusic]);

  const handleReplayEnvelope = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setEnvelopeKey((prev) => prev + 1);
    setEnvelopeOpen(false);
  }, []);

  return (
    <>
      {/* Hidden looping audio element controlled strictly by user interaction */}
      <audio
        ref={audioRef}
        src={config.music.src}
        loop
        preload="none"
        aria-hidden="true"
      />

      {/* Full-screen Luxury Opening Envelope */}
      <OpeningEnvelope
        key={envelopeKey}
        config={config}
        isOpen={envelopeOpen}
        onStartOpening={tryStartMusic}
        onOpenComplete={() => setEnvelopeOpen(true)}
      />

      {/* Main SSR Invitation Content */}
      <main
        className={`flex flex-1 flex-col transition-opacity duration-700 ${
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

            <button
              type="button"
              onClick={handleReplayEnvelope}
              className="mt-7 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-dusty-rose/40 bg-ivory px-5 py-2 text-[11px] tracking-[0.22em] text-warm-brown uppercase transition-colors hover:border-dusty-rose hover:bg-blush/50"
            >
              <Mail className="h-3.5 w-3.5 text-dusty-rose-deep" strokeWidth={1.6} />
              <span>Replay Envelope</span>
            </button>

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
        onToggle={handleToggleMusic}
        title={config.music.title}
        subtitle={config.music.subtitle}
      />
    </>
  );
}
