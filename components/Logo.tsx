/**
 * PureWaveLiving logo mark.
 *
 * An enamel plate with two waves stamped on it. Both halves of the name are
 * in the shape: the wave is the water, and the plate is the material the
 * whole site is made of — hard-edged pressed steel with a 2px rim, the same
 * rim every panel on the page carries.
 *
 * Drawn entirely in `currentColor` and in strokes, never fills, so it
 * inverts with its surroundings: iron on a milk header, milk on a cobalt
 * footer. A filled mark would have gone invisible on the enamel fields.
 *
 * (This replaces a droplet-and-house mark drawn for a previous name, where
 * the house half no longer referred to anything.)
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
      {/* The plate. Hard corners, 2px rim — enamelware, not a rounded app icon. */}
      <rect
        x="4.2"
        y="4.2"
        width="31.6"
        height="31.6"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      {/* Two waves. The lower one is shorter, so the pair reads as water
          rather than as a pattern. */}
      <path
        d="M10.5 17.5q4.75-5 9.5 0t9.5 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M10.5 25.5q4.75-5 9.5 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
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
      <LogoMark className={`${markClassName} shrink-0`} />
      <span className="font-heading text-lg leading-tight tracking-[-0.01em]">
        PureWaveLiving
      </span>
    </span>
  );
}
