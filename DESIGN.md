---
world: "romanian-enamelware"
name: PureWaveLiving
description: Romanian enamelware — saturated cobalt fields, a milk-glaze reading surface, and one iron rim that inverts.
colors:
  cobalt:
    primary: "#1b3a6b"
  cobalt-hover:
    primary-hover: "#15305a"
  cobalt-deep:
    deep: "#132a4e"
  milk:
    primary-contrast: "#f7f5f0"
  sand:
    sand: "#eeebe4"
  iron:
    ink: "#14181c"
    line: "#14181c"
  muted:
    muted: "#4a5260"
  signal:
    signal: "#b4291f"
    danger: "#b4291f"
typography:
  display:
    fontFamily: "Libre Franklin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 7vw, 5.25rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Libre Franklin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Libre Franklin, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Source Sans 3, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
rounded:
  card: "4px"
  control: "4px"
spacing:
  section-sm: "3.5rem"
  section-lg: "5rem"
  gap: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.signal}"
    textColor: "{colors.milk}"
    rounded: "{rounded.control}"
    padding: "0.75rem 1.25rem"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.iron}"
    rounded: "{rounded.control}"
    padding: "0.75rem 1.25rem"
  button-on-enamel:
    backgroundColor: "transparent"
    textColor: "{colors.milk}"
    rounded: "{rounded.control}"
    padding: "0.75rem 1.25rem"
  panel:
    backgroundColor: "{colors.milk}"
    rounded: "{rounded.card}"
  card-aside:
    backgroundColor: "{colors.cobalt}"
    textColor: "{colors.milk}"
    rounded: "{rounded.card}"
---

# Design System: PureWaveLiving

## Overview

**Creative North Star: "Romanian Enamelware"**

The surface is the chipped white *oală* with the cobalt rim found in every
kitchen on this coast: vitreous enamel fields, a milk-white glaze where you
read, and one hard dark rim on every edge — the dark metal showing through at
a chip. It is kitchenware, not a laboratory and not a spa, and it was chosen
specifically to refuse both the category's soft-blue-gradient-and-droplet
default and that default's polite opposite, the clinic-white wellness page.

Cobalt is not decoration here — it is load-bearing. The hero, the monthly-
payments band, the aside product cards, and the title band on every blog and
legal route are full cobalt fields, not cobalt accents dropped onto a white
page. Milk-glaze panels are laid *on* the enamel rather than being the page's
own ground, and the single iron rim is drawn in whichever ink reads against
its ground, because iron-on-cobalt is unreadable (measured 1.58:1) and
milk-on-milk is invisible. Nothing in this world casts a shadow: glaze
reflects light, it does not float above the steel it is fused to.

**Key characteristics:**
- Cobalt carries whole regions — hero, a payments band, aside cards, legal/blog title bands — never only a button.
- One 2px line ink, iron on milk, milk on cobalt. It inverts by ground; it never changes weight or disappears.
- No shadows, anywhere. State changes recolor the glaze; nothing lifts or translates.
- 4px radius everywhere — pressed steel, not a rounded app affordance.
- A panel is earned by being a genuinely distinct surface, not applied to every group by default.

## Colors

The named vocabulary is four colors — cobalt, milk, iron, signal — plus two
credited second firings of existing hues, never a fifth unnamed color.

### Primary
- **Cobalt** (`#1b3a6b`): the enamel field. Carries entire regions — hero,
  the monthly-payments band, aside product cards, legal/blog title bands.
  Hover state `#15305a`.
- **Deep** (`#132a4e`): a second, darker firing of cobalt for a second field
  that must read as cobalt's own without competing as the hero (not currently
  load-bearing on a shipped route, but reserved rather than reused casually).

### Neutral
- **Milk** (`#f7f5f0`): the reading surface. The page's own background, and
  the fill of every panel laid on an enamel field. Never called "white" in
  code or copy — this world's white is a glaze, not an absence of color.
- **Sand** (`#eeebe4`): a warmer, less-lustrous second firing of milk. Used as
  the ground beneath a panel-bearing section (`tone="sand"` on `Section`), or
  as a panel's own fill when it is deliberately the quieter of two surfaces —
  the secondary-contact panel, an empty-state cell, a hovered card. Rim and
  radius never change between milk and sand; only the glaze's warmth does.
- **Iron** (`#14181c`): the single line ink and the body text color. Drawn
  under every panel edge at 2px.
- **Muted** (`#4a5260`): secondary text — captions, dates, kind labels.

### Tertiary
- **Signal** (`#b4291f`): the other classic enamel color, and reserved for
  what is live now — the primary call-to-action fill. It marks a decision the
  visitor can take right now, not a decorative accent.

### Named Rules

