# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: Romanian homeowners, roughly 35–65, in and around Constanța, weighing a
several-thousand-lei kitchen appliance. They are cautious buyers in a category
saturated with hype and multi-level marketing, and they are deciding whether to
let a stranger into their home for an hour.

Secondary: owners and managers of small businesses in the same area — offices,
restaurants, cafés, gyms, clinics, schools — who currently buy bottled water and
would consider a plumbed alternative.

The job in both cases is the same: work out whether this is worth an hour of
their time, and whether the person selling it can be trusted.

## Product Purpose

A presentation and lead-capture site for Cristi Shaddai, an independent Enagic
distributor. It exists to convert interest into a booked, free, in-person
demonstration. Success is a lead in the database and a phone call that happens.

Nothing is sold on the site. There is no checkout, no payment and no ordering.
Every buying intent routes to "Book a free demo" or "Ask about monthly
payments". Cristi places orders manually through his upline afterwards.

## Positioning

The differentiator is a named person who answers his own phone, in a category
where nobody does. He drives to your home, plumbs the machine into **your own
tap**, shows you what each setting does, answers questions, and leaves without
pressure. The demo is free and carries no obligation.

A competitor can copy the products — they are the same Enagic machines — but not
"the man who installed it is the man who picks up when you call him".

## Operating Context

- Bilingual Romanian and English, routes `/ro/...` and `/en/...`. Romanian
  browsers land on `/ro`, everyone else on `/en`. Romanian is the primary
  commercial language.
- Most visitors arrive on a phone, often from a WhatsApp link Cristi sent.
- Demos happen in kitchens and office tea-points. For people too far to drive
  to, the demo runs over a video call.
- Cristi's wife **Alina Shaddai** answers a second number when he cannot.
- Leads are worked by hand from a private `/admin` list; there is no CRM.

## Capabilities and Constraints

Four Enagic products, and they are **not all water machines** — this distinction
is load-bearing and is enforced in the type system:

| Product | Kind |
| --- | --- |
| Kangen K8 | Drinking-water ionizer |
| Kangen SD501 Platinum | Drinking-water ionizer |
| Anespa DX | Shower and bath system — **not for drinking** |
| emGuarde | Electromagnetic wave device — **no water function at all** |

**Non-negotiable compliance rules.** These are the binding constraints on this
rebuild and the reason much of the copy is deliberately plain:

- No health, medical, cure, prevention or disease claims anywhere — copy, alt
  text, meta descriptions, blog posts, structured data. Specification figures
  such as "Negative ORP −722 mV" are measurements and must never be explained
  as doing something to the body.
- No earnings or "financial freedom" claims.
- No fake testimonials, ratings, counters or urgency timers.
- Consent is never pre-ticked.
- A footer disclaimer appears on every page, both languages: Cristi is an
  independent Enagic distributor, Enagic® and Kangen Water® are trademarks of
  Enagic Co., Ltd., and the site makes no medical claims.
- No cookie banner, because nothing requiring consent is set. Adding any
  cookie-setting script makes a banner mandatory and changes the cookies page.
- WCAG 2.1 AA: real `<button>`/`<a>`/`<label>`, visible focus, 44px touch
  targets, 4.5:1 contrast, alt text everywhere, keyboard-operable 360° viewer
  and accordion, `prefers-reduced-motion` respected.

Prices are deliberately unpublished (`price: null` → "Ask for the current
price"), because they move. Product JSON-LD therefore omits `offers`.

Technical: Next.js 16 App Router, TypeScript, Tailwind v4, next-intl,
Supabase Postgres in the EU (Frankfurt), Resend for email, Cloudflare Turnstile,
deployed to Cloudflare Workers via OpenNext. Lead data is personal data under
GDPR with Cristi as the controller personally; `/admin` is behind HTTP Basic
Auth checked twice.

**Undecided:** whether to publish prices; the exact consumer withdrawal window;
the Anespa cartridge replacement interval and its Romanian fittings.

## Brand Commitments

Name: **PureWaveLiving**, domain purewaveliving.com.

Nothing else is binding. The incumbent palette (`#2f5d50` green, `#f5f3ef`
sand), the Space Grotesk / Inter pairing and the droplet-and-house logo mark are
all explicitly **free to replace** — confirmed by the client for this rebuild.
The droplet-and-house mark in particular was drawn for a previous name and no
longer refers to anything.

An "In partnership with EmpowerLinked" badge links to empowerlinked.com. Their
wordmark is near-white and their mark cyan, so it needs a dark ground.

Voice, confirmed by the existing approved copy: first person, plain, unhurried.
"No pressure, no obligation." It states what it will not claim as readily as
what it will.

## Evidence on Hand

- **Real**: Enagic's official product photography, approved for use — 12 WebP
  files in `public/products/`. Full specification tables for K8 and SD501
  Platinum from Enagic's published figures. Warranty lengths per model.
- **Generated, flagged as such**: two Kling scene photographs (`hero.webp`, a
  kitchen tap; `offices.webp`, a workplace kitchen). Neither shows a product.
- **Missing, and must not be invented**: any photograph of Cristi, his bio, and
  any testimonial. Testimonials are gated behind `flags.showTestimonials`, which
  stays false until real ones exist with written permission. There is currently
  **no human proof on the site at all** — this is a known hole, not an oversight.
- 360° product frame sequences do not exist; the viewer falls back to a still.

## Product Principles

1. **Plainness is the positioning.** The category shouts; this does not. Where a
   competitor would claim, this states a fact or says nothing.
2. **Never publish what is not yet known.** Unwritten fields are filtered out of
   the page rather than shown as scaffolding, and an absent price says "ask"
   rather than guessing.
3. **The person is the product.** Every route should end somewhere a human
   answers — a phone number, WhatsApp, or a booked hour.
4. **Compliance is enforced in code, not in a style guide.** Product kinds,
   placeholder filtering and the testimonial flag are types and functions, so
   the rules survive someone forgetting them.
5. **The form is the site.** One conversion, reachable from everywhere, and it
   must never lose what someone typed.

## Accessibility & Inclusion

WCAG 2.1 AA is a client commitment, not an aspiration. Specific to this
audience: an older Romanian buyer on a phone, often one-handed, sometimes with
the page at 200% zoom. Romanian must use comma-below `ș`/`ț`, not cedilla.
Formal register (`dumneavoastră`) throughout the Romanian copy — decided, and
recorded in `messages/ro.json`.
