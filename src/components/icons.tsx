import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { size?: number };
const base = (size = 24, props: P) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...props,
});

export const IconMenu = ({ size, ...p }: P) => (
  <svg {...base(size, p)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const IconSearch = ({ size, ...p }: P) => (
  <svg {...base(size, p)} fill="currentColor" stroke="none" viewBox="0 0 24 24">
    <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5Zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14Z" />
  </svg>
);
export const IconBag = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}>
    <path d="M6 7.5h12l1.2 12.2a1.5 1.5 0 0 1-1.5 1.6H6.3a1.5 1.5 0 0 1-1.5-1.6L6 7.5Z" />
    <path d="M9 10V6a3 3 0 0 1 6 0v4" />
    <rect x="9.5" y="12.5" width="5" height="4" rx="0.6" />
  </svg>
);
export const IconArrowRight = ({ size, ...p }: P) => (
  <svg {...base(size, p)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const IconArrowLeft = ({ size, ...p }: P) => (
  <svg {...base(size, p)}><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
);
export const IconChevronLeft = ({ size, ...p }: P) => (
  <svg {...base(size, p)}><path d="m15 6-6 6 6 6" /></svg>
);
export const IconChevronRight = ({ size, ...p }: P) => (
  <svg {...base(size, p)}><path d="m9 6 6 6-6 6" /></svg>
);
export const IconChevronDown = ({ size, ...p }: P) => (
  <svg {...base(size, p)}><path d="m6 9 6 6 6-6" /></svg>
);
export const IconChevronUp = ({ size, ...p }: P) => (
  <svg {...base(size, p)}><path d="m6 15 6-6 6 6" /></svg>
);
export const IconHome = ({ size, ...p }: P) => (
  <svg {...base(size, p)}><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1v-9.5Z" /></svg>
);
export const IconPlus = ({ size, ...p }: P) => (
  <svg {...base(size, p)}><path d="M12 5v14M5 12h14" /></svg>
);
export const IconMinus = ({ size, ...p }: P) => (
  <svg {...base(size, p)}><path d="M5 12h14" /></svg>
);
export const IconClose = ({ size, ...p }: P) => (
  <svg {...base(size, p)}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const IconTag = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.7}>
    <path d="M3 12.2V4.8A1.8 1.8 0 0 1 4.8 3h7.4l8.3 8.3a1.8 1.8 0 0 1 0 2.5l-6.7 6.7a1.8 1.8 0 0 1-2.5 0L3 12.2Z" />
    <circle cx="7.8" cy="7.8" r="1.3" />
  </svg>
);
export const IconStore = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}>
    <path d="M4 9.5V19a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9.5" />
    <path d="M3 9.5 4.5 4h15L21 9.5c0 1.4-1.1 2.5-2.5 2.5S16 10.9 16 9.5c0 1.4-1.1 2.5-2.5 2.5S11 10.9 11 9.5c0 1.4-1.1 2.5-2.5 2.5S6 10.9 6 9.5c0 1.4-1.1 2.5-2.5 2.5" />
    <path d="M3 9.5h18" />
  </svg>
);
export const IconChat = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}>
    <path d="M4 5h16v11H8l-4 4V5Z" />
  </svg>
);
export const IconPencil = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}><path d="M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4" /></svg>
);
export const IconTrash = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}><path d="M5 7h14M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" /></svg>
);
export const IconPin = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}>
    <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const IconCheck = ({ size, ...p }: P) => (
  <svg {...base(size, p)}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const IconClock = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const IconPhone = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </svg>
);
export const IconDirections = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}><path d="M12 2 2 12l10 10 10-10L12 2Z" /><path d="M9 13v-2h5V9l3 3-3 3v-2" /></svg>
);
export const IconUser = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" /></svg>
);
export const IconMail = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);
export const IconGift = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}>
    <rect x="3" y="8" width="18" height="5" rx="1" />
    <path d="M5 13v7h14v-7M12 8v12M12 8S10.5 3.5 8 4.5 9 8 12 8Zm0 0s1.5-4.5 4-3.5S15 8 12 8Z" />
  </svg>
);
export const IconTruck = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}>
    <path d="M3 6h11v10H3zM14 9h4l3 3v4h-7" />
    <circle cx="7" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </svg>
);
export const IconCart = ({ size, ...p }: P) => (
  <svg {...base(size, p)} fill="currentColor" stroke="none">
    <path d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM1 2v2h2l3.6 7.6-1.4 2.4A2 2 0 0 0 7 17h12v-2H7.4l1.1-2h7.5a2 2 0 0 0 1.7-1l3.6-6.5A1 1 0 0 0 20.4 4H5.2l-.9-2H1Zm16 16a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
  </svg>
);
export const IconBook = ({ size, ...p }: P) => (
  <svg {...base(size, p)} fill="currentColor" stroke="none">
    <path d="M21 5c-1.1-.4-2.3-.5-3.5-.5-1.9 0-4 .4-5.5 1.5-1.5-1.1-3.6-1.5-5.5-1.5S2.5 4.9 1 6v14.7c0 .3.3.5.5.5h.3c1.4-.7 3.3-1.2 4.7-1.2 1.9 0 4 .4 5.5 1.5 1.4-.9 3.9-1.5 5.5-1.5s3.2.3 4.7 1.1h.3c.3 0 .5-.3.5-.5V6c-.6-.4-1.2-.7-2-1Zm0 13.5c-1.1-.3-2.3-.5-3.5-.5-1.7 0-4.1.7-5.5 1.5V8c1.4-.9 3.8-1.5 5.5-1.5 1.2 0 2.4.2 3.5.5v11.5Z" />
  </svg>
);
export const IconHistory = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={2}>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5M12 7v5l3 2" />
  </svg>
);
export const IconDoc = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}><rect x="5" y="3" width="14" height="18" rx="1.5" /><path d="M8.5 8h7M8.5 12h7M8.5 16h4" /></svg>
);
export const IconStar = ({ size, ...p }: P) => (
  <svg {...base(size, p)} fill="currentColor" stroke="none">
    <path d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6-4.9-4.6 6.6-.8L12 2.5Z" />
  </svg>
);
export const IconLocate = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}>
    <circle cx="12" cy="12" r="7" /><circle cx="12" cy="12" r="2.5" fill="currentColor" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3" />
  </svg>
);
export const IconInfo = ({ size, ...p }: P) => (
  <svg {...base(size, p)} strokeWidth={1.8}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
);
export const IconWhatsApp = ({ size = 24, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.98L2 22l5.17-1.36A9.93 9.93 0 1 0 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.07.8.82-2.99-.2-.31a8.22 8.22 0 1 1 6.94 3.83Zm4.51-6.15c-.25-.12-1.47-.72-1.7-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.43.25-.4.72-1.33.08-.16.04-.31-.02-.43s-.56-1.35-.77-1.85c-.2-.48-.4-.41-.56-.42h-.48a.92.92 0 0 0-.66.31 2.78 2.78 0 0 0-.87 2.07 4.83 4.83 0 0 0 1.01 2.56 11.04 11.04 0 0 0 4.22 3.73c1.57.68 2.19.74 2.98.62.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
  </svg>
);
export const IconInstagram = ({ size = 24, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
export const IconApple = ({ size = 24, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M16.37 12.6c-.02-2.3 1.88-3.41 1.97-3.46a4.24 4.24 0 0 0-3.34-1.8c-1.42-.15-2.77.83-3.49.83-.72 0-1.83-.81-3.01-.79a4.46 4.46 0 0 0-3.77 2.29c-1.61 2.79-.41 6.92 1.16 9.18.77 1.11 1.68 2.35 2.88 2.31 1.16-.05 1.6-.75 3-.75s1.79.75 3.01.72c1.25-.02 2.03-1.13 2.79-2.24a9.82 9.82 0 0 0 1.27-2.6 4.02 4.02 0 0 1-2.47-3.69ZM14.07 5.85a4.02 4.02 0 0 0 .93-2.9 4.1 4.1 0 0 0-2.66 1.37 3.84 3.84 0 0 0-.95 2.79 3.39 3.39 0 0 0 2.68-1.26Z" />
  </svg>
);
export const IconGoogle = ({ size = 24, ...p }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...p}>
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1Z" />
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
    <path fill="#FBBC05" d="M5.84 14.09a6.6 6.6 0 0 1 0-4.18V7.07H2.18a11 11 0 0 0 0 9.86l3.66-2.84Z" />
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.96 10.96 0 0 0 12 1 11 11 0 0 0 2.18 7.07l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z" />
  </svg>
);
export const IconCardPay = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <rect x="2" y="5" width="20" height="14" rx="2.5" fill="#2f80ed" />
    <rect x="2" y="8" width="20" height="2.5" fill="#1b5fbf" />
    <rect x="4.5" y="13" width="6" height="2" rx="1" fill="#f2c94c" />
    <rect x="13" y="13" width="6" height="2" rx="1" fill="#9cc3f7" />
  </svg>
);
export const IconCashPay = ({ size = 24 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="10" rx="2" fill="#7cc576" />
    <circle cx="12" cy="9" r="2.6" fill="#4e9a48" />
    <path d="M8 13.5h8v3.5a4 4 0 0 1-8 0v-3.5Z" fill="#f2b8a2" />
    <path d="M9.5 15v2M12 15v2.5M14.5 15v2" stroke="#d9927a" strokeWidth="1" />
  </svg>
);
export const IconEgyptFlag = ({ size = 18 }: P) => (
  <svg width={size} height={(size * 2) / 3} viewBox="0 0 9 6">
    <rect width="9" height="2" fill="#ce1126" />
    <rect y="2" width="9" height="2" fill="#fff" />
    <rect y="4" width="9" height="2" fill="#000" />
    <circle cx="4.5" cy="3" r="0.5" fill="#c09300" />
  </svg>
);
