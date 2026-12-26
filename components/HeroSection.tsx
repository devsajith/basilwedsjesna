"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { InvitationConfig } from "@/config/invitation";
import {
  BotanicalDivider,
  FloatingPetal,
  FloralCorner,
} from "./BotanicalDecor";

interface HeroSectionProps {
  config: InvitationConfig;
}

export function HeroSection({ config }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], [0, 48]);
  const textParallaxY = useTransform(scrollYProgress, [0, 1], [0, -24]);
  const petalFloatY = useTransform(scrollYProgress, [0, 1], [0, 68]);

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Couple introduction and engagement ceremony hero"
      className="relative flex min-h-svh w-full flex-col items-center justify-center overflow-hidden px-5 pt-16 pb-14 pastel-canvas paper-texture sm:px-8 sm:pt-20 sm:pb-16"
    >
      {/* Corner botanical accents */}
      <FloralCorner className="pointer-events-none absolute -top-5 -left-5 h-36 w-36 opacity-70 sm:h-52 sm:w-52 md:h-64 md:w-64" />
      <FloralCorner className="pointer-events-none absolute -top-5 -right-5 h-36 w-36 -scale-x-100 opacity-60 sm:h-52 sm:w-52 md:h-64 md:w-64" />

      {/* Subtle floating petals responding to scroll */}
      {!prefersReducedMotion && (
        <>
          <motion.div
            style={{ y: petalFloatY }}
            className="pointer-events-none absolute top-[22%] left-[7%] hidden h-8 w-8 sm:block md:left-[12%]"
          >
            <FloatingPetal variant="sage" className="h-full w-full -rotate-12" />
          </motion.div>
          <motion.div
            style={{ y: imageParallaxY }}
            className="pointer-events-none absolute top-[34%] right-[6%] hidden h-7 w-7 sm:block md:right-[11%]"
          >
            <FloatingPetal variant="blush" className="h-full w-full rotate-12" />
          </motion.div>
          <motion.div
            style={{ y: petalFloatY }}
            className="pointer-events-none absolute bottom-[22%] left-[10%] hidden h-6 w-6 lg:block"
          >
            <FloatingPetal variant="lavender" className="h-full w-full rotate-45" />
          </motion.div>
        </>
      )}

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        {/* Arch-framed editorial portrait */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: imageParallaxY }}
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[320px] sm:max-w-[380px] lg:order-2 lg:max-w-[430px]"
        >
          {/* Offset fine outer arch border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-3 -right-3 bottom-3 left-3 rounded-t-full border border-dusty-rose/45 sm:-top-4 sm:-right-4 sm:bottom-4 sm:left-4"
          />
          {/* Main arch portrait frame */}
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-full border-[6px] border-ivory bg-blush/35 shadow-[0_28px_65px_-22px_rgba(121,84,94,0.3)] ring-1 ring-dusty-rose/30">
            <Image
              src={config.heroImage.src}
              alt={config.heroImage.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 640px) 320px, (max-width: 1024px) 380px, 430px"
              style={{ objectPosition: config.heroImage.objectPosition ?? "center" }}
              className="object-cover transition-transform duration-1000 hover:scale-[1.03]"
            />
            {/* Delicate inner ivory vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-t-full ring-1 ring-inset ring-ivory/55"
            />
          </div>

          {/* Subtle archival caption plate */}
          <div className="mx-auto mt-4 flex max-w-[260px] items-center justify-center gap-2 text-center">
            <span className="h-px w-6 bg-dusty-rose/45" aria-hidden="true" />
            <p className="font-serif text-sm italic text-ink-muted">
              {config.heroImage.caption}
            </p>
            <span className="h-px w-6 bg-dusty-rose/45" aria-hidden="true" />
          </div>
        </motion.div>

        {/* Couple typography & ceremony heading */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: textParallaxY }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center text-center lg:order-1 lg:items-center"
        >
          {/* Ceremony eyebrow */}
          <div className="inline-flex items-center gap-3 rounded-full border border-dusty-rose/35 bg-ivory/75 px-4 py-1.5 backdrop-blur-xs">
            <span className="h-1 w-1 rounded-full bg-dusty-rose" aria-hidden="true" />
            <span className="text-[11px] font-normal tracking-[0.32em] text-warm-brown uppercase sm:text-xs">
              {config.event.ceremonyTitle}
            </span>
            <span className="h-1 w-1 rounded-full bg-dusty-rose" aria-hidden="true" />
          </div>

          {/* Couple names with decorative editorial ampersand */}
          <h1 className="mt-6 flex flex-col items-center font-serif text-warm-brown-deep sm:mt-8">
            <span className="text-5xl font-light tracking-[0.04em] sm:text-6xl md:text-7xl xl:text-[5.25rem] xl:leading-[1.02]">
              {config.groom.firstName}
            </span>
            <span
              aria-hidden="true"
              className="my-1 font-serif text-4xl font-light italic text-dusty-rose sm:my-2 sm:text-5xl md:text-6xl"
            >
              &amp;
            </span>
            <span className="text-5xl font-light tracking-[0.04em] sm:text-6xl md:text-7xl xl:text-[5.25rem] xl:leading-[1.02]">
              {config.bride.firstName}
            </span>
          </h1>

          <BotanicalDivider className="my-6 max-w-[240px] sm:my-7" />

          {/* Event date & day */}
          <div className="space-y-1">
            <p className="text-[11px] tracking-[0.32em] text-ink-muted uppercase">
              {config.event.displayDay}
            </p>
            <p className="font-serif text-2xl font-normal tracking-[0.06em] text-warm-brown sm:text-3xl">
              {config.event.displayDate}
            </p>
          </div>

          {/* Romantic tagline */}
          <p className="mt-5 max-w-md font-serif text-lg leading-relaxed italic text-ink-muted sm:text-xl">
            &ldquo;{config.messages.tagline}&rdquo;
          </p>

          {/* Subtle navigation cue */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#message"
              className="inline-flex min-h-11 items-center rounded-full border border-dusty-rose/45 bg-ivory/85 px-6 py-2.5 text-[11px] tracking-[0.24em] text-warm-brown-deep uppercase shadow-sm transition-all duration-300 hover:border-dusty-rose hover:bg-blush/50"
            >
              Read Invitation
            </a>
            <a
              href="#details"
              className="inline-flex min-h-11 items-center rounded-full border border-sage-deep/40 bg-sage/45 px-6 py-2.5 text-[11px] tracking-[0.24em] text-warm-brown-deep uppercase transition-all duration-300 hover:bg-sage/75"
            >
              Event Details
            </a>
          </div>
        </motion.div>
      </div>

      {/* Gentle scroll indicator */}
      <motion.a
        href="#message"
        aria-label="Scroll to invitation message"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="mt-10 flex flex-col items-center gap-1 text-ink-muted transition-colors hover:text-warm-brown-deep lg:absolute lg:bottom-6 lg:mt-0"
      >
        <span className="text-[10px] tracking-[0.28em] uppercase">Scroll</span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4 text-dusty-rose-deep" strokeWidth={1.5} />
        </motion.span>
      </motion.a>
    </section>
  );
}
