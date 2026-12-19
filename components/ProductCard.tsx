import Image from 'next/image';
import { useTranslations } from 'next-intl';

import { Link } from '@/i18n/navigation';
import type { Locale } from '@/i18n/routing';
import type { Product, ProductKind } from '@/content/products';
import { PhotoPlaceholder } from './PhotoPlaceholder';

const KIND_LABEL: Record<ProductKind, 'kindIonizer' | 'kindBathing' | 'kindAir'> = {
  ionizer: 'kindIonizer',
  bathing: 'kindBathing',
  air: 'kindAir',
};

/**
 * Two ranks, and only two signals carry the difference: panel size and field
 * colour. Not also weight, not also a rule, not also a shadow.
 *
 *   `lead`  — a drinking-water ionizer. Milk-glaze panel, photograph, large.
 *   `aside` — Anespa and emGuarde, which are NOT drinking-water machines.
 *             Cobalt enamel field, compact, no photograph.
 *
 * The rank is therefore not a marketing judgement about which product matters
 * more. It is the product-kind distinction from PRODUCT.md, drawn in the only
 * two variables this world ranks with.
 *
 * `kindLabel` carries that same distinction in words, because PRODUCT.md
 * requires it to be visible on every card regardless of rank, not just
 * implied by colour. It is set as a plain caption line, not an uppercase
 * tracked kicker — the craft floor refuses eyebrows, and a finish review
 * caught this one doing double duty as an uninvited third rank signal. Its
 * ink inverts with the ground exactly like every rim on the page; nothing
 * else about it differs between ranks.
 */
export function ProductCard({
  product,
  locale,
  rank = 'lead',
}: {
  product: Product;
  locale: Locale;
  rank?: 'lead' | 'aside';
}) {
  const t = useTranslations('common');
  const kindLabel = t(KIND_LABEL[product.kind]);

  if (rank === 'aside') {
    return (
      <article className="on-enamel rim-glaze flex h-full flex-col rounded-card bg-primary p-5 text-primary-contrast">
        <p className="text-sm text-primary-contrast/75">{kindLabel}</p>
        <h3 className="mt-2 font-heading text-xl">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-primary-contrast/85">
          {product.tagline[locale]}
        </p>
        <Link
          href={`/products/${product.slug}`}
          className="btn-on-enamel mt-5 w-full"
        >
          {t('learnMore')}
          <span className="sr-only"> — {product.name}</span>
        </Link>
      </article>
    );
  }

  return (
    <article className="card-interactive flex h-full flex-col overflow-hidden">
      {product.photosAvailable && product.images[0] ? (
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b-2 border-line bg-sand">
          <Image
            src={product.images[0].src}
            alt={product.images[0].alt[locale]}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        <PhotoPlaceholder
          label={`${product.name} — ${t('photoPlaceholder')}`}
          ratio="aspect-[4/3]"
          className="rounded-b-none border-0 border-b-2 border-dashed"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-muted">{kindLabel}</p>
        <h3 className="mt-2 font-heading text-2xl text-ink">{product.name}</h3>
        <p className="prose-body mt-2 flex-1 text-base">
          {product.tagline[locale]}
        </p>

        {/* Shown on every card, as agreed in the wireframe. */}
        <p className="mt-5 text-sm font-semibold text-primary">
          {t('monthlyAvailable')}
        </p>

        <Link
          href={`/products/${product.slug}`}
          className="btn-secondary mt-4 w-full"
        >
          {t('learnMore')}
          <span className="sr-only"> — {product.name}</span>
        </Link>
      </div>
    </article>
  );
}
