import React from "react";

interface CornerProps {
  className?: string;
}

/**
 * Delicate watercolor-inspired botanical corner cluster
 * (blush roses, sage eucalyptus leaves, lavender sprigs, baby's breath)
 */
export function FloralCorner({ className = "" }: CornerProps) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Main curved stem */}
      <path
        d="M14 206 C 32 142, 62 88, 128 42 C 154 24, 182 14, 208 10"
        stroke="#8FA389"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Secondary stem */}
      <path
        d="M18 164 C 54 140, 88 122, 134 114"
        stroke="#9AA992"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Lavender stem */}
      <path
        d="M66 102 C 62 66, 70 38, 86 14"
        stroke="#8E86A0"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.55"
      />

      {/* Sage eucalyptus leaves */}
      <g fill="#DCE5D8" stroke="#8FA389" strokeWidth="0.8" opacity="0.9">
        <path d="M36 168 C 12 152, 8 126, 26 116 C 44 128, 48 152, 36 168 Z" />
        <path d="M62 128 C 36 114, 34 88, 52 80 C 70 92, 72 114, 62 128 Z" />
        <path d="M98 76 C 78 58, 82 32, 102 28 C 118 44, 114 64, 98 76 Z" />
        <path d="M138 38 C 124 22, 134 4, 152 6 C 162 20, 154 34, 138 38 Z" />
        <path d="M74 134 C 90 144, 112 140, 120 124 C 102 114, 84 118, 74 134 Z" />
        <path d="M114 96 C 134 102, 154 92, 158 76 C 138 68, 120 78, 114 96 Z" />
        <path d="M40 190 C 56 198, 76 190, 82 174 C 66 166, 48 174, 40 190 Z" />
      </g>

      {/* Subtle leaf midribs */}
      <g stroke="#8FA389" strokeWidth="0.6" opacity="0.5">
        <path d="M36 168 C 32 148, 29 132, 26 118" />
        <path d="M62 128 C 58 110, 55 96, 52 82" />
        <path d="M98 76 C 99 60, 100 44, 102 30" />
        <path d="M74 134 C 89 132, 104 129, 118 124" />
        <path d="M114 96 C 128 91, 142 84, 156 76" />
      </g>

      {/* Muted lavender blossoms */}
      <g fill="#E9E2F0" stroke="#B6A8C9" strokeWidth="0.6">
        <ellipse cx="70" cy="70" rx="5.5" ry="3.2" transform="rotate(-35 70 70)" />
        <ellipse cx="78" cy="60" rx="5" ry="3" transform="rotate(28 78 60)" />
        <ellipse cx="69" cy="48" rx="5.2" ry="3" transform="rotate(-25 69 48)" />
        <ellipse cx="81" cy="40" rx="4.5" ry="2.8" transform="rotate(30 81 40)" />
        <ellipse cx="76" cy="28" rx="4.2" ry="2.6" transform="rotate(-20 76 28)" />
        <ellipse cx="85" cy="18" rx="3.4" ry="2.2" transform="rotate(20 85 18)" />
      </g>

      {/* Main blush garden rose */}
      <g transform="translate(52 146)">
        <circle cx="0" cy="0" r="22" fill="#F5DDE0" opacity="0.92" />
        <ellipse cx="-10" cy="-7" rx="11" ry="8.5" fill="#F8E7E9" stroke="#C28D98" strokeWidth="0.6" transform="rotate(-22 -10 -7)" />
        <ellipse cx="10" cy="-6" rx="11" ry="8" fill="#F2D4D8" stroke="#C28D98" strokeWidth="0.6" transform="rotate(20 10 -6)" />
        <ellipse cx="-8" cy="9" rx="10" ry="8" fill="#F0CFD4" stroke="#C28D98" strokeWidth="0.6" transform="rotate(15 -8 9)" />
        <ellipse cx="9" cy="8" rx="10" ry="7.5" fill="#F7E2E5" stroke="#C28D98" strokeWidth="0.6" transform="rotate(-18 9 8)" />
        <circle cx="0" cy="0" r="10.5" fill="#E8BDC4" opacity="0.88" />
        <path
          d="M-6 0 C -6 -5, 5 -6, 6 -1 C 6 4, -2 6, -4 2 C -5 -1, 1 -3, 2 0"
          stroke="#A56E7B"
          strokeWidth="0.95"
          strokeLinecap="round"
          fill="none"
          opacity="0.78"
        />
      </g>

      {/* Small dusty-rose bud */}
      <g transform="translate(116 62) rotate(32)">
        <ellipse cx="0" cy="0" rx="9" ry="12" fill="#F5DDE0" stroke="#C28D98" strokeWidth="0.65" />
        <path d="M-5 5 C -2 -1, 2 -1, 5 5" stroke="#C28D98" strokeWidth="0.7" fill="none" />
        <path d="M-7 10 C -3 6, 3 6, 7 10" stroke="#8FA389" strokeWidth="1" fill="#DCE5D8" />
      </g>

      {/* Tiny ivory baby's breath dots */}
      <g fill="#FFFAF5" stroke="#C28D98" strokeWidth="0.6" opacity="0.95">
        <circle cx="136" cy="112" r="3.4" />
        <circle cx="146" cy="104" r="2.6" />
        <circle cx="128" cy="100" r="2.4" />
        <circle cx="164" cy="24" r="2.8" />
        <circle cx="176" cy="16" r="2.2" />
        <circle cx="30" cy="96" r="2.5" />
        <circle cx="22" cy="84" r="2" />
        <circle cx="96" cy="148" r="2.4" />
      </g>
    </svg>
  );
}

