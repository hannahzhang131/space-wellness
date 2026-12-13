export function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#2f7d5a" />
      <rect x="21" y="12" width="22" height="7" rx="2.5" fill="#cfe8d9" />
      <rect x="17" y="20" width="30" height="33" rx="9" fill="#ffffff" />
      <path d="M32 47c-8.5-3.2-9.5-13.5-1-18.5 8.5 3.5 9.6 14.6 1 18.5z" fill="#6ecf9c" />
      <path d="M32 46.5c-.6-5.2.2-10.6 2.4-15.4" stroke="#2f7d5a" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}
