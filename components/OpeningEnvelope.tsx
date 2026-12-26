"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MailOpen, Sparkles } from "lucide-react";
import type { InvitationConfig } from "@/config/invitation";
import {
  BotanicalDivider,
  FloatingPetal,
  FloralCorner,
  WaxSealHeart,
} from "./BotanicalDecor";

interface OpeningEnvelopeProps {
  config: InvitationConfig;
  isOpen: boolean;
  onOpenComplete: () => void;
  onStartOpening: () => void;
}

type Stage = "sealed" | "breaking" | "opening" | "revealing";

export function OpeningEnvelope({
  config,
  isOpen,
  onOpenComplete,
  onStartOpening,
}: OpeningEnvelopeProps) {
  const prefersReducedMotion = useReducedMotion();
  const [stage, setStage] = useState<Stage>("sealed");
  const timeoutsRef = useRef<number[]>([]);

  // Clear scheduled animation timers on unmount
  useEffect(() => {
    return () => {
      timeoutsRef.current.forEach((id) => window.clearTimeout(id));
      timeoutsRef.current = [];
    };
  }, []);

  // Lock body scroll while the full-screen envelope is active
  useEffect(() => {
    if (!isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  const handleOpen = () => {
    if (stage !== "sealed") return;

    // Trigger background audio start immediately inside user interaction gesture
    onStartOpening();

    if (prefersReducedMotion) {
      setStage("revealing");
      onOpenComplete();
      return;
    }

    setStage("breaking");
    timeoutsRef.current = [
      window.setTimeout(() => setStage("opening"), 360),
      window.setTimeout(() => setStage("revealing"), 1280),
      window.setTimeout(() => onOpenComplete(), 2150),
    ];
  };

  const flapOpen = stage === "opening" || stage === "revealing";
  const cardRising = stage === "opening" || stage === "revealing";
  const fadingOut = stage === "revealing";

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="envelope-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={`Engagement invitation envelope for ${config.groom.firstName} and ${config.bride.firstName}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-4 py-8 pastel-canvas paper-texture"
        >
          {/* Delicate corner botanicals */}
          <FloralCorner className="pointer-events-none absolute -top-6 -left-6 h-40 w-40 opacity-75 sm:h-56 sm:w-56 md:h-64 md:w-64" />
          <FloralCorner className="pointer-events-none absolute -right-6 -bottom-6 h-40 w-40 rotate-180 opacity-75 sm:h-56 sm:w-56 md:h-64 md:w-64" />

          {/* Floating petals for gentle romantic movement */}
          {!prefersReducedMotion && (
            <>
              <motion.div
                className="pointer-events-none absolute top-[14%] left-[12%] h-7 w-7 sm:h-9 sm:w-9"
                animate={{ y: [0, -14, 0], rotate: [-12, 10, -12] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <FloatingPetal variant="blush" className="h-full w-full" />
              </motion.div>
              <motion.div
                className="pointer-events-none absolute top-[20%] right-[13%] h-6 w-6 sm:h-8 sm:w-8"
                animate={{ y: [0, 12, 0], rotate: [16, -8, 16] }}
                transition={{ duration: 8.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              >
                <FloatingPetal variant="sage" className="h-full w-full" />
              </motion.div>
              <motion.div
                className="pointer-events-none absolute bottom-[22%] left-[16%] h-6 w-6 sm:h-8 sm:w-8"
                animate={{ y: [0, -10, 0], rotate: [8, -14, 8] }}
                transition={{ duration: 6.9, repeat: Infinity, ease: "easeInOut", delay: 1.4 }}
              >
                <FloatingPetal variant="lavender" className="h-full w-full" />
              </motion.div>
              <motion.div
                className="pointer-events-none absolute right-[18%] bottom-[16%] h-7 w-7 sm:h-9 sm:w-9"
                animate={{ y: [0, 13, 0], rotate: [-8, 15, -8] }}
                transition={{ duration: 8.1, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              >
                <FloatingPetal variant="blush" className="h-full w-full" />
              </motion.div>
            </>
          )}

          {/* Header eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: fadingOut ? 0 : 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mb-8 flex flex-col items-center text-center sm:mb-10"
          >
            <p className="text-[11px] font-normal tracking-[0.36em] text-warm-brown uppercase sm:text-xs">
              {config.event.ceremonyTitle}
            </p>
            <p className="mt-1.5 font-serif text-lg italic text-dusty-rose-deep sm:text-xl">
              You are cordially invited
            </p>
          </motion.div>

          {/* 3D Layered Luxury Envelope */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.94 }}
            animate={{
              opacity: fadingOut ? 0 : 1,
              y: fadingOut ? -16 : 0,
              scale: fadingOut ? 1.03 : 1,
            }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[360px] sm:max-w-[430px]"
            style={{ perspective: "1400px" }}
          >
            {/* Soft grounded contact shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-7 left-1/2 h-9 w-[86%] -translate-x-1/2 rounded-full bg-warm-brown/15 blur-xl"
            />

            {/* Envelope body container */}
            <div className="relative aspect-[1.42/1] w-full">
              {/* Back wall + delicate inner lining */}
              <div className="envelope-lining absolute inset-0 overflow-hidden rounded-[6px] border border-dusty-rose/40 shadow-[0_24px_60px_-20px_rgba(121,84,94,0.28)]">
                {/* Soft inner ambient glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-blush/50 via-transparent to-warm-brown/10" />
              </div>

              {/* Sliding Luxury Invitation Card inside the pocket */}
              <motion.div
                initial={false}
                animate={{
                  y: cardRising ? "-62%" : "2%",
                  scale: cardRising ? 0.97 : 0.93,
                }}
                transition={{
                  duration: 0.92,
                  delay: stage === "opening" ? 0.12 : 0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="paper-texture absolute inset-x-[6%] top-[6%] bottom-[6%] flex flex-col items-center justify-center rounded-[5px] border border-dusty-rose/45 bg-ivory px-4 py-5 text-center shadow-[0_12px_32px_-12px_rgba(121,84,94,0.25)]"
                style={{ zIndex: cardRising ? 22 : 12 }}
              >
                <div className="pointer-events-none absolute inset-2 rounded-[3px] border border-dusty-rose/25" />
                <p className="text-[9px] tracking-[0.34em] text-ink-muted uppercase sm:text-[10px]">
                  {config.event.ceremonyTitle}
                </p>
                <p className="mt-2 font-serif text-2xl font-medium tracking-wide text-warm-brown-deep sm:text-3xl">
                  {config.groom.firstName}{" "}
                  <span className="font-serif italic font-light text-dusty-rose-deep">
                    &amp;
                  </span>{" "}
                  {config.bride.firstName}
                </p>
                <BotanicalDivider className="my-2 max-w-[160px]" />
                <p className="text-[10px] tracking-[0.22em] text-warm-brown uppercase sm:text-[11px]">
                  {config.event.displayDate}
                </p>
              </motion.div>

              {/* Left triangular flap */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[6px]"
                style={{ zIndex: 25 }}
              >
                <div
                  className="absolute inset-0 bg-gradient-to-br from-[#F9ECEE] via-[#F5DDE0] to-[#EED2D6]"
                  style={{ clipPath: "polygon(0 0, 52% 52%, 0 100%)" }}
                />
                {/* Crisp subtle seam edge */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                >
                  <line x1="0" y1="0" x2="50" y2="52" stroke="#C28D98" strokeOpacity="0.28" strokeWidth="0.4" />
                  <line x1="0" y1="100" x2="50" y2="52" stroke="#C28D98" strokeOpacity="0.22" strokeWidth="0.4" />
                </svg>
              </div>

              {/* Right triangular flap */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[6px]"
                style={{ zIndex: 25 }}
              >
                <div
                  className="absolute inset-0 bg-gradient-to-bl from-[#F9ECEE] via-[#F3D8DC] to-[#ECCED3]"
                  style={{ clipPath: "polygon(100% 0, 48% 52%, 100% 100%)" }}
                />
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                >
                  <line x1="100" y1="0" x2="50" y2="52" stroke="#C28D98" strokeOpacity="0.28" strokeWidth="0.4" />
                  <line x1="100" y1="100" x2="50" y2="52" stroke="#C28D98" strokeOpacity="0.22" strokeWidth="0.4" />
                </svg>
              </div>

              {/* Bottom pocket flap with embossed couple initials */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-[6px]"
                style={{ zIndex: 28 }}
              >
                <div
                  className="paper-texture absolute inset-0 bg-gradient-to-t from-[#EED2D7] via-[#F5DDE0] to-[#FBF2F3]"
                  style={{ clipPath: "polygon(0 100%, 50% 45%, 100% 100%)" }}
                />
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                >
                  <path
                    d="M0 100 L50 45 L100 100"
                    fill="none"
                    stroke="#C28D98"
                    strokeOpacity="0.38"
                    strokeWidth="0.5"
                  />
                </svg>
                {/* Embossed monogram on bottom flap */}
                <div className="absolute inset-x-0 bottom-[11%] flex flex-col items-center text-center">
                  <span className="font-serif text-lg tracking-[0.28em] text-warm-brown/85 sm:text-xl">
                    {config.initials.combined}
                  </span>
                </div>
              </div>

              {/* Top Hinged Flap (3D RotateX!) */}
              <motion.div
                initial={false}
                animate={{
                  rotateX: flapOpen ? -178 : 0,
                }}
                transition={{
                  duration: 0.85,
                  ease: [0.42, 0, 0.2, 1],
                }}
                style={{
                  transformOrigin: "top center",
                  transformStyle: "preserve-3d",
                  zIndex: flapOpen ? 10 : 35,
                }}
                className="pointer-events-none absolute inset-x-0 top-0 h-[59%]"
              >
                {/* Outer top flap face */}
                <div
                  className="paper-texture absolute inset-0 rounded-t-[6px] bg-gradient-to-b from-[#FBF0F2] via-[#F5DDE0] to-[#ECCED3] shadow-[0_8px_18px_-8px_rgba(121,84,94,0.28)]"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    backfaceVisibility: "hidden",
                  }}
                >
                  <svg
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                  >
                    <path
                      d="M0 0 L50 98 L100 0"
                      fill="none"
                      stroke="#C28D98"
                      strokeOpacity="0.45"
                      strokeWidth="0.6"
                    />
                  </svg>
                </div>

                {/* Inner flap lining visible when flipped open */}
                <div
                  className="envelope-lining absolute inset-0 rounded-t-[6px] border-t border-dusty-rose/35"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 50% 100%)",
                    transform: "rotateX(180deg)",
                    backfaceVisibility: "hidden",
                  }}
                />
              </motion.div>

              {/* Clickable Wax Seal with Heart Motif */}
              <motion.button
                type="button"
                onClick={handleOpen}
                aria-label="Break wax seal and open engagement invitation"
                initial={false}
                animate={{
                  scale:
                    stage === "breaking"
                      ? [1, 0.9, 1.08, 0]
                      : flapOpen
                      ? 0
                      : 1,
                  opacity: flapOpen ? 0 : stage === "breaking" ? [1, 1, 0.8, 0] : 1,
                  y: stage === "breaking" ? -6 : 0,
                }}
                whileHover={stage === "sealed" ? { scale: 1.06 } : undefined}
                whileTap={stage === "sealed" ? { scale: 0.95 } : undefined}
                transition={{
                  duration: stage === "breaking" ? 0.4 : 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ zIndex: 45 }}
                className="group absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus-visible:ring-2 focus-visible:ring-dusty-rose focus-visible:ring-offset-4 focus-visible:ring-offset-ivory"
              >
                <span className="relative block h-20 w-20 drop-shadow-[0_10px_18px_rgba(90,60,69,0.3)] sm:h-24 sm:w-24">
                  <WaxSealHeart className="h-full w-full" />
                </span>
                {/* Subtle pulsing halo hinting interactivity */}
                {stage === "sealed" && !prefersReducedMotion && (
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-full border border-dusty-rose/45"
                    animate={{ scale: [0.95, 1.15, 0.95], opacity: [0.55, 0, 0.55] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
              </motion.button>

              {/* Soft sparkle burst right as the wax seal lifts */}
              <AnimatePresence>
                {stage === "breaking" && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: [0, 1, 0], scale: [0.6, 1.5, 1.8] }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="pointer-events-none absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-dusty-rose"
                    style={{ zIndex: 46 }}
                  >
                    <Sparkles className="h-10 w-10" strokeWidth={1.3} />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Primary Open Invitation CTA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: fadingOut ? 0 : 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 flex flex-col items-center gap-3 text-center sm:mt-14"
          >
            <button
              type="button"
              onClick={handleOpen}
              disabled={stage !== "sealed"}
              className="group inline-flex min-h-12 cursor-pointer items-center gap-2.5 rounded-full border border-dusty-rose/55 bg-ivory/90 px-8 py-3.5 text-xs font-normal tracking-[0.26em] text-warm-brown-deep uppercase shadow-[0_10px_28px_-10px_rgba(121,84,94,0.28)] backdrop-blur-sm transition-all duration-300 hover:border-dusty-rose hover:bg-blush/55 hover:shadow-[0_14px_34px_-10px_rgba(121,84,94,0.36)] active:scale-[0.98] disabled:cursor-default disabled:opacity-70"
            >
              <MailOpen
                className="h-4 w-4 text-dusty-rose-deep transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.5}
              />
              <span>
                {stage === "sealed" ? "Open Invitation" : "Opening with Love…"}
              </span>
            </button>
            <p className="text-[11px] tracking-[0.16em] text-ink-muted">
              {stage === "sealed"
                ? "Tap the wax seal or button to reveal"
                : "Welcome to our celebration"}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