**The Field, Not Accent, Rule.** Cobalt must carry a whole region — a full
section, a full card face — or it does not appear. A build where cobalt only
ever shows up on a button has left this world.

**The Inverting Rim Rule.** Every panel edge carries a single 2px rim. On
milk it is drawn in iron; on cobalt it is drawn in milk (`rim-glaze`). This
is not a stylistic preference — iron on cobalt measures 1.58:1 and is
functionally invisible, so the inversion is the only version anyone can
actually see.

**The No-Fifth-Color Rule.** Deep and sand are never treated as new hues.
Each is documented as a second firing of an existing named color, so the
palette stays at four names no matter how many tonal steps ship.

## Typography

**Display / Headline font:** Libre Franklin at weight 800 — a Franklin Gothic
revival, chosen because Franklin Gothic is the lettering of painted enamel
advertising plates, the voice this world actually speaks. Loaded heavy
because the display register is a stamped plate, not a conventional headline.

**Body font:** Source Sans 3 at 400/600 — humanist and quiet, so it gets out
of the way while the color field does the work. Both families load the
`latin-ext` subset without exception: Romanian needs comma-below `ș`/`ț`, not
the cedilla `ş`/`ţ` substitutes a `latin`-only subset would fall back to.

### Hierarchy
- **Display** (800, `clamp(2.25rem, 7vw, 5.25rem)`, line-height 0.95,
  tracking −0.02em): the hero headline only, one per page.
- **Headline** (800, `clamp(1.75rem, 3.2vw, 2.75rem)`, line-height 1.05): the
  one recurring `<h2>` register used by every `Section`, so the page keeps a
  single display voice from top to bottom rather than stepping down mid-page.
- **Title** (800, ~1.25rem, tracking −0.02em): card and component headings
  (product name, blog post title, step title).
- **Body** (400, 1rem, line-height 1.625): running copy, `prose-body`.
  **Label** (400, 0.875rem): captions, kind labels, dates, measured at
  `muted` on milk (7.23:1) and on sand (6.61:1).

## Layout

Content is bound to a single `container-page` (max-width 72rem / `max-w-6xl`,
responsive side padding from 1.25rem to 2rem). Vertical rhythm is section-
level: `Section` applies `py-14` (3.5rem) at small viewports and `py-20`
(5rem) from `sm` up, with no exceptions threaded through individual
components. Component-internal gaps run on an 1.5rem (`gap-6`) rhythm for
card grids, stepping down to 0.5–1rem inside a single card. The grid itself
is content-driven, not a fixed column system: product cards run two columns
at `lg`, steps run three at `md`, the home "about" split runs a fixed
320px-aside against a fluid column at `lg`.

## Elevation & Depth

Flat. No shadow token exists anywhere in the system — this is a structural
rule, not an omission: enamel is fused to steel, so it reflects light rather
than floating above a surface. Every interactive and reveal state is
expressed as a recolor instead:

**Shadow Vocabulary:** none. `box-shadow` appears in the codebase only inside
`:focus-visible` (a flat 6px color ring, `0 0 0 6px var(--color-surface)` or
`var(--color-signal)` on an enamel ground) — a focus halo, not elevation.

**Named Rules**

**The Glaze-Not-Lift Rule.** A hover or reveal state changes background and
text color only — never `translate`, never `box-shadow`. `.panel-lit` and
`.card-interactive` recolor; nothing moves or casts a shadow. `Reveal`
(`components/Reveal.tsx`) fades opacity only, with no vertical translate,
because a slide-up-on-arrival is the same forbidden motion as a card lifting
on hover, just spent on entrance instead of on hover.

## Shapes

4px radius (`--radius-card`, `--radius-control`) on every panel, card, and
control — pressed steel has hard corners, not a pillowy app-UI curve. Borders
are always 2px solid, never 1px and never a soft tint; that weight is what
reads as a rim rather than a hairline divider. The step-number badge on the
home page is deliberately a 4px-radius square rather than a round chip, for
the same reason: "enamelware has no round chips."

## Components

**Buttons.** Three variants, each a 44px-minimum-height pill of a plate, 4px
radius, 2px border, `font-semibold`: `btn-primary` (signal-red fill, milk
text, for the one live action per screen — "Book a free demo"), `btn-secondary`
(transparent fill, iron rim and text, for a parallel but lower-priority
action), `btn-quiet` (milk fill, iron rim and text, for a tertiary link such
as "See all posts"). On an enamel field each inverts to `btn-on-enamel`
(transparent fill, milk rim and text) rather than keeping its milk-ground
styling, because an iron-rimmed button on cobalt would vanish at 1.58:1.
Hover recolors only (signal darkens to `#9c2219`; milk variants swap to
cobalt on milk ground or to sand on an enamel ground, never inverting fully
to cobalt, which would dissolve a milk control into its own cobalt field).

