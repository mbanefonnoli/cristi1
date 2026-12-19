import type { ComponentProps } from 'react';
import NextImage from 'next/image';

/**
 * Styling for MDX blog content. Headings start at <h2> because the post
 * title is the page's <h1>.
 *
 * Typed against React's intrinsic element props rather than `mdx/types`, so
 * no extra types package is needed.
 */
export const mdxComponents = {
  h1: (props: ComponentProps<'h2'>) => (
    <h2 {...props} className="mt-10 font-heading text-2xl font-semibold" />
  ),
  h2: (props: ComponentProps<'h2'>) => (
    <h2 {...props} className="mt-10 font-heading text-2xl font-semibold" />
  ),
  h3: (props: ComponentProps<'h3'>) => (
    <h3 {...props} className="mt-8 font-heading text-xl font-semibold" />
  ),
  p: (props: ComponentProps<'p'>) => <p {...props} className="prose-body" />,
  ul: (props: ComponentProps<'ul'>) => (
    <ul {...props} className="list-disc space-y-2 pl-6 text-muted" />
  ),
  ol: (props: ComponentProps<'ol'>) => (
    <ol {...props} className="list-decimal space-y-2 pl-6 text-muted" />
  ),
  li: (props: ComponentProps<'li'>) => (
    <li {...props} className="leading-relaxed" />
  ),
  a: (props: ComponentProps<'a'>) => (
    <a {...props} className="text-primary underline" />
  ),
  blockquote: (props: ComponentProps<'blockquote'>) => (
    <blockquote
      {...props}
      /* A quote is a panel with a cobalt edge, not italic grey text. */
      className="border-l-[6px] border-primary bg-sand py-3 pl-5 pr-4 text-ink"
    />
  ),
  code: (props: ComponentProps<'code'>) => (
    <code {...props} className="rounded-control border-2 border-line bg-sand px-1.5 py-0.5 text-sm" />
  ),
  hr: () => <hr className="my-8 border-t-2 border-line" />,
  img: ({ src, alt, width, height }: ComponentProps<'img'>) => {
    if (typeof src !== 'string') return null;
    return (
      <NextImage
        src={src}
        // Every image needs real alt text; an empty string means decorative.
        alt={alt ?? ''}
        width={typeof width === 'number' ? width : 1200}
        height={typeof height === 'number' ? height : 800}
        sizes="(min-width: 768px) 768px, 100vw"
        className="h-auto w-full rounded-card border-2 border-line"
      />
    );
  },
};
