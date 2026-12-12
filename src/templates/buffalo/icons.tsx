import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };
const s = (size: number, p: P, sw = 1.6) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: sw,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...p,
});

export const Basket = ({ size = 22, ...p }: P) => (
  <svg {...s(size, p, 1.5)}>
    <path d="M3 10h18l-1.6 8.4A2 2 0 0 1 17.4 20H6.6a2 2 0 0 1-2-1.6L3 10Z" />
    <path d="M7 10 10 4M17 10l-3-6M9 14v2M12 14v2M15 14v2" />
  </svg>
);
export const Scooter = ({ size = 18, ...p }: P) => (
  <svg {...s(size, p, 1.4)}>
    <circle cx="6" cy="16" r="2.6" />
    <circle cx="18" cy="16" r="2.6" />
    <path d="M8.6 16h6.8M15 16l-2-7h-2.5M13 9h2.5l2.5 7M4 12.5h4" />
  </svg>
);
export const Bag = ({ size = 22, ...p }: P) => (
  <svg {...s(size, p, 1.4)}>
    <path d="M5 8h14l-1 11.2a1 1 0 0 1-1 .8H7a1 1 0 0 1-1-.8L5 8Z" />
    <path d="M9 10V7a3 3 0 0 1 6 0v3" />
  </svg>
);
export const Store = ({ size = 22, ...p }: P) => (
  <svg {...s(size, p, 1.4)}>
    <path d="M4 9.5V19a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9.5" />
    <path d="M3.5 9.5 5 4h14l1.5 5.5a2.5 2.5 0 0 1-4.25 1.8 2.5 2.5 0 0 1-4.25 0 2.5 2.5 0 0 1-4.25 0A2.5 2.5 0 0 1 3.5 9.5Z" />
    <path d="M10 20v-4h4v4" />
  </svg>
);
export const Chevron = ({ size = 14, ...p }: P) => (
  <svg {...s(size, p, 1.4)}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);
export const Close = ({ size = 18, ...p }: P) => (
  <svg {...s(size, p, 1.6)}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const Plus = ({ size = 18, ...p }: P) => (
  <svg {...s(size, p, 2.4)}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const Minus = ({ size = 18, ...p }: P) => (
  <svg {...s(size, p, 2.4)}>
    <path d="M5 12h14" />
  </svg>
);
export const CheckCircle = ({ size = 14, ...p }: P) => (
  <svg {...s(size, p, 1.6)}>
    <circle cx="12" cy="12" r="9" />
    <path d="m8.5 12 2.5 2.5 4.5-5" />
  </svg>
);
export const Search = ({ size = 20, ...p }: P) => (
  <svg {...s(size, p, 2)}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-4.2-4.2" />
  </svg>
);
export const Burger = ({ size = 24, ...p }: P) => (
  <svg {...s(size, p, 1.8)}>
    <path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17" />
  </svg>
);
export const ArrowUp = ({ size = 18, ...p }: P) => (
  <svg {...s(size, p, 2)}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </svg>
);
export const Globe = ({ size = 18, ...p }: P) => (
  <svg {...s(size, p, 1.5)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.8 3.5 5.8 3.5 9s-1 6.2-3.5 9c-2.5-2.8-3.5-5.8-3.5-9s1-6.2 3.5-9Z" />
  </svg>
);
export const Trash = ({ size = 18, ...p }: P) => (
  <svg {...s(size, p, 1.6)}>
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
  </svg>
);
export const Instagram = ({ size = 20, ...p }: P) => (
  <svg {...s(size, p, 1.7)}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
  </svg>
);
export const Facebook = ({ size = 20, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.5V21h3Z" />
  </svg>
);
export const EgyptFlag = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={(size * 2) / 3} viewBox="0 0 9 6">
    <rect width="9" height="2" fill="#ce1126" />
    <rect y="2" width="9" height="2" fill="#fff" />
    <rect y="4" width="9" height="2" fill="#000" />
    <circle cx="4.5" cy="3" r="0.45" fill="#c09300" />
  </svg>
);
export const GooglePlayBadge = () => (
  <svg width="22" height="24" viewBox="0 0 24 26">
    <path d="M1 1.2 13.6 13 1 24.8a1.6 1.6 0 0 1-.6-1.3V2.5c0-.5.2-1 .6-1.3Z" fill="#00d7fe" />
    <path d="M17.8 8.9 13.6 13 1 1.2c.4-.3 1-.4 1.6 0l15.2 7.7Z" fill="#00f076" />
    <path d="M17.8 17.1 2.6 24.8c-.6.4-1.2.3-1.6 0L13.6 13l4.2 4.1Z" fill="#ff3a44" />
    <path d="m17.8 8.9 4.3 2.2c1.3.7 1.3 2.1 0 2.8l-4.3 2.2-4.2-4.1 4.2-3.1Z" fill="#ffd500" />
  </svg>
);
export const AppleLogo = () => (
  <svg width="22" height="24" viewBox="0 0 24 24" fill="#fff">
    <path d="M16.4 12.6c0-2.4 2-3.6 2.1-3.7-1.2-1.7-3-1.9-3.6-1.9-1.5-.2-3 .9-3.8.9-.8 0-2-.9-3.3-.8-1.7 0-3.2 1-4.1 2.5-1.8 3-.5 7.5 1.2 10 .9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.3-.8 1.5 0 2 .8 3.3.8 1.4 0 2.3-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1-2.8-4.1ZM14 5.4c.7-.8 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4Z" />
  </svg>
);
