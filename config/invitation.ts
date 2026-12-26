export interface PersonProfile {
  /** First name displayed prominently in the hero & envelope */
  firstName: string;
  /** Full name displayed in formal invitation copy (update with surname) */
  fullName: string;
  /** Optional parents' names shown in the family message */
  parentsLine?: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  /** Used to craft the editorial scrapbook grid proportions */
  aspect: "portrait" | "landscape" | "square";
  /** Subtle scrapbook tilt applied on larger screens only */
  tiltClass: string;
  /** Optional CSS object-position value to keep faces cleanly framed */
  objectPosition?: string;
}

export interface EventLocation {
  id: string;
  label: string;
  time: string;
  venueName: string;
  /** Verified address — leave empty if still awaiting confirmation */
  address: string;
  googleMapsUrl: string;
  accent: "blush" | "sage";
}

export interface EventDetails {
  /** Ceremony heading shown above the couple's names */
  ceremonyTitle: string;
  /**
   * ISO-8601 date-time WITH timezone offset for the live countdown & calendar export.
   * Example: "2027-01-10T10:30:00+05:30"
   */
  isoDateTime: string | null;
  /** Set to true once the exact start time is confirmed (enables Add to Calendar) */
  timeConfirmed: boolean;
  /** Optional duration in minutes for the downloadable calendar invite */
  durationMinutes: number;
  /** Human-readable date string shown across the invitation */
  displayDate: string;
  /** Human-readable day of week (optional) */
  displayDay: string;
  /** Human-readable ceremony time */
  displayTime: string;
  /** Primary venue name (used for quick references) */
  venueName: string;
  /** Complete primary venue street address */
  venueAddress: string;
  /** Primary venue Google Maps URL */
  googleMapsUrl: string;
  /** Individual event locations (Engagement & Reception) */
  locations: EventLocation[];
}

export interface InvitationMessages {
  tagline: string;
  englishHeading: string;
  englishBody: string;
  malayalamHeading: string;
  malayalamBody: string;
  familyHeading: string;
  familyMessage: string;
  familyMalayalamLine: string;
  closingNote: string;
}

