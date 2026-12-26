"use client";

import React, { useState } from "react";
import { CalendarPlus, Check, Copy, Share2 } from "lucide-react";
import {
  buildWhatsAppShareText,
  getCoupleDisplayNames,
  type InvitationConfig,
} from "@/config/invitation";

interface EventActionsProps {
  config: InvitationConfig;
}

function formatIcsDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

export function EventActions({ config }: EventActionsProps) {
  const [copied, setCopied] = useState(false);

  const getCurrentUrl = () => {
    if (typeof window !== "undefined" && window.location?.origin) {
      return window.location.origin;
    }
    return config.siteUrl;
  };

  const handleWhatsAppShare = () => {
    const shareText = buildWhatsAppShareText(getCurrentUrl(), config);
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyLink = async () => {
    const url = getCurrentUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for older mobile webviews
      const input = document.createElement("input");
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleDownloadCalendar = () => {
    if (!config.event.isoDateTime) return;
    const start = new Date(config.event.isoDateTime);
    if (Number.isNaN(start.getTime())) return;

    const end = new Date(
      start.getTime() + config.event.durationMinutes * 60 * 1000
    );
    const title = `${getCoupleDisplayNames(config)} — ${config.event.ceremonyTitle}`;
    const location = `${config.event.venueName}, ${config.event.venueAddress}`;
    const description = `${config.messages.englishBody}\n\n${getCurrentUrl()}`;

    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//BasilWedsJesna//Engagement Invitation//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      `UID:${config.groom.firstName.toLowerCase()}-${config.bride.firstName.toLowerCase()}-engagement@invitation`,
      `DTSTAMP:${formatIcsDate(new Date())}`,
      `DTSTART:${formatIcsDate(start)}`,
      `DTEND:${formatIcsDate(end)}`,
      `SUMMARY:${escapeIcsText(title)}`,
      `DESCRIPTION:${escapeIcsText(description)}`,
      `LOCATION:${escapeIcsText(location)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const blobUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = blobUrl;
    link.download = `${config.groom.firstName.toLowerCase()}-${config.bride.firstName.toLowerCase()}-engagement.ics`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl);
  };

  const hasValidCalendarDate =
    config.event.timeConfirmed &&
    Boolean(config.event.isoDateTime) &&
    !Number.isNaN(Date.parse(config.event.isoDateTime ?? ""));

  return (
    <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
      {/* Primary WhatsApp Share Button */}
      <button
        type="button"
        onClick={handleWhatsAppShare}
        aria-label="Share this engagement invitation on WhatsApp"
        className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border border-sage-deep/55 bg-sage/75 px-7 py-3 text-xs font-medium tracking-[0.2em] text-warm-brown-deep uppercase shadow-[0_10px_26px_-12px_rgba(90,60,69,0.22)] transition-all duration-300 hover:bg-sage hover:shadow-[0_14px_30px_-12px_rgba(90,60,69,0.3)] active:scale-[0.98] sm:w-auto"
      >
        <Share2 className="h-4 w-4 text-warm-brown" strokeWidth={1.6} />
        <span>{config.whatsapp.buttonLabel}</span>
      </button>

      {/* Copy Link Button */}
      <button
        type="button"
        onClick={handleCopyLink}
        aria-label="Copy invitation website link"
        className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-dusty-rose/45 bg-ivory px-6 py-3 text-xs tracking-[0.2em] text-warm-brown-deep uppercase transition-all duration-300 hover:border-dusty-rose hover:bg-blush/45 active:scale-[0.98] sm:w-auto"
      >
        {copied ? (
          <>
            <Check className="h-4 w-4 text-sage-deep" strokeWidth={2} />
            <span>Link Copied</span>
          </>
        ) : (
          <>
            <Copy className="h-4 w-4 text-dusty-rose-deep" strokeWidth={1.6} />
            <span>Copy Link</span>
          </>
        )}
      </button>

      {/* Optional Add to Calendar button (shown when isoDateTime is configured) */}
      {hasValidCalendarDate && (
        <button
          type="button"
          onClick={handleDownloadCalendar}
          aria-label="Add engagement ceremony to your calendar"
          className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-dusty-rose/35 bg-lavender/60 px-6 py-3 text-xs tracking-[0.2em] text-warm-brown-deep uppercase transition-all duration-300 hover:bg-lavender active:scale-[0.98] sm:w-auto"
        >
          <CalendarPlus className="h-4 w-4 text-warm-brown" strokeWidth={1.6} />
          <span>Add to Calendar</span>
        </button>
      )}
    </div>
  );
}