/** Delicate symmetrical hairline botanical divider */
export function BotanicalDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 280 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`h-7 w-full max-w-[260px] ${className}`}
    >
      <path d="M8 14 H104" stroke="#C28D98" strokeWidth="0.75" opacity="0.65" />
      <path d="M176 14 H272" stroke="#C28D98" strokeWidth="0.75" opacity="0.65" />
      {/* Left leaf pair */}
      <path d="M124 14 C 116 7, 108 8, 106 14 C 108 20, 116 21, 124 14 Z" fill="#DCE5D8" stroke="#8FA389" strokeWidth="0.7" />
      {/* Right leaf pair */}
      <path d="M156 14 C 164 7, 172 8, 174 14 C 172 20, 164 21, 156 14 Z" fill="#DCE5D8" stroke="#8FA389" strokeWidth="0.7" />
      {/* Center blush blossom */}
      <circle cx="140" cy="14" r="5" fill="#F5DDE0" stroke="#C28D98" strokeWidth="0.8" />
      <circle cx="140" cy="14" r="2" fill="#C28D98" opacity="0.75" />
      <circle cx="129" cy="9" r="1.4" fill="#E9E2F0" stroke="#B6A8C9" strokeWidth="0.5" />
      <circle cx="151" cy="19" r="1.4" fill="#E9E2F0" stroke="#B6A8C9" strokeWidth="0.5" />
    </svg>
  );
}

/** Floating single pastel floral sprig / petal for atmospheric depth */
export function FloatingPetal({
  className = "",
  variant = "blush",
}: {
  className?: string;
  variant?: "blush" | "sage" | "lavender";
}) {
  if (variant === "sage") {
    return (
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M18 32 C 8 24, 6 12, 18 4 C 30 12, 28 24, 18 32 Z"
          fill="#DCE5D8"
          fillOpacity="0.78"
          stroke="#8FA389"
          strokeWidth="0.75"
        />
        <path d="M18 30 V8" stroke="#8FA389" strokeWidth="0.6" opacity="0.6" />
      </svg>
    );
  }

  const fill = variant === "lavender" ? "#E9E2F0" : "#F5DDE0";
  const stroke = variant === "lavender" ? "#B6A8C9" : "#C28D98";

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 30 C 8 26, 4 15, 11 8 C 15 4, 21 5, 25 10 C 31 17, 27 27, 18 30 Z"
        fill={fill}
        fillOpacity="0.82"
        stroke={stroke}
        strokeWidth="0.6"
      />
      <path
        d="M18 28 C 16 20, 17 14, 19 10"
        stroke={stroke}
        strokeWidth="0.5"
        opacity="0.45"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Realistic layered dusty-rose wax seal with embossed heart motif */
export function WaxSealHeart({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 112 112"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="waxOuter" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#DCAAB3" />
          <stop offset="48%" stopColor="#C28D98" />
          <stop offset="85%" stopColor="#9C6572" />
          <stop offset="100%" stopColor="#7C4E59" />
        </radialGradient>
        <radialGradient id="waxInner" cx="62%" cy="68%" r="65%">
          <stop offset="0%" stopColor="#D7A1AC" />
          <stop offset="65%" stopColor="#B47C88" />
          <stop offset="100%" stopColor="#8B5662" />
        </radialGradient>
        <linearGradient id="heartHighlight" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFF5F3" stopOpacity="0.92" />
          <stop offset="50%" stopColor="#F5DDE0" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#8E5865" stopOpacity="0.85" />
        </linearGradient>
      </defs>

      {/* Organic melted wax silhouette */}
      <path
        d="M56 5 C 70 4, 83 8, 92 17 C 101 25, 107 37, 106 50 C 107 63, 102 76, 94 87 C 86 98, 73 105, 60 107 C 46 108, 32 104, 21 95 C 11 86, 6 73, 5 59 C 4 45, 9 31, 18 20 C 28 10, 42 5, 56 5 Z"
        fill="url(#waxOuter)"
      />
      {/* Subtle rim highlight */}
      <path
        d="M56 8 C 69 7, 81 11, 89 19 C 98 27, 103 38, 102 50"
        stroke="#F5DDE0"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeLinecap="round"
        fill="none"
      />
      {/* Inner pressed ridge */}
      <circle
        cx="56"
        cy="56"
        r="37"
        fill="url(#waxInner)"
        stroke="#8B5662"
        strokeWidth="1.5"
        opacity="0.95"
      />
      <circle
        cx="56"
        cy="56"
        r="33.5"
        fill="none"
        stroke="#F5DDE0"
        strokeOpacity="0.35"
        strokeWidth="0.9"
        strokeDasharray="2.5 2.5"
      />

      {/* Embossed delicate botanical heart motif */}
      <path
        d="M56 75 C 56 75, 36 62.5, 36 48.2 C 36 41.2, 41.4 36.2, 47.8 36.2 C 51.8 36.2, 54.6 38.4, 56 41.3 C 57.4 38.4, 60.2 36.2, 64.2 36.2 C 70.6 36.2, 76 41.2, 76 48.2 C 76 62.5, 56 75, 56 75 Z"
        fill="url(#heartHighlight)"
        stroke="#834D59"
        strokeWidth="0.9"
      />
      {/* Inner heart delicate shimmer */}
      <path
        d="M56 69.5 C 56 69.5, 41.5 59.5, 41.5 48.8 C 41.5 44.3, 44.8 41.3, 48.5 41.3 C 51.2 41.3, 53.7 43, 55.2 45.6"
        stroke="#FFFAF5"
        strokeOpacity="0.55"
        strokeWidth="1.1"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
