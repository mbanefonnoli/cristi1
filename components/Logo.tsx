/**
 * PureWaveLiving logo mark.
 *
 * A droplet whose inner negative space reads as a house. Drawn as inline SVG
 * rather than an image file so it stays crisp at any size, costs no network
 * request, and recolours itself from the brand token (`currentColor`).
 *
 * ⚠️ THE MARK PREDATES THE NAME. It was drawn for "Harmonized Home", where
 * droplet + house was the name in one shape. Under PureWaveLiving the house
 * half no longer refers to anything — "wave" is the obvious idea and it is
 * not in here. Redraw it before this name ships; do not rationalise the
 * existing shape into a story it was not designed to tell.
 *
 * A working mark either way, not a finished identity. Replace this component
 * and nothing else changes.
 */
export function LogoMark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      aria-hidden
      focusable="false"
      className={className}
      fill="none"
    >
      {/* Droplet outline */}
      <path
        d="M20 3.5c0 0 11.5 11.2 11.5 19.1C31.5 29.4 26.3 34.5 20 34.5S8.5 29.4 8.5 22.6C8.5 14.7 20 3.5 20 3.5Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* House inside: roof + body, left open at the base so it reads as negative space */}
      <path
        d="M14.2 22.8 20 17.6l5.8 5.2"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.1 23.4v6.1h7.8v-6.1"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Logo mark plus wordmark, as used in the header and footer. */
export function Logo({
  className = '',
  markClassName = 'h-9 w-9',
}: {
  className?: string;
  markClassName?: string;
}) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <LogoMark className={`${markClassName} shrink-0 text-primary`} />
      <span className="font-heading text-lg font-semibold leading-tight text-ink">
        PureWaveLiving
      </span>
    </span>
  );
}
