"use client";

import React, { useEffect, useState } from "react";
import { CalendarHeart, Sparkles } from "lucide-react";
import { BotanicalDivider } from "./BotanicalDecor";
import { Reveal } from "./Reveal";

interface CountdownSectionProps {
  isoDateTime: string | null;
  displayDate: string;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

type CountdownState =
  | { status: "unset" }
  | { status: "loading" }
  | { status: "expired" }
  | { status: "counting"; time: TimeRemaining };

function calculateRemaining(targetMs: number): CountdownState {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { status: "expired" };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return {
    status: "counting",
    time: { days, hours, minutes, seconds },
  };
}

export function CountdownSection({
  isoDateTime,
  displayDate,
}: CountdownSectionProps) {
  const parsedTarget = isoDateTime ? Date.parse(isoDateTime) : NaN;
  const hasValidDate = Boolean(isoDateTime) && !Number.isNaN(parsedTarget);

  const [state, setState] = useState<CountdownState>(
    hasValidDate ? { status: "loading" } : { status: "unset" }
  );

  useEffect(() => {
    if (!hasValidDate) {
      return;
    }

    const update = () => {
      setState(calculateRemaining(parsedTarget));
    };

    const initialTimer = window.setTimeout(update, 0);
    const interval = window.setInterval(update, 1000);
    return () => {
      window.clearTimeout(initialTimer);
      window.clearInterval(interval);
    };
  }, [hasValidDate, parsedTarget]);

  const effectiveState: CountdownState = hasValidDate
    ? state
    : { status: "unset" };

  const units =
    effectiveState.status === "counting"
      ? [
          { label: "Days", value: effectiveState.time.days },
          { label: "Hours", value: effectiveState.time.hours },
          { label: "Minutes", value: effectiveState.time.minutes },
          { label: "Seconds", value: effectiveState.time.seconds },
        ]
      : null;

  return (
    <section
      aria-label="Countdown to the engagement ceremony"
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-lavender/35 to-ivory px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <p className="text-[11px] tracking-[0.34em] text-ink-muted uppercase">
            Counting Every Moment
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal text-warm-brown-deep sm:text-4xl">
            {effectiveState.status === "expired"
              ? "Celebrated With Love"
              : effectiveState.status === "unset"
              ? "Save the Date"
              : "Until We Celebrate"}
          </h2>

          <div className="mt-3 flex justify-center">
            <BotanicalDivider className="max-w-[200px]" />
          </div>

          {effectiveState.status === "unset" && (
            <div className="mx-auto mt-6 max-w-md rounded-3xl border border-dusty-rose/30 bg-ivory/80 px-7 py-8 shadow-[0_18px_45px_-24px_rgba(121,84,94,0.22)] backdrop-blur-xs">
              <CalendarHeart
                className="mx-auto h-7 w-7 text-dusty-rose-deep"
                strokeWidth={1.4}
              />
              <p className="mt-3 font-serif text-2xl text-warm-brown-deep">
                {displayDate}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                The live countdown will begin automatically once the ceremony
                date and time are added.
              </p>
            </div>
          )}

          {effectiveState.status === "expired" && (
            <div className="mx-auto mt-6 max-w-md rounded-3xl border border-sage-deep/35 bg-sage/35 px-7 py-8 shadow-[0_18px_45px_-24px_rgba(121,84,94,0.2)]">
              <Sparkles
                className="mx-auto h-7 w-7 text-warm-brown"
                strokeWidth={1.4}
              />
              <p className="mt-3 font-serif text-2xl text-warm-brown-deep">
                Thank you for celebrating with us!
              </p>
              <p className="mt-2 text-sm leading-relaxed text-warm-brown">
                We are deeply grateful for your love, warm wishes, and
                blessings as we begin this new chapter together.
              </p>
            </div>
          )}

          {effectiveState.status === "loading" && (
            <div
              aria-live="polite"
              className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5"
            >
              {["Days", "Hours", "Minutes", "Seconds"].map((label) => (
                <div
                  key={label}
                  className="rounded-2xl border border-dusty-rose/30 bg-ivory/85 px-4 py-6 shadow-[0_14px_34px_-22px_rgba(121,84,94,0.24)]"
                >
                  <span className="block font-serif text-4xl font-light text-warm-brown-deep/40 tabular-nums sm:text-5xl">
                    --
                  </span>
                  <span className="mt-2 block text-[10px] tracking-[0.28em] text-ink-muted uppercase">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          )}

          {units && (
            <div
              aria-live="polite"
              aria-atomic="false"
              className="mx-auto mt-8 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5"
            >
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="paper-texture relative overflow-hidden rounded-2xl border border-dusty-rose/35 bg-ivory/90 px-4 py-6 shadow-[0_16px_40px_-22px_rgba(121,84,94,0.26)] transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-dusty-rose/45 to-transparent"
                  />
                  <span className="block font-serif text-4xl font-light text-warm-brown-deep tabular-nums sm:text-5xl">
                    {String(unit.value).padStart(2, "0")}
                  </span>
                  <span className="mt-2 block text-[10px] tracking-[0.28em] text-ink-muted uppercase">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
