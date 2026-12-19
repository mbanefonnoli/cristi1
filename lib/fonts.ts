import { Libre_Franklin, Source_Sans_3 } from 'next/font/google';

/**
 * Libre Franklin is a Franklin Gothic revival, and Franklin Gothic is the
 * lettering of painted enamel advertising plates — the voice this world
 * actually speaks. Loaded heavy, because the display register here is a
 * stamped plate, not a headline.
 *
 * Source Sans 3 carries the body: humanist, quiet, and it gets out of the
 * way while the colour field does the work.
 *
 * `latin-ext` on both is not optional. Romanian needs comma-below ș and ț,
 * not cedilla ş and ţ — getting that wrong is the typographic equivalent of
 * misspelling the customer's name, on a site whose whole argument is care.
 */
export const libreFranklin = Libre_Franklin({
  subsets: ['latin', 'latin-ext'],
  weight: ['700', '800'],
  display: 'swap',
  variable: '--font-libre-franklin',
});

export const sourceSans = Source_Sans_3({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '600'],
  display: 'swap',
  variable: '--font-source-sans',
});

export const fontClassNames = `${libreFranklin.variable} ${sourceSans.variable}`;
