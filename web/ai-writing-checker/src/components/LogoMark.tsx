/** Same artwork as extensions/ai-text-hint/icons: lines of text, one highlighted. */
export function LogoMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#3346a8" />
      <rect x="12" y="17" width="40" height="6.4" rx="3.2" fill="#ffffff" />
      <rect x="9.8" y="26.6" width="36.4" height="10.9" rx="5.4" fill="#fde68a" />
      <rect x="12" y="40.6" width="25.6" height="6.4" rx="3.2" fill="#ffffff" />
    </svg>
  );
}
