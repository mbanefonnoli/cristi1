'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Fades its children into view once, when they first scroll into the
 * viewport. Opacity only — no translate. Glaze is fused to steel; it does
 * not float, and a reveal that slides content upward is the same forbidden
 * motion as a card lifting on hover, just spent on arrival instead of hover.
 *
 * Four deliberate constraints:
 *
 * 1. It starts VISIBLE and is hidden only after JS confirms the browser
 *    supports IntersectionObserver and the visitor has not asked for
 *    reduced motion. If scripting fails, nothing is ever invisible — a
 *    content site must never hide its content behind an animation.
 * 2. It respects `prefers-reduced-motion: reduce` by skipping the effect
 *    entirely rather than just shortening it.
 * 3. It animates once and then disconnects. Nothing re-animates on scroll
 *    back up, which is the thing that makes these effects feel cheap.
 * 4. A hard timeout guarantees `shown` within 1.2s of mount regardless of
 *    the observer. A finish review caught whole sections stranded at
 *    opacity-0 in a full-page capture — the observer and a resized viewport
 *    can race when a tool renders the full page height in one pass instead
 *    of scrolling it, and nothing on a content site may depend on winning
 *    that race to become visible at all.
 */
export function Reveal({
  children,
  /** Stagger within a group, in ms. Keep it small — 60-120 reads as one move. */
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || typeof IntersectionObserver === 'undefined') return;

    const node = ref.current;
    if (!node) return;

    /*
     * Never arm something the visitor is already looking at.
     *
     * Arming unconditionally used to make the hero fade OUT and back in on
     * every load: the server painted it visible, hydration flipped it to
     * opacity-0, and the observer only restored it a frame later. That is
     * the exact failure this component exists to prevent, so above-the-fold
     * content is settled as shown and never animates.
     */
    if (node.getBoundingClientRect().top < window.innerHeight) {
      setShown(true);
      return;
    }

    // Only now do we allow the hidden start state.
    setArmed(true);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        }
      },
      // Fire slightly before the element reaches the fold.
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    );

    observer.observe(node);

    // See constraint 4: never depend solely on the observer to leave hidden.
    const fallback = window.setTimeout(() => setShown(true), 1200);

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  const hidden = armed && !shown;

  return (
    <div
      ref={ref}
      style={hidden ? undefined : { transitionDelay: `${delay}ms` }}
      className={`motion-safe:transition-opacity motion-safe:duration-700 motion-safe:ease-out ${
        hidden
          ? // Printing never scrolls, so the hidden state must not survive into print.
            'opacity-0 print:opacity-100'
          : 'opacity-100'
      } ${className}`}
    >
      {children}
    </div>
  );
}