**Panels** (`.panel`, `components/Section.tsx` consumers). A milk-glaze,
2px-iron-rimmed, 4px-radius surface laid *on* an enamel field — the hero's
action panel, the "online demo" callout, the secondary-contact box. A panel
is earned by being a genuinely distinct surface (something that needs its
own ground to sit on top of another field); it is never applied to every
content group by default, which is the identical-rounded-cards failure this
world was explicitly chosen to avoid.

**Cards** (`.card`, `.card-interactive`). Milk-glaze, same rim and radius as
a panel, for a grid of self-contained items — blog post teasers, step cards.
`card-interactive` adds a hover recolor to sand, keeping ink and every nested
control's measured contrast, never a lift or shadow.

**Product cards** (`components/ProductCard.tsx`). Exactly two ranks,
distinguished by exactly two signals — panel size and field color — never a
third (no extra weight, no extra rule, no shadow). `lead` (drinking-water
ionizers): large milk-glaze card with a photograph. `aside` (Anespa and
emGuarde, which are not drinking-water machines): compact, no photograph,
full cobalt field with a milk `rim-glaze` border and a `btn-on-enamel`
action. The product-kind label (`kindLabel`) is rendered as a plain caption
line on every card regardless of rank — not an uppercase tracked kicker; an
earlier draft that styled it as a kicker was caught by finish review acting
as an uninvited third rank signal, and the kicker treatment itself is a
device the craft floor refuses outright, not merely this world's choice.

**Logo** (`components/Logo.tsx`). An enamel plate (hard-cornered rect, 2px
rim) with two stamped waves, drawn entirely in strokes and `currentColor` —
no fill — so it inverts automatically between an iron header and a milk
footer-on-cobalt without a second asset. Replaces a droplet-and-house mark
drawn for a previous brand name that the house half no longer referred to.

**Empty / placeholder states** (`.cell-empty`, `.photo-placeholder`). An
absence is drawn with the same 2px rim and 4px radius as a filled panel —
sand fill is the only difference from a filled cell, never a dashed or
lighter-weight line, because a visibly "less finished" empty state reads as
broken rather than as a deliberate design decision. `PhotoPlaceholder` is the
one shipped exception that still uses a dashed border (`border-dashed`) on a
card's image slot specifically to flag unsupplied photography as
provisional scaffolding, distinct from a drawn-absence content cell.

**Legal / blog title band** (`components/LegalPage.tsx`). A compact,
title-only cobalt band at the top of every legal and blog route. Dense legal
body text stays on milk for legibility, but the title band keeps cobalt
present on every route in the site, not only the home page — a finish-review
fix for cobalt silently dropping out once a visitor left the hero.

**States.** Focus: a 3px signal-red outline with a 2px offset and a 6px
background-color halo, inverting to a milk outline with a signal-red halo on
an enamel ground (`.on-enamel :focus-visible`) — signal-on-cobalt measures
1.76:1 and is otherwise unreadable. Hover: recolor only, per the Glaze-Not-
Lift rule above. Disabled and error states follow the same ink/muted/signal
roles as elsewhere in the system; no additional tokens are introduced for
them in the current build.

## Do's and Don'ts

### Do:
- **Do** let cobalt carry a whole section or card face — hero, monthly-
  payments band, aside product cards, legal/blog title bands — never a
  button alone.
- **Do** draw the rim in milk on an enamel ground and in iron on a milk
  ground, using `rim-glaze` for anything sitting directly on cobalt.
- **Do** keep every interactive and reveal state to a background/text
  recolor — no translate, no shadow.
- **Do** use sand, not a dashed or lighter line, to mark a deliberately empty
  cell, keeping its rim and radius identical to a filled panel.
- **Do** carry the product-kind label as a plain caption on every product
  card, in both ranks, regardless of which two rank-signals (size, field
  color) are in play.

### Don't:
- **Don't** add a third rank signal to the product-card system (extra
  weight, an extra rule, a shadow) beyond panel size and field color.
- **Don't** style any label as an uppercase tracked kicker or eyebrow — the
  craft floor refuses this device outright, and a prior build was caught
  doing it as an uninvited third rank signal on the product cards.
- **Don't** introduce a fifth named color. `deep` and `sand` are second
  firings of cobalt and milk respectively, not new hues.
- **Don't** let a panel apply to every content group by default — a panel is
  earned by being a genuinely distinct surface, not a universal card wrapper.
- **Don't** add a box-shadow anywhere outside the flat focus-ring halo; this
  world's elevation model is recolor, not lift.
