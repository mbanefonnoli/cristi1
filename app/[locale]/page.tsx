import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';

import { Link } from '@/i18n/navigation';
import { isLocale, type Locale } from '@/i18n/routing';
import {
  mailtoHref,
  secondaryTelHref,
  site,
  telHref,
  waHref,
} from '@/config/site';
import { flags } from '@/config/flags';
import { isPlaceholder, productCounts, products } from '@/content/products';
import { getLatestPosts, formatPostDate, postDate } from '@/lib/posts';
import { canonicalFor, ogImages, ogLocale } from '@/lib/seo';
import { Section } from '@/components/Section';
import { ProductCard } from '@/components/ProductCard';
import { SitePhoto } from '@/components/SitePhoto';
import { Reveal } from '@/components/Reveal';
import { PartnerBadge } from '@/components/PartnerBadge';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getTranslations({ locale, namespace: 'home' });

  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    alternates: canonicalFor(locale, '/'),
    openGraph: {
      ...ogLocale(locale as Locale),
      images: ogImages,
      title: t('metaTitle'),
      description: t('metaDescription'),
      url: `${site.url}/${locale}`,
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (!isLocale(rawLocale)) notFound();
  const locale = rawLocale as Locale;
  setRequestLocale(locale);

  const t = await getTranslations({ locale });
  const latestPosts = await getLatestPosts(locale, 3);

  /*
   * Counts are spelled out so the lead reads as a sentence rather than a
   * spec line. The numbers still come from the catalogue — that is the
   * point of F1 — only their surface form is localised here.
   */
  const numberWord: Record<Locale, string[]> = {
    en: ['no', 'One', 'Two', 'Three', 'Four', 'Five'],
    ro: ['niciun', 'Un', 'Două', 'Trei', 'Patru', 'Cinci'],
  };
  const waterWord =
    numberWord[locale][productCounts.ionizer] ?? String(productCounts.ionizer);

  /*
   * Rank is the product kind, nothing else. See ProductCard for why those are
   * the only two variables this world ranks with.
   */
  const leadProducts = products.filter((p) => p.kind === 'ionizer');
  const asideProducts = products.filter((p) => p.kind !== 'ionizer');

  const steps = [
    { title: t('home.howStep1Title'), body: t('home.howStep1Body') },
    { title: t('home.howStep2Title'), body: t('home.howStep2Body') },
    { title: t('home.howStep3Title'), body: t('home.howStep3Body') },
  ];

  return (
    <>
      {/* ---------------------------------------------------------------- Hero
        The enamel field IS the image. No photograph here: a stock kitchen
        would say less than the surface itself, and the one thing worth
        showing — Cristi — does not exist as a photograph yet.

        The phone number sits at display scale beside the headline because
        the proposition is literally "someone you can call". Burying it in a
        footer would contradict the sentence above it.
      */}
      <section className="on-enamel enamel-speckle text-primary-contrast">
        {/*
          Extra bottom clearance below `md`, where the fixed MobileActionBar
          covers roughly the last 90px of the viewport. A finish review
          caught it slicing through this hero's own action panel on first
          paint — the panel is the one earned object in the hero, and it
          was the one thing the sticky bar sat on top of.
        */}
        <div className="container-page pb-28 pt-16 sm:py-24 lg:py-32">
          <Reveal>
            <h1 className="max-w-[18ch] font-heading text-[clamp(2.25rem,7vw,5.25rem)] leading-[0.95]">
              {t('home.heroTitle')}
            </h1>

            {/* The number, as a plate. Same register as the headline. */}
            <a
              href={telHref}
              className="mt-8 inline-flex min-h-[44px] items-baseline gap-3 border-b-[3px] border-primary-contrast pb-1 font-heading text-[clamp(1.5rem,4.5vw,2.75rem)] leading-none text-primary-contrast"
            >
              {site.phoneDisplay}
            </a>

            <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-primary-contrast/85">
              {t('home.heroBody')}
            </p>
          </Reveal>

          {/* The milk-glaze panel carrying the actions, laid on the enamel. */}
          <Reveal delay={120}>
            <div className="panel mt-10 inline-flex max-w-full flex-col gap-3 p-5 sm:flex-row sm:items-center">
              <Link href="/demo" className="btn-primary">
                {t('common.bookDemo')}
              </Link>
              <a href={telHref} className="btn-secondary">
                {t('common.callCristi')}
              </a>
            </div>
          </Reveal>

          <Reveal delay={200}>
            <PartnerBadge on="enamel" className="mt-10" />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ Products */}
      <Section
        id="products"
        title={t('home.productsTitle')}
        lead={t('home.productsBody', {
          water: waterWord,
          bathing: productCounts.bathing,
        })}
      >
        {/*
          Two ranks, drawn with panel size and field colour only. The split is
          the product-kind distinction, not a sales ordering: the ionizers are
          the drinking-water machines, and the other two are emphatically not.
        */}
        <ul className="grid gap-6 lg:grid-cols-2">
          {leadProducts.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} locale={locale} />
            </li>
          ))}
        </ul>
        {asideProducts.length > 0 && (
          <ul className="mt-6 grid gap-6 sm:grid-cols-2">
            {asideProducts.map((product) => (
              <li key={product.slug}>
                <ProductCard product={product} locale={locale} rank="aside" />
              </li>
            ))}
          </ul>
        )}
      </Section>

      {/* ------------------------------------------------------ Monthly payments
        A cobalt band, not a card on sand. Rule 1: the enamel has to carry
        whole regions or it is only an accent — and "can I pay monthly?" is
        the question that decides this sale, so it gets a region.
      */}
      <section
        id="monthly"
        className="on-enamel scroll-mt-24 bg-primary py-14 text-primary-contrast sm:py-20"
      >
        <div className="container-page">
          <Reveal>
            <h2 className="max-w-[16ch] font-heading text-3xl sm:text-4xl">
              {t('home.monthlyTitle')}
            </h2>
            <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-primary-contrast/85">
              {t('home.monthlyBody')}
            </p>
            <Link href="/demo?monthly=1" className="btn-on-enamel mt-7">
              {t('home.monthlyCta')}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- How a demo works */}
      <Section id="how" title={t('home.howTitle')}>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="card-interactive p-6">
              {/* A stamped plate, not a pill. Enamelware has no round chips. */}
              <span
                aria-hidden
                className="flex h-11 w-11 items-center justify-center rounded-control bg-primary font-heading text-lg text-primary-contrast"
              >
                {index + 1}
              </span>
              <h3 className="mt-4 font-heading text-lg font-semibold">
                {step.title}
              </h3>
              <p className="prose-body mt-2 text-sm">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* --------------------------------------------------------- Online demo */}
      <Section id="online" tone="sand">
        <div className="panel max-w-3xl p-6 sm:p-10">
          <h2 className="font-heading text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.05]">
            {t('home.onlineTitle')}
          </h2>
          <p className="prose-body mt-4">{t('home.onlineBody')}</p>
          <Link href="/demo?demo_for=online" className="btn-primary mt-6">
            {t('demo.demoForOnline')}
          </Link>
        </div>
      </Section>

      {/* -------------------------------------------------------- Offices teaser */}
      <Section id="offices">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05]">
              {t('home.officesTitle')}
            </h2>
            <p className="prose-body mt-4">{t('home.officesBody')}</p>
            <Link href="/offices" className="btn-secondary mt-6">
              {t('home.officesCta')}
            </Link>
          </div>
          <SitePhoto
            src="/site/offices.webp"
            alt={t('common.officesPhotoAlt')}
            ratio="aspect-[16/10]"
          />
        </div>
      </Section>

      {/*
        Testimonials are gated behind a config flag and stay hidden until
        Cristi has real testimonials with written permission. See config/flags.ts.
      */}
      {flags.showTestimonials && (
        <Section id="testimonials" title={t('home.testimonialsTitle')}>
          <p className="prose-body">
            {/* Real, attributed testimonials go here — never invented ones. */}
          </p>
        </Section>
      )}

      {/* ---------------------------------------------------------------- Blog */}
      <Section id="blog" title={t('home.blogTitle')}>
        {latestPosts.length === 0 ? (
          /*
           * An absence gets drawn as deliberately as a presence: a blank
           * enamel cell with its rim intact, not a sentence floating where
           * three cards should be.
           */
          <p className="cell-empty block">{t('home.blogEmpty')}</p>
        ) : (
          <ul className="grid gap-6 md:grid-cols-3">
            {latestPosts.map((post) => (
              <li key={post.id} className="card-interactive p-6">
                <p className="text-sm text-muted">
                  {t(`blog.categories.${post.category}`)}
                </p>
                <h3 className="mt-2 font-heading text-lg font-semibold">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="link-underline"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="prose-body mt-2 text-sm">{post.excerpt}</p>
                <p className="mt-3 text-xs text-muted">
                  <time dateTime={postDate(post)}>
                    {formatPostDate(postDate(post), locale)}
                  </time>
                </p>
              </li>
            ))}
          </ul>
        )}
        <Link href="/blog" className="btn-quiet mt-8">
          {t('home.blogCta')}
        </Link>
      </Section>

      {/*
        About is hidden until Cristi writes his bio. Deferring the content is
        fine; publishing the placeholder is not, so the whole section drops
        out rather than printing scaffolding on the home page.
      */}
      {!isPlaceholder(t('home.aboutBody')) && (
      <Section id="about" tone="sand">
        <div className="grid gap-8 lg:grid-cols-[320px_1fr] lg:items-start">
          <SitePhoto
            src="/site/portrait.webp"
            alt={t('common.portraitPlaceholder')}
            ratio="aspect-[3/4]"
            sizes="(min-width: 1024px) 320px, 100vw"
          />
          <div>
            <h2 className="font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05]">
              {t('home.aboutTitle')}
            </h2>
            <p className="prose-body mt-4 max-w-2xl">{t('home.aboutBody')}</p>
          </div>
        </div>
      </Section>
      )}

      {/* ------------------------------------------------------------- Contact */}
      <Section id="contact" tone="sand">
        {/*
          The page opened on a phone number at display scale and it closes on
          one. Everything between is the argument; this is the act. Setting
          the number at the same size as the heading is the whole positioning
          in one typographic decision — it is a person, not a form.
        */}
        <h2 className="font-heading text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05]">
          {t('home.contactTitle')}
        </h2>
        <p className="prose-body mt-4 max-w-[58ch] text-lg">
          {t('home.contactBody')}
        </p>

        <a
          href={telHref}
          className="mt-7 inline-flex min-h-[44px] items-baseline border-b-[3px] border-line pb-1 font-heading text-[clamp(1.75rem,4.5vw,3rem)] leading-none text-ink"
        >
          {site.phoneDisplay}
        </a>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={waHref()} className="btn-primary">
            {t('common.whatsapp')}
          </a>
          <a href={mailtoHref} className="btn-secondary">
            {t('common.email')}
          </a>
        </div>

        {/*
          Alina's number is a fallback, not a second front door — hence the
          quieter treatment below the primary row rather than a fourth button.
        */}
        <div className="panel mt-8 max-w-2xl bg-sand p-5">
          <h3 className="font-heading text-base font-semibold text-ink">
            {t('home.secondaryContactTitle')}
          </h3>
          <p className="prose-body mt-2 text-sm">
            {t('home.secondaryContactBody')}
          </p>
          <a
            href={secondaryTelHref}
            className="mt-3 inline-flex min-h-[44px] items-center font-medium text-primary underline"
          >
            {t('common.callAlina')} — {site.secondary.phoneDisplay}
          </a>
        </div>
      </Section>
    </>
  );
}
