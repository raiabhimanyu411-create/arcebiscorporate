// One consistent line-icon set (24px grid, 1.6 stroke) used across the homepage.
const PATHS = {
  box: (
    <>
      <path d="M12 3 3.5 7.5v9L12 21l8.5-4.5v-9L12 3Z" />
      <path d="M3.5 7.5 12 12l8.5-4.5M12 12v9" />
    </>
  ),
  tag: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M2 20h20" />
      <path d="M10.5 8.5h3.2l1.8 1.8-3.2 3.2-1.8-1.8V8.5Z" />
    </>
  ),
  store: (
    <>
      <path d="M4 10v10h16V10" />
      <path d="M3 10 5 4h14l2 6" />
      <path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  chevron: <path d="m6 9 6 6 6-6" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  checkCircle: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m8 12.3 2.8 2.8L16.2 9.6" />
    </>
  ),
  camera: (
    <>
      <path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h2.8L9 4.5h6L16.7 7h2.8A1.5 1.5 0 0 1 21 8.5V18a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18V8.5Z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path d="m8.8 12 2.3 2.3 4.2-4.3" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
      <path d="m3 12 9 4.5 9-4.5M3 16.5 12 21l9-4.5" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v2.6m0 13.8v2.6M4.6 4.6l1.9 1.9m11 11 1.9 1.9M2.5 12h2.6m13.8 0h2.6M4.6 19.4l1.9-1.9m11-11 1.9-1.9" />
      <circle cx="12" cy="12" r="6.5" />
    </>
  ),
  bars: (
    <>
      <path d="M4 20V14m5.3 6V10m5.4 10V12M20 20V5" />
      <path d="M3 20.5h18" />
    </>
  ),
  devices: (
    <>
      <rect x="3" y="3" width="12" height="17" rx="2" />
      <rect x="12" y="8" width="9" height="13" rx="1.8" />
      <path d="M7 17h2m6.5 1h2" />
    </>
  ),
  barcode: (
    <>
      <path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3" />
      <path d="M7.5 7.5v9M10 7.5v9M12.5 7.5v9M15 7.5v9M16.8 7.5v9" />
    </>
  ),
  chip: (
    <>
      <rect x="5.5" y="5.5" width="13" height="13" rx="2" />
      <path d="M9 2.5v3m6-3v3M9 18.5v3m6-3v3M2.5 9h3m-3 6h3m13-6h3m-3 6h3" />
      <path d="M9.2 15 10.8 9h.6l1.6 6M9.7 13.2h2.8M15 9v6" />
    </>
  ),
  database: (
    <>
      <ellipse cx="9" cy="5.5" rx="6" ry="2.5" />
      <path d="M3 5.5v13c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-13" />
      <path d="M3 12c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5" />
      <path d="M15 8h3m-3 4h3m-3 4h3" />
      <circle cx="19.5" cy="8" r="1.5" />
      <circle cx="19.5" cy="12" r="1.5" />
      <circle cx="19.5" cy="16" r="1.5" />
    </>
  ),
  trend: (
    <>
      <path d="M4 20v-4m5 4v-7m5 7v-5m5 5V9" />
      <path d="m3.5 11.5 6-5 4 3 7-6M16 3.5h4.5V8" />
    </>
  ),
  lock: (
    <>
      <path d="M12 2.5 4.5 5.5v6c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5v-6L12 2.5Z" />
      <rect x="9" y="11" width="6" height="5" rx="1" />
      <path d="M10.2 11V9.6a1.8 1.8 0 0 1 3.6 0V11" />
    </>
  ),
  bag: (
    <>
      <path d="M5 8h14l-1 13H6L5 8Z" />
      <path d="M9 10V6.5a3 3 0 0 1 6 0V10" />
    </>
  ),
  cart: (
    <>
      <path d="M2.5 3.5h3l2.2 11h11l2-8H6.6" />
      <circle cx="9" cy="19" r="1.6" />
      <circle cx="17" cy="19" r="1.6" />
    </>
  ),
  pill: (
    <>
      <rect x="2.6" y="8.4" width="18.8" height="7.2" rx="3.6" transform="rotate(-45 12 12)" />
      <path d="m9.2 9.2 5.6 5.6" />
    </>
  ),
  heart: (
    <>
      <path d="M12 20s-8-4.6-8-10.4A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.6C20 15.4 12 20 12 20Z" />
      <path d="M6.5 12h3l1.3-2.5 2.4 5 1.3-2.5h3" />
    </>
  ),
  warehouse: (
    <>
      <path d="M3 21V9l9-5.5L21 9v12" />
      <path d="M7 21v-8h10v8M7 17h10" />
    </>
  ),
  factory: (
    <>
      <path d="M3 21V10l5 3V10l5 3V10l5 3V4h3v17H3Z" />
      <path d="M7 17h2m3 0h2m3 0h1" />
    </>
  ),
  bell: (
    <>
      <path d="M4 17a8 8 0 0 1 16 0" />
      <path d="M2.5 17h19M12 6.5V9M10.5 6.5h3" />
      <path d="M3.5 20h17" />
    </>
  ),
  cap: (
    <>
      <path d="m12 4 10 5-10 5L2 9l10-5Z" />
      <path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5M22 9v6" />
    </>
  ),
  building: (
    <>
      <path d="M4 21V4h10v17M14 9h6v12M2.5 21h19" />
      <path d="M7 7.5h1.5m2 0H12M7 11h1.5m2 0H12M7 14.5h1.5m2 0H12M17 12.5h.5m-.5 3.5h.5" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0 1 13 0" />
      <path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6" />
    </>
  ),
  clipboard: (
    <>
      <rect x="5" y="4" width="14" height="17" rx="2" />
      <path d="M9 4V3h6v1.5a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V4Z" />
      <path d="M8.5 11h7M8.5 14.5h7M8.5 18h4" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" />
      <path d="M4 3.5V8h4.5M4 13a8 8 0 0 0 14.3 4.9L20 16" />
      <path d="M20 20.5V16h-4.5" />
    </>
  ),
  truck: (
    <>
      <path d="M2.5 6h11v10h-11zM13.5 9.5h4l3 3.5v3h-7" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17" cy="17.5" r="1.8" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" />
    </>
  ),
  alert: (
    <>
      <path d="M12 3.5 2.5 20h19L12 3.5Z" />
      <path d="M12 10v4.5M12 17.2v.1" />
    </>
  ),
  tasks: (
    <>
      <path d="m3.5 6 1.8 1.8L8.5 4.5M3.5 12.5l1.8 1.8 3.2-3.3M3.5 19l1.8 1.8L8.5 17.5" />
      <path d="M11.5 6.5h9M11.5 13h9M11.5 19.5h9" />
    </>
  ),
  message: (
    <>
      <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
      <path d="M7.5 9.5h9M7.5 12.5h6" />
    </>
  ),
  book: (
    <>
      <path d="M12 6.5C10 5 7 4.5 3.5 5v14c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z" />
      <path d="M12 6.5v14" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
};

export default function Icon({ name, size = 24, className = '', strokeWidth = 1.6 }) {
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {PATHS[name]}
    </svg>
  );
}
