import React from "react";
import { Heart } from "lucide-react";
import type { InvitationConfig } from "@/config/invitation";
import { BotanicalDivider, FloralCorner } from "./BotanicalDecor";
import { Reveal } from "./Reveal";

interface InvitationMessageSectionProps {
  config: InvitationConfig;
}

export function InvitationMessageSection({
  config,
}: InvitationMessageSectionProps) {
  return (
    <section
      id="message"
      aria-labelledby="invitation-message-heading"
      className="relative overflow-hidden bg-ivory py-20 px-5 sm:px-8 sm:py-28"
    >
      {/* Subtle pastel ambient backdrop washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 h-80 w-[90%] max-w-4xl -translate-x-1/2 rounded-full bg-gradient-to-r from-blush/35 via-lavender/35 to-sage/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-3xl">
        <Reveal>
          <div className="paper-texture relative overflow-hidden rounded-[28px] border border-dusty-rose/35 bg-ivory/95 px-6 py-12 shadow-[0_24px_70px_-28px_rgba(121,84,94,0.22)] sm:px-12 sm:py-16 md:px-16">
            {/* Inner delicate editorial frame */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[20px] border border-dusty-rose/22 sm:inset-4"
            />

            {/* Corner botanicals */}
            <FloralCorner className="pointer-events-none absolute -top-4 -left-4 h-28 w-28 opacity-55 sm:h-36 sm:w-36" />
            <FloralCorner className="pointer-events-none absolute -right-4 -bottom-4 h-28 w-28 rotate-180 opacity-55 sm:h-36 sm:w-36" />

            <div className="relative z-10 flex flex-col items-center text-center">
              {/* Small heart motif */}
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-dusty-rose/35 bg-blush/40 text-dusty-rose-deep">
                <Heart className="h-4 w-4" strokeWidth={1.5} />
              </div>

              {/* English invitation message */}
              <p className="text-[11px] tracking-[0.34em] text-ink-muted uppercase">
                An Invitation
              </p>
              <h2
                id="invitation-message-heading"
                className="mt-2 font-serif text-3xl font-normal tracking-[0.03em] text-warm-brown-deep sm:text-4xl md:text-[2.6rem]"
              >
                {config.messages.englishHeading}
              </h2>
              <p className="mt-5 max-w-xl font-serif text-lg leading-[1.85] text-warm-brown sm:text-[1.22rem]">
                {config.messages.englishBody}
              </p>

              <BotanicalDivider className="my-9 max-w-[230px] sm:my-10" />

              {/* Malayalam invitation message */}
              <div lang="ml" className="w-full max-w-xl">
                <p className="malayalam-text text-sm font-medium text-dusty-rose-deep sm:text-[0.95rem]">
                  {config.messages.malayalamHeading}
                </p>
                <p className="malayalam-text mt-3 text-[1.02rem] font-normal text-warm-brown-deep sm:text-[1.12rem]">
                  {config.messages.malayalamBody}
                </p>
              </div>

              {/* Family invitation note */}
              <div className="mt-10 w-full rounded-2xl border border-sage-deep/30 bg-gradient-to-br from-sage/35 via-ivory to-lavender/35 px-6 py-7 sm:px-9">
                <p className="text-[11px] tracking-[0.3em] text-warm-brown uppercase">
                  {config.messages.familyHeading}
                </p>
                <p className="mt-3 text-sm leading-[1.85] text-warm-brown-deep/90 sm:text-[0.97rem]">
                  {config.messages.familyMessage}
                </p>
                <p
                  lang="ml"
                  className="malayalam-text mt-3 text-sm font-medium text-warm-brown sm:text-[0.95rem]"
                >
                  {config.messages.familyMalayalamLine}
                </p>
                {(config.groom.parentsLine || config.bride.parentsLine) && (
                  <div className="mt-4 flex flex-col items-center justify-center gap-1 border-t border-dusty-rose/20 pt-4 font-serif text-base italic text-ink-muted sm:flex-row sm:gap-4">
                    {config.groom.parentsLine && (
                      <span>{config.groom.parentsLine}</span>
                    )}
                    {config.groom.parentsLine && config.bride.parentsLine && (
                      <span
                        aria-hidden="true"
                        className="hidden h-1 w-1 rounded-full bg-dusty-rose sm:inline-block"
                      />
                    )}
                    {config.bride.parentsLine && (
                      <span>{config.bride.parentsLine}</span>
                    )}
                  </div>
                )}
              </div>

              {/* Signature closing */}
              <p className="mt-8 font-serif text-xl italic text-dusty-rose-deep sm:text-2xl">
                {config.messages.closingNote}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
