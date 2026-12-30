import React from "react";
import { CalendarHeart, Clock, Heart, MapPin, Navigation, Sparkles } from "lucide-react";
import type { InvitationConfig } from "@/config/invitation";
import { BotanicalDivider, FloralCorner } from "./BotanicalDecor";
import { EventActions } from "./EventActions";
import { Reveal } from "./Reveal";

interface EventDetailsSectionProps {
  config: InvitationConfig;
}

export function EventDetailsSection({ config }: EventDetailsSectionProps) {
  return (
    <section
      id="details"
      aria-labelledby="event-details-heading"
      className="relative overflow-hidden bg-gradient-to-b from-ivory via-blush/30 to-ivory-warm px-5 py-20 sm:px-8 sm:py-28"
    >
      <div className="relative mx-auto max-w-5xl">
        <Reveal className="mx-auto max-w-xl text-center">
          <p className="text-[11px] tracking-[0.34em] text-ink-muted uppercase">
            When &amp; Where
          </p>
          <h2
            id="event-details-heading"
            className="mt-2 font-serif text-3xl font-normal text-warm-brown-deep sm:text-4xl md:text-5xl"
          >
            Event Details
          </h2>
          <div className="mt-3 flex justify-center">
            <BotanicalDivider className="max-w-[220px]" />
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 sm:mt-12">
          <div className="paper-texture relative overflow-hidden rounded-[28px] border border-dusty-rose/35 bg-ivory/95 px-5 py-10 shadow-[0_24px_65px_-26px_rgba(121,84,94,0.24)] sm:px-10 sm:py-14">
            {/* Inner fine border */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-[20px] border border-dusty-rose/20 sm:inset-4"
            />
            <FloralCorner className="pointer-events-none absolute -top-4 -right-4 h-28 w-28 -scale-x-100 opacity-50 sm:h-36 sm:w-36" />

            <div className="relative z-10">
              {/* Shared Confirmed Event Date Header */}
              <div className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dusty-rose/28 bg-gradient-to-r from-blush/35 via-ivory to-lavender/35 px-6 py-5 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-dusty-rose/35 bg-ivory text-dusty-rose-deep shadow-xs">
                  <CalendarHeart className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <p className="mt-3 text-[10px] tracking-[0.32em] text-ink-muted uppercase">
                  {config.event.displayDay}
                </p>
                <p className="mt-1 font-serif text-3xl font-normal tracking-[0.03em] text-warm-brown-deep sm:text-4xl">
                  {config.event.displayDate}
                </p>
              </div>

              {/* Event Venue Card(s) */}
              <div
                className={`mt-8 grid gap-6 ${
                  config.event.locations.length === 1
                    ? "mx-auto max-w-2xl grid-cols-1"
                    : "grid-cols-1 md:grid-cols-2 md:gap-8"
                }`}
              >
                {config.event.locations.map((loc) => {
                  const hasMapsUrl = /^https?:\/\//i.test(loc.googleMapsUrl.trim());
                  const hasMapEmbed = Boolean(
                    loc.mapEmbedUrl && /^https?:\/\//i.test(loc.mapEmbedUrl.trim())
                  );
                  const isBlush = loc.accent === "blush";

                  return (
                    <article
                      key={loc.id}
                      className={`flex h-full flex-col items-center justify-between rounded-2xl border px-5 py-8 text-center shadow-[0_14px_38px_-24px_rgba(121,84,94,0.22)] transition-transform duration-300 hover:-translate-y-0.5 sm:px-8 ${
                        isBlush
                          ? "border-dusty-rose/32 bg-gradient-to-b from-blush/28 via-ivory to-ivory"
                          : "border-sage-deep/35 bg-gradient-to-b from-sage/30 via-ivory to-ivory"
                      }`}
                    >
                      <div className="flex w-full flex-col items-center">
                        <div
                          className={`flex h-12 w-12 items-center justify-center rounded-full border ${
                            isBlush
                              ? "border-dusty-rose/38 bg-blush/55 text-dusty-rose-deep"
                              : "border-sage-deep/40 bg-sage/55 text-warm-brown"
                          }`}
                        >
                          {isBlush ? (
                            <Heart className="h-5 w-5" strokeWidth={1.5} />
                          ) : (
                            <Sparkles className="h-5 w-5" strokeWidth={1.5} />
                          )}
                        </div>

                        <p className="mt-4 text-[10px] tracking-[0.32em] text-ink-muted uppercase">
                          {loc.label}
                        </p>

                        <h3 className="mt-2 font-serif text-2xl leading-snug font-normal text-warm-brown-deep sm:text-[1.7rem]">
                          {loc.venueName}
                        </h3>

                        {loc.address ? (
                          <p className="mt-2.5 flex max-w-md items-start justify-center gap-1.5 text-sm leading-relaxed text-ink-muted">
                            <MapPin
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-dusty-rose-deep"
                              strokeWidth={1.6}
                            />
                            <span>{loc.address}</span>
                          </p>
                        ) : (
                          <p className="mt-2.5 flex max-w-xs items-center justify-center gap-1.5 text-sm italic text-ink-muted">
                            <MapPin
                              className="h-3.5 w-3.5 shrink-0 text-sage-deep"
                              strokeWidth={1.6}
                            />
                            <span>Open map below for exact location &amp; route</span>
                          </p>
                        )}

                        <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-dusty-rose/25 bg-ivory-warm px-4 py-1.5 text-xs tracking-[0.06em] text-warm-brown">
                          <Clock className="h-3.5 w-3.5 text-dusty-rose-deep" strokeWidth={1.6} />
                          <span>{loc.time}</span>
                        </div>

                        {/* Embedded Interactive Map */}
                        {hasMapEmbed && (
                          <div className="mt-6 w-full overflow-hidden rounded-2xl border border-dusty-rose/30 bg-ivory-warm p-1.5 shadow-[0_12px_30px_-18px_rgba(121,84,94,0.28)]">
                            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl sm:aspect-[16/9]">
                              <iframe
                                src={loc.mapEmbedUrl}
                                title={`Interactive map for ${loc.venueName}`}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                allowFullScreen
                                className="h-full w-full border-0"
                              />
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Google Maps Directions Button */}
                      <div className="mt-6">
                        {hasMapsUrl ? (
                          <a
                            href={loc.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open Google Maps directions to ${loc.venueName} (${loc.label}) in a new tab`}
                            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-6 py-2.5 text-xs tracking-[0.2em] text-warm-brown-deep uppercase shadow-xs transition-all duration-300 active:scale-[0.98] ${
                              isBlush
                                ? "border-dusty-rose/50 bg-blush/55 hover:border-dusty-rose hover:bg-blush/85"
                                : "border-sage-deep/50 bg-sage/60 hover:border-sage-deep hover:bg-sage/90"
                            }`}
                          >
                            <Navigation
                              className={`h-3.5 w-3.5 ${
                                isBlush ? "text-dusty-rose-deep" : "text-warm-brown"
                              }`}
                              strokeWidth={1.7}
                            />
                            <span>Get Directions</span>
                          </a>
                        ) : (
                          <span
                            role="status"
                            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-dashed border-dusty-rose/45 bg-ivory-warm/80 px-5 py-2 text-[11px] tracking-[0.14em] text-ink-muted"
                          >
                            <Navigation className="h-3.5 w-3.5 opacity-60" strokeWidth={1.5} />
                            <span>Map directions coming soon</span>
                          </span>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Divider + Share Actions */}
              <div className="mt-10 border-t border-dusty-rose/20 pt-8 text-center">
                <p className="font-serif text-xl italic text-warm-brown">
                  Share this invitation with family &amp; friends
                </p>
                <EventActions config={config} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
