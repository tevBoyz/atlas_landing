// Shared icons. The shield and "A" match the app's logo
// (mobile/assets/branding): the "A" is measured from app_icon_foreground.png,
// centred on the shield at x = 50, y = 50.5.

export const SHIELD_PATH =
  "M50 4C28 4 10 9 8 20V54C8 81 30 98 50 106C70 98 92 81 92 54V20C90 9 72 4 50 4Z";
export const A_PATH = "M45.8 35H54.2L64.8 66H57.6L55.5 59H44.5L42.4 66H35.2ZM45.7 53.5H54.3L50 40.9Z";

export function Shield({ size = 30, inverse = false }: { size?: number; inverse?: boolean }) {
  return (
    <svg width={size} height={Math.round(size * 1.1)} viewBox="0 0 100 110" aria-hidden="true">
      <path d={SHIELD_PATH} fill={inverse ? "#FFFFFF" : "#E00020"} />
      <path d={A_PATH} fill={inverse ? "#E00020" : "#FFFFFF"} fillRule="evenodd" />
    </svg>
  );
}

export function Person({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="4" fill="#667085" />
      <path d="M4 20c0-4 3.6-6 8-6s8 2 8 6z" fill="#667085" />
    </svg>
  );
}

export function Check({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12l4.5 4.5L19 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Menu({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function Bell({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <g fill="none" stroke="#171717" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8" />
        <path d="M10 20a2 2 0 0 0 4 0" />
      </g>
    </svg>
  );
}

export function Apple({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.6 1.3-.1 1.7-.8 3.3-.8 1.5 0 1.9.8 3.3.8 1.4 0 2.2-1.2 3-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.4-.9-2.4-4.1zM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.2.7-3 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.3-.6 3-1.4z"
      />
    </svg>
  );
}

export function Play({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M3.6 2.2c-.3.3-.4.7-.4 1.2v17.2c0 .5.1.9.4 1.2l.1.1 9.6-9.6v-.2L3.7 2.1zM16.5 15.5l-3.2-3.2v-.2l3.2-3.2.1.1 3.8 2.2c1.1.6 1.1 1.6 0 2.2l-3.8 2.2zM16.6 15.4 13.3 12.2 3.6 21.8c.4.4 1 .4 1.6.1l11.4-6.5M16.6 8.6 5.2 2.1c-.6-.4-1.2-.3-1.6.1l9.7 9.7z"
      />
    </svg>
  );
}
