/**
 * Icon set. Lucide geometry at a 1.5px stroke, inlined rather than pulled from
 * the Lucide CDN because the design brief requires the build to stay
 * self-contained. Icons are functional only — never decorative.
 */
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };

const base = ({ size = 16, ...rest }: P) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none" as const,
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
  ...rest,
});

export const Search = (p: P) => (
  <svg {...base(p)}>
    <circle cx="11" cy="11" r="7" />
    <path d="M16.6 16.6L21 21" />
  </svg>
);

export const ArrowRight = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <path d="M5 12h13M13 6l6 6-6 6" />
  </svg>
);

export const ChevronLeft = (p: P) => (
  <svg {...base(p)}>
    <path d="M14 6l-6 6 6 6" />
  </svg>
);

export const ChevronRight = (p: P) => (
  <svg {...base(p)}>
    <path d="M10 6l6 6-6 6" />
  </svg>
);

export const ChevronDown = (p: P) => (
  <svg {...base(p)}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const Menu = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const Close = (p: P) => (
  <svg {...base(p)} strokeWidth={2}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const Heart = ({ filled, ...p }: P & { filled?: boolean }) => (
  <svg {...base(p)} fill={filled ? "currentColor" : "none"}>
    <path d="M20.8 5.6a5 5 0 0 0-7.1 0L12 7.3l-1.7-1.7a5 5 0 1 0-7.1 7.1l8.8 8.8 8.8-8.8a5 5 0 0 0 0-7.1z" />
  </svg>
);

export const Globe = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.4 2.5 3.6 5.5 3.6 9S14.4 18.5 12 21M12 3C9.6 5.5 8.4 8.5 8.4 12S9.6 18.5 12 21" />
  </svg>
);

export const Share = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7" />
    <path d="M12 15V3" />
    <path d="M8 7l4-4 4 4" />
  </svg>
);

export const Calendar = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M3 10h18M8 3v4M16 3v4" />
  </svg>
);

export const Pin = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const Lock = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="10" width="16" height="10" rx="2" />
    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
  </svg>
);

export const Check = (p: P) => (
  <svg {...base(p)}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export const Filter = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 6h16M7 12h10M10 18h4" />
  </svg>
);

export const MapIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2z" />
    <path d="M9 4v14M15 6v14" />
  </svg>
);

export const Sparkle = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3v4M12 17v4M5 12H1M23 12h-4" />
    <path d="M12 8.5 13.3 11 16 12l-2.7 1L12 15.5 10.7 13 8 12l2.7-1L12 8.5z" />
  </svg>
);

/* ---- Category glyphs (home category strip) ---- */

export const CatMusic = (p: P) => (
  <svg {...base(p)}>
    <path d="M9 18V6l10-2v12" />
    <circle cx="6.5" cy="18" r="2.5" />
    <circle cx="16.5" cy="16" r="2.5" />
  </svg>
);
export const CatTheatre = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 4h16v6a8 8 0 0 1-16 0z" />
    <path d="M9 20h6M12 18v2" />
  </svg>
);
export const CatImmersive = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="3" />
    <path d="M12 4v4M12 16v4" />
  </svg>
);
export const CatComedy = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="8" />
    <path d="M8 14c1.2 1.6 2.4 2.4 4 2.4S14.8 15.6 16 14" />
    <path d="M9 9.5h.01M15 9.5h.01" />
  </svg>
);
export const CatNightlife = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 4h14l-6 8v6l-2 2v-8z" />
  </svg>
);
export const CatFamily = (p: P) => (
  <svg {...base(p)}>
    <circle cx="9" cy="8" r="3" />
    <circle cx="16.5" cy="10" r="2.2" />
    <path d="M3.5 20c0-3 2.5-5.5 5.5-5.5S14.5 17 14.5 20" />
    <path d="M15 20c0-2 1-3.5 2.5-4" />
  </svg>
);
export const CatArts = (p: P) => (
  <svg {...base(p)}>
    <rect x="4" y="4" width="16" height="16" />
    <path d="M4 15l5-5 5 5 3-3 3 3" />
  </svg>
);
export const CatFestivals = (p: P) => (
  <svg {...base(p)}>
    <path d="M4 20l8-16 8 16z" />
    <path d="M8 20l4-8 4 8" />
  </svg>
);

export const CATEGORY_ICONS: Record<string, (p: P) => React.ReactElement> = {
  "Live Music": CatMusic,
  Theatre: CatTheatre,
  Immersive: CatImmersive,
  Comedy: CatComedy,
  Nightlife: CatNightlife,
  Family: CatFamily,
  Arts: CatArts,
  Festivals: CatFestivals,
};
