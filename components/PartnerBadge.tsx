import Image from 'next/image';
import { useTranslations } from 'next-intl';

/**
 * "In partnership with EmpowerLinked" badge.
 *
 * EmpowerLinked's wordmark is near-white and their mark is cyan — the logo
 * is drawn for dark grounds and disappears on milk and sand. Rather than
 * recolour someone else's logo, the badge brings its own ground.
 *
 * Two grounds, because this site has two. On milk and sand the badge is a
 * cobalt plate. On an enamel field a second cobalt plate would be invisible,
 * so there the plate is drawn in glaze instead — the same rim inversion
 * every other element on this site obeys.
 *
 * Measured on `--color-primary`: the white wordmark reads at 7.49:1 and the
 * cyan mark at 4.47:1, both clear of their thresholds. On `--color-deep`
 * both improve. The cyan is the one with less headroom; re-check it if the
 * cobalt ever changes.
 *
 * Hard corners, like everything else here. A pill would be the one round
 * object on a page made of pressed steel.
 *
 * The whole badge is one link to empowerlinked.com. It opens in a new tab
 * because it leaves the site, and carries `rel="noopener"` with it.
 */
export function PartnerBadge({
  className = '',
  size = 'default',
  on = 'surface',
}: {
  className?: string;
  /** `compact` is for the header, where vertical space is tight. */
  size?: 'default' | 'compact';
  /** Which ground the badge is being laid on. See the note above. */
  on?: 'surface' | 'enamel';
}) {
  const t = useTranslations('common');

  const compact = size === 'compact';
  const ground =
    on === 'enamel'
      ? 'border-2 border-primary-contrast text-primary-contrast'
      : 'bg-primary text-primary-contrast transition-colors hover:bg-primary-hover';

  return (
    <a
      href="https://www.empowerlinked.com/"
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-[44px] items-center gap-2.5 rounded-control px-4 ${ground} ${
        compact ? 'py-1.5' : 'py-2'
      } ${className}`}
    >
      <span className={compact ? 'text-xs' : 'text-sm'}>
        {t('inPartnershipWith')}
      </span>
      <Image
        src="/partners/empowerlinked.webp"
        alt="EmpowerLinked"
        width={560}
        height={50}
        className={compact ? 'h-[14px] w-auto' : 'h-[18px] w-auto'}
        /*
         * Explicitly lazy rather than `priority={false}`. The latter made
         * the server render `loading="eager"` and the client `loading="lazy"`,
         * which was the site's one hydration mismatch.
         */
        loading="lazy"
      />
    </a>
  );
}
