import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { isLocale, type Locale } from '@/i18n/routing';
import { site, telHref } from '@/config/site';
import { productSlugs } from '@/content/products';
import { DEMO_FOR, type DemoFor } from '@/lib/leadSchema';
import { canonicalFor, ogImages, ogLocale } from '@/lib/seo';
import { DemoForm, type DemoFormPreselection } from '@/components/DemoForm';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: 'demo' });

  return {
    title: t('title'),
    description: t('metaDescription'),
    alternates: canonicalFor(locale, '/demo'),
    openGraph: {
      ...ogLocale(locale as Locale),
      images: ogImages,
      title: t('metaTitle'),
      description: t('metaDescription'),
      url: `${site.url}/${locale}/demo`,
    },
  };
}

type SearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

/**
 * Reads and validates the preselection query parameters on the server.
 *
 * Doing it here rather than with `useSearchParams` in the form means the form
 * is in the server-rendered HTML, and an unrecognised `?product=` is dropped
 * instead of reaching the client.
 */
function readPreselection(searchParams: SearchParams): DemoFormPreselection {
  const product = firstValue(searchParams.product);
  const demoFor = firstValue(searchParams.demo_for);

  return {
    product:
      product && productSlugs.includes(product) ? product : null,
    demoFor:
      demoFor && (DEMO_FOR as readonly string[]).includes(demoFor)
        ? (demoFor as DemoFor)
        : null,
    monthly: firstValue(searchParams.monthly) === '1',
    utm: Object.fromEntries(
      Object.entries(searchParams)
        .filter(([key]) => key.startsWith('utm_'))
        .map(([key, value]) => [key, firstValue(value) ?? ''])
        .filter(([, value]) => value !== ''),
    ),
  };
}

export default async function DemoPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const preselection = readPreselection(await searchParams);
  const t = await getTranslations({ locale, namespace: 'demo' });

  // The Turnstile site key is public, but reading it on the server keeps the
  // env var name as specified rather than needing a NEXT_PUBLIC_ alias.
  const turnstileSiteKey = process.env.TURNSTILE_SITE_KEY ?? '';

  const tc = await getTranslations({ locale, namespace: 'common' });

  return (
    <>
      {/*
        The form is the site, so its page opens on the enamel field rather
        than on a plain heading. The phone number rides along in the band:
        a form is one way to reach a person, and this page should never
        imply it is the only one.
      */}
      <section className="on-enamel bg-primary text-primary-contrast">
        <div className="container-page max-w-3xl py-12 sm:py-16">
          <h1 className="font-heading text-[clamp(2rem,5vw,3.5rem)] leading-[1.02]">
            {t('title')}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-primary-contrast/85">
            {t('intro')}
          </p>
          <a
            href={telHref}
            className="mt-7 inline-flex min-h-[44px] items-baseline border-b-[3px] border-primary-contrast pb-1 font-heading text-2xl leading-none text-primary-contrast"
          >
            {tc('call')} {site.phoneDisplay}
          </a>
        </div>
      </section>

      <div className="container-page max-w-3xl py-10 sm:py-14">
        <DemoForm
          turnstileSiteKey={turnstileSiteKey}
          preselection={preselection}
        />
      </div>
    </>
  );
}