export interface InvitationConfig {
  groom: PersonProfile;
  bride: PersonProfile;
  /** Initials shown on the wax seal / envelope flap */
  initials: {
    first: string;
    second: string;
    combined: string;
  };
  /**
   * Canonical deployed website URL used for Open Graph previews and WhatsApp sharing.
   * Prefer setting `NEXT_PUBLIC_SITE_URL` in Vercel environment variables.
   */
  siteUrl: string;
  event: EventDetails;
  heroImage: {
    src: string;
    alt: string;
    caption: string;
    /** CSS object-position value to keep faces centered in the arch frame */
    objectPosition?: string;
  };
  messages: InvitationMessages;
  gallery: GalleryPhoto[];
  music: {
    src: string;
    title: string;
    subtitle: string;
    defaultVolume: number;
  };
  whatsapp: {
    buttonLabel: string;
    /** Intro line for the encoded WhatsApp message */
    introLine: string;
    /** Closing line for the encoded WhatsApp message */
    closingLine: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}

/**
 * ───────────────────────────────────────────────────────────────
 * CENTRALIZED INVITATION CONFIGURATION
 * Update all couple, venue, date, photo, and music details here.
 * ───────────────────────────────────────────────────────────────
 */
export const invitationConfig: InvitationConfig = {
  groom: {
    firstName: "Basil",
    fullName: "Basil",
    parentsLine: "With the blessings of Basil's beloved family",
  },
  bride: {
    firstName: "Jesna",
    fullName: "Jesna",
    parentsLine: "With the blessings of Jesna's beloved family",
  },
  initials: {
    first: "B",
    second: "J",
    combined: "B & J",
  },

  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
    "https://basilwedsjesna.vercel.app",

  event: {
    ceremonyTitle: "Engagement Ceremony",
    // Update the time portion (e.g., "2027-01-10T10:30:00+05:30") and set timeConfirmed to true once confirmed.
    isoDateTime: "2027-01-10T00:00:00+05:30",
    timeConfirmed: false,
    durationMinutes: 180,
    displayDate: "10 January 2027",
    displayDay: "Sunday",
    displayTime: "Time to be announced",
    venueName: "Mar Ignathious Noorono Church, 14 Mile",
    venueAddress: "14th Mile, Mannamkandam, Valara P.O., Adimali, Idukki, Kerala 685561",
    googleMapsUrl: "https://share.google/tCnIapPc1OXw4ja3U",
    locations: [
      {
        id: "engagement",
        label: "Engagement Ceremony",
        time: "Time to be announced",
        venueName: "Mar Ignathious Noorono Church, 14 Mile",
        address: "14th Mile, Mannamkandam, Valara P.O., Adimali, Idukki, Kerala 685561",
        googleMapsUrl: "https://share.google/tCnIapPc1OXw4ja3U",
        accent: "blush",
      },
      {
        id: "reception",
        label: "Reception",
        time: "Time to be announced",
        venueName: "St Antony's Catholic Church",
        address: "",
        googleMapsUrl: "https://share.google/BpPStR6A1NM4M6YsS",
        accent: "sage",
      },
    ],
  },

  heroImage: {
    src: "/images/couple-hero.jpg",
    alt: "Basil and Jesna smiling together in front of a white arched window",
    caption: "Two hearts, one timeless promise",
    objectPosition: "50% 45%",
  },

  messages: {
    tagline: "Two souls, one serene beginning — surrounded by love, laughter, and grace.",
    englishHeading: "With Joyful Hearts",
    englishBody:
      "Together with our families, we joyfully invite you to celebrate the engagement of Basil and Jesna. As we take this beautiful step into a lifetime of love, companionship, and shared dreams, your presence, warmth, and heartfelt blessings would mean the world to us.",
    malayalamHeading: "സ്നേഹപൂർവ്വം ക്ഷണിക്കുന്നു",
    malayalamBody:
      "സ്നേഹപൂർവ്വം ബേസിലിന്റെയും ജെസ്നയുടെയും വിവാഹനിശ്ചയ ചടങ്ങിലേക്ക് നിങ്ങളെ ഹൃദയപൂർവ്വം ക്ഷണിക്കുന്നു. ഞങ്ങളുടെ പുതിയ ജീവിതയാത്രയുടെ ഈ മനോഹരമായ തുടക്കത്തിൽ നിങ്ങളുടെ സാന്നിധ്യവും പ്രാർത്ഥനയും അനുഗ്രഹവും ഞങ്ങൾക്ക് ഏറെ വിലപ്പെട്ടതാണ്.",
    familyHeading: "From Our Families",
    familyMessage:
      "With grateful hearts and boundless happiness, both families warmly look forward to welcoming you, sharing cherished moments, and celebrating this auspicious occasion together.",
    familyMalayalamLine: "നിങ്ങളുടെ സ്നേഹസാന്നിധ്യം ഞങ്ങളുടെ സന്തോഷം ഇരട്ടിയാക്കും.",
    closingNote: "With love & warm regards, Basil & Jesna",
  },

  gallery: [
    {
      id: "moment-1",
      src: "/images/gallery-01-bicycle.jpg",
      alt: "Basil and Jesna laughing together on a white bicycle with purple flowers under pink bougainvillea",
      caption: "Laughter beneath the blossoms",
      aspect: "landscape",
      tiltClass: "md:-rotate-[0.8deg]",
      objectPosition: "50% 42%",
    },
    {
      id: "moment-2",
      src: "/images/gallery-02-closeup.jpg",
      alt: "Close-up portrait of Basil embracing Jesna with warm smiles against lush green foliage",
      caption: "Always home in your smile",
      aspect: "portrait",
      tiltClass: "md:rotate-1",
      objectPosition: "50% 25%",
    },
    {
      id: "moment-3",
      src: "/images/gallery-03-window.jpg",
      alt: "Basil and Jesna smiling through a round window framed by purple bougainvillea and greenery",
      caption: "Framed in bloom & quiet joy",
      aspect: "portrait",
      tiltClass: "md:-rotate-1",
      objectPosition: "50% 30%",
    },
    {
      id: "moment-4",
      src: "/images/gallery-04-garden.jpg",
      alt: "Basil and Jesna walking hand in hand along a garden stone path looking at each other",
      caption: "Every step, hand in hand",
      aspect: "portrait",
      tiltClass: "md:rotate-[0.75deg]",
      objectPosition: "50% 38%",
    },
    {
      id: "moment-5",
      src: "/images/gallery-05-bougainvillea.jpg",
      alt: "Basil and Jesna holding hands and smiling warmly beside pink bougainvillea flowers",
      caption: "Moments that feel like forever",
      aspect: "portrait",
      tiltClass: "md:-rotate-[0.75deg]",
      objectPosition: "50% 32%",
    },
    {
      id: "moment-6",
      src: "/images/gallery-06-arch.jpg",
      alt: "Basil and Jesna smiling in front of a blue wall with a white arched window",
      caption: "Two hearts, one timeless promise",
      aspect: "portrait",
      tiltClass: "md:rotate-1",
      objectPosition: "50% 45%",
    },
    {
      id: "moment-7",
      src: "/images/gallery-07-wall.jpg",
      alt: "Basil and Jesna standing together smiling under a tiled roof awning beside a minimal wall",
      caption: "Simple days, endless warmth",
      aspect: "portrait",
      tiltClass: "md:-rotate-1",
      objectPosition: "50% 42%",
    },
  ],

  music: {
    // Replace with your preferred romantic MP3/WAV inside `public/audio/`
    src: "/audio/invitation-melody.wav",
    title: "Soft Prelude",
    subtitle: "Background melody",
    defaultVolume: 0.35,
  },

  whatsapp: {
    buttonLabel: "Share via WhatsApp",
    introLine: "You are warmly invited to the Engagement Ceremony of",
    closingLine: "We would be honored by your presence and blessings!",
  },

  seo: {
    title: "Basil & Jesna | Engagement Ceremony Invitation",
    description:
      "You are warmly invited to celebrate the Engagement Ceremony of Basil & Jesna. Open the digital invitation for ceremony details, gallery, and venue directions.",
    keywords: [
      "Basil and Jesna",
      "Engagement Invitation",
      "Basil weds Jesna",
      "Engagement Ceremony",
      "Malayalam Engagement Invitation",
    ],
  },
};

export function getCoupleDisplayNames(config: InvitationConfig = invitationConfig) {
  return `${config.groom.firstName} & ${config.bride.firstName}`;
}

export function buildWhatsAppShareText(
  pageUrl: string,
  config: InvitationConfig = invitationConfig
): string {
  const names = getCoupleDisplayNames(config);
  const lines = [
    `${config.whatsapp.introLine} *${names}*`,
    "",
    `Date: ${config.event.displayDay}, ${config.event.displayDate}`,
  ];

  for (const loc of config.event.locations) {
    lines.push("", `*${loc.label}*`);
    lines.push(`Venue: ${loc.venueName}`);
    if (loc.address) {
      lines.push(`Address: ${loc.address}`);
    }
    if (loc.time && loc.time !== "Time to be announced") {
      lines.push(`Time: ${loc.time}`);
    }
    if (loc.googleMapsUrl) {
      lines.push(`Map: ${loc.googleMapsUrl}`);
    }
  }

  lines.push("", config.whatsapp.closingLine, "", pageUrl);
  return lines.join("\n");
}
