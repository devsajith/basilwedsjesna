"use client";

import React from "react";
import { motion } from "framer-motion";
import { Music2, Pause, Play } from "lucide-react";

interface MusicPlayerProps {
  isPlaying: boolean;
  onToggle: () => void;
  title: string;
  subtitle: string;
  visible: boolean;
  /** Shows a subtle cue when mobile autoplay was blocked and a tap is needed */
  needsAttention?: boolean;
}

export function MusicPlayer({
  isPlaying,
  onToggle,
  title,
  subtitle,
  visible,
  needsAttention = false,
}: MusicPlayerProps) {
  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-4 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-40 sm:right-6 sm:bottom-6"
    >
      <button
        type="button"
        data-music-toggle="true"
        onClick={onToggle}
        aria-label={isPlaying ? "Pause background music" : "Play background music"}
        aria-pressed={isPlaying}
        className="group flex cursor-pointer items-center gap-3 rounded-full border border-dusty-rose/45 bg-ivory/88 p-2 pr-4 shadow-[0_12px_30px_-10px_rgba(90,60,69,0.28)] backdrop-blur-md transition-all duration-300 hover:border-dusty-rose hover:bg-ivory active:scale-95 sm:pr-5"
      >
        {/* Animated circular badge */}
        <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-blush to-lavender text-warm-brown-deep shadow-inner">
          {isPlaying && (
            <motion.span
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="pointer-events-none absolute inset-[-3px] rounded-full border border-dashed border-dusty-rose/65"
            />
          )}
          {!isPlaying && needsAttention && (
            <motion.span
              aria-hidden="true"
              animate={{ scale: [1, 1.38, 1], opacity: [0.7, 0, 0.7] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-0 rounded-full border border-dusty-rose-deep/70"
            />
          )}
          {isPlaying ? (
            <Pause className="h-4 w-4" strokeWidth={1.7} />
          ) : (
            <Play className="ml-0.5 h-4 w-4" strokeWidth={1.7} />
          )}
        </span>

        {/* Label + live equalizer bars */}
        <span className="flex flex-col items-start text-left">
          <span className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.14em] text-warm-brown-deep uppercase">
            <span>{isPlaying ? title : "Play Music"}</span>
            {isPlaying ? (
              <span
                aria-hidden="true"
                className="flex h-3 items-end gap-[2px]"
              >
                <span className="animate-music-bar-1 h-full w-[2px] origin-bottom rounded-full bg-dusty-rose-deep" />
                <span className="animate-music-bar-2 h-full w-[2px] origin-bottom rounded-full bg-dusty-rose-deep" />
                <span className="animate-music-bar-3 h-full w-[2px] origin-bottom rounded-full bg-dusty-rose-deep" />
              </span>
            ) : (
              <Music2 className="h-3 w-3 text-dusty-rose-deep" strokeWidth={1.7} />
            )}
          </span>
          <span className="text-[10px] tracking-[0.06em] text-ink-muted">
            {isPlaying
              ? "Tap to pause"
              : needsAttention
              ? "Tap to play music"
              : subtitle}
          </span>
        </span>
      </button>
    </motion.div>
  );
}
