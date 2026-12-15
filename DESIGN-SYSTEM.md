# Design system

The rules the site is built on. Tokens live in `src/app/globals.css`.

## Direction

Quiet luxury. The visitor has a broken air conditioner in a hot room, so the site's job is
still to look like a business that will pick up the phone and tell the truth. It now says
that in a more expensive voice: a serif display face, champagne gold used sparingly as a
hairline and an accent, layered navy and platinum surfaces, wide margins, and motion that is
slow, short and easy to miss.

Less is more. Fewer colours, fewer elements, more space. Nothing shouts, so the one thing
that does — the call button — is impossible to miss.

One element is expressive: the hero's cooling scene, where a wall unit pushes air into the
room and the thermostat reading falls from 31° to 24° as the page loads. It shows the outcome
the visitor wants. Every other section stays quiet so that it lands.

What the site deliberately avoids: stock photography, gradients, glow effects, resting shadows
on cards, motion that bounces, spins or arrives from off-screen, loud gradients or neon, and
claims that cannot be checked.

## Colour

| Token | Hex | Use |
| --- | --- | --- |
| `navy` | `#0B1426` | Obsidian Navy. Hero, process and closing bands, footer, headings, primary buttons |
| `navy-800` | `#121E33` | Raised surfaces on navy |
| `navy-700` | `#1D2C45` | Deeper navy surface |
| `blue` | `#163B63` | Royal Steel Blue. Icons on light backgrounds, hover state of navy buttons |
| `blue-700` | `#102C4A` | Darker steel blue |
| `sky` | `#38A6D9` | Arctic Blue. Focus ring and the airflow lines in the drawings. Nothing else |
| `sky-200` | `#A5D7EE` | Pale arctic blue in the drawings |
| `gold` | `#C5A46D` | Champagne Gold. Hairlines, eyebrow labels, icons and the main button **on navy only** |
| `gold-300` | `#DCC49B` | Hover on the champagne button |
| `bronze` | `#8A6D2F` | The same accent for text and icons **on light backgrounds**, where champagne is too pale |
| `mist` | `#F5F7FA` | Platinum White. Alternate section background, side panels |
| `ink` | `#273449` | Body text |
| `slate` | `#55647A` | Secondary text |
| `line` | `#DCE5EF` | Silver Mist. Hairline borders and dividers |
| `success` | `#079B70` | Emerald. Confirmation icon |
| white | `#FFFFFF` | Page background, cards |

Proportions, roughly 60-30-10: white and `mist` carry the page, navy carries the bands that
frame it, and champagne or bronze appears only as a hairline, a small label, an icon or the
one main action.

Two functional colours sit outside the palette: WhatsApp green `#25D366` on the WhatsApp glyph
only, because people recognise it, and `danger` `#B42318` on form errors.

**The gold rule.** Champagne `gold` never carries text on a light background — it reaches only
2.1:1 on white. Use `bronze` there. On navy, use `gold`. The `.eyebrow` and `.rule-gold`
classes switch automatically inside a `.on-dark` section; because that override is written with
`:where()`, a light card sitting inside a navy band can still set `text-bronze` and win.

Contrast, all checked by the automated accessibility tests:

- Body text `ink` on white: 12.5:1, and on `mist`: 11.7:1
- `slate` on white: 6.0:1, and on `mist`: 5.6:1
- `bronze` on white: 4.9:1, and on `mist`: 4.5:1. Never on `line`, where it is 3.8:1
- `gold` on `navy`: 7.8:1, and `navy` on `gold` (the main button): 7.8:1
- White on `navy`: 18.4:1, and on `blue`: 11.4:1
- `sky` on `navy`: 6.7:1

There is no dark theme. The site is one continuous composition of navy and platinum bands, and
both halves are already tuned; a separate colour scheme would fight the section rhythm.

## Typography

Two self-hosted families, both under the SIL Open Font License, both a single variable file in
`src/fonts/` with no request to a font service.

- **Playfair Display** (`--font-serif`), weight 400-700, used at weight 500 for h1 and h2 only.
- **Manrope** (`--font-sans`), weight 200-800, for everything else: h3, h4, body, labels and UI.

| Class | Family | Size | Line height | Tracking | Weight | Use |
| --- | --- | --- | --- | --- | --- | --- |
| `t-display` | serif | 38px to 72px | 1.05 | -0.015em | 500 | Homepage h1 |
| `t-h1` | serif | 34px to 54px | 1.1 | -0.012em | 500 | Inner page h1, closing band |
| `t-h2` | serif | 28px to 40px | 1.18 | -0.01em | 500 | Section headings |
| `t-h3` | sans | 19px | 1.35 | -0.008em | 700 | Card and list headings |
| `t-lead` | sans | 17.5px to 20px | 1.65 | 0 | 400 | Introductions |
| body | sans | 17px | 1.7 | 0 | 400 | Running text |
| `t-small` | sans | 15px | 1.6 | 0 | 400 | Supporting text |
| `t-label` | sans | 14px | 1.4 | 0.005em | 650 | Form labels |
| `eyebrow` | sans | 12px | 1.4 | 0.18em | 600 | Small capitalised section label |

Sizes between the two figures scale fluidly with the viewport using `clamp()`, so there are no
jumps between phone, tablet and desktop. `t-display` is deliberately tuned so the hero's call
button still sits above the fold on a 1024x768 laptop.

Rules:

- Headings are sentence case and set in the serif at a light weight. Never bold, never capitals.
- The only capitalised text is the `eyebrow` label, and it is never more than a few words. Form
  labels and navigation stay sentence case.
- Text columns stop at about 66 characters.
- Phone numbers, times and figures use tabular numerals (`.tabular`) so they do not shift.
- Body text is never below 15px. Form fields are 16px so iOS does not zoom on focus.

## Layout

- **Container** `.shell`: 1216px maximum, 20px side padding on phones, 40px from 768px.
- **Section spacing** `.section`: 84px top and bottom on phones, 128px from 1024px. Generous
  space is the main carrier of the premium feel; when in doubt, add more.
- **Alignment**: left aligned throughout. Nothing is centred except icons inside buttons.
- **Two-column pattern**: a narrow column with the heading and a wide column with the content
  (0.8 to 1.2). The narrow column sticks while the wide one scrolls on desktop.
- **Section rhythm**: navy, white, mist, white, navy, and so on. Adjacent sections never share a
  background. Every navy band opens with a 1px champagne hairline across its top edge.
- **Breakpoints**: 430 (`xs`), 640 (`sm`), 768 (`md`), 1024 (`lg`), 1280 (`xl`). Tested at 360,
  390, 430, 768, 1024, 1440 and 1920. The logo and the header navigation each have their own
  step at `lg` so nothing wraps on a 1024px laptop.

## Shape and depth

- Radius: 2px small, 4px buttons and fields, 8px cards and panels. Nothing larger. Small and
  soft, never pill-shaped except the assistant launcher.
- Borders: 1px `line`, or 1px `gold` at 20-50% opacity where the accent is wanted. Cards are
  flat and separated by hairlines, not shadows. A card's border warms from silver to champagne
  on hover.
- A left hairline in gold, not a thick coloured bar, marks a quote or quick answer.
- **Shadow** never rests on a card. Two tokens, used in two situations only:
  - `--shadow-float` for the two panels genuinely floating above the page: the header's dropdown
    menus and the assistant.
  - `--shadow-lift`, lighter and closer, for a card lifted under the pointer or reached by
    keyboard. It goes as soon as the pointer leaves.

## Components

**Buttons** (`src/components/ui/Button.tsx`). Minimum height 48px, or 56px for the large size.
Semibold, not bold, with a touch of positive letter-spacing. Labels may wrap, so a button can
never push a layout wider than the screen; the hero and band CTAs stop wrapping from 640px up,
where there is always room.

| Variant | Appearance | Use |
| --- | --- | --- |
| `primary` | Navy, white text, hovers to steel blue | Main action on light backgrounds |
| `gold` | Champagne, navy text | Main action on navy |
| `outline` | White, silver hairline that warms to bronze | Secondary action on light |
| `outlineDark` | Transparent, white hairline that warms to champagne | Secondary action on navy |
| `white` | White, navy text | WhatsApp on navy |
| `navy` | Navy, white text | Booking action in the mobile menu |

A button says what it does: "Call now", "Send booking request", "Read our reviews on Google".

**Text links** (`.link`): navy, semibold, a thin bronze underline that darkens on hover. On navy
they are white with a champagne underline. No arrows.

**Eyebrow** (`.eyebrow`): 12px capitals at 0.18em, bronze on light and champagne on navy. It only
ever styles a label the page already has — a category, a status, an "on this page" heading — and
never invents new copy.

**Hairline rule** (`.rule-gold`): a 56px by 1px champagne line. It sits under a page or section
heading to open the section. Decorative and hidden from assistive technology.

**Header**: slim navy bar on desktop with hours, location, email and the phone number, closed by
a champagne hairline. White sticky bar below with the logo, navigation, WhatsApp and the primary
phone number. Below 1024px the navigation collapses to a menu button and a call button.

**Logo**: a navy tile with a champagne hairline and three champagne lines of moving air, a serif
wordmark, and the business line set as a champagne eyebrow beneath it. Still a placeholder until
the business supplies its own logo.

**Mobile contact bar**: fixed to the bottom below 1024px, opened by a champagne hairline, no
shadow. Call, WhatsApp, Book. 60px tall and respects the phone's safe area.

**Service card**: icon, name, summary, then "Learn more" and "Enquire". The whole card is
clickable. The border and the inner divider both warm to champagne on hover, over 500ms, and the
card lifts (see Motion).

**Linked cards** (`.card-lift`): every bordered card that is a link — service, area, nearby
service and related-guide cards — rises 3px with `--shadow-lift` on hover and on keyboard focus.
Add the class to any new card of that kind; do not add it to static panels.

**Page header** (`PageHero`): navy band with breadcrumb, serif h1, champagne rule, lead and
optional contact buttons. Used on every page except the homepage. Its lines come in one after
another as the page opens (see Motion), and it carries the `page-hero` class so the band beneath
it is never held back.

**Form fields** (`.field`): 48px tall, 4px radius, label above, silver hairline that warms to
bronze on hover, error message below in red with an icon, focus ring in arctic blue. Errors are
linked to their field for screen readers and the first invalid field receives focus.

**FAQ**: native `<details>` elements. One open at a time, works without JavaScript. The plus
turns 45° over 500ms.

**Closing band** (`CtaBand`): navy opened by a champagne hairline, faint champagne airflow lines,
h1-sized question, rule and three buttons. Ends every page.

**Assistant**: navy launcher bottom right with a champagne ring and a champagne glyph. Panel is
400px wide on desktop and a full-width sheet above the contact bar on phones.

## Illustration and photography

Photographs of the business — the workshop, a technician, equipment and the service areas —
enter only through `src/content/media.ts`. No stock photography, ever. Where no photograph has
been supplied, a line drawing in the brand colours stands in.

- Hero: `CoolingScene`, wall unit, animated airflow and a platinum thermostat card with a
  champagne hairline and serif numerals.
- Residential and commercial panels: a supplied photograph, or `HomeScene` and `CommercialScene`.
- Navy bands and article covers: `AirLines`, drawn in champagne at low opacity.
- Service cards and area pages: `ServiceArt` and `AreaScenes`, full-colour drawings.

See `docs/CONTENT-GUIDE.md`.

## Motion

Slow, smooth and subtle. Each interface motion takes 300 to 500ms on `--ease-out-soft`, a soft ease-out.
Only `opacity` and `transform` move, so nothing reflows and the layout never shifts. Nothing
bounces, spins or arrives from off-screen; the furthest anything travels is 12px.

All of it is CSS. There is no animation library and no script: the entrance, the scroll reveal and
the cross-page fade all run with JavaScript switched off.

### The rules

1. **Everything sits inside `@media (prefers-reduced-motion: no-preference)`.** A visitor who asks
   for less motion gets the settled page, and so do the tests (see below).
2. **A hidden state only comes from a running animation.** No element is ever set to `opacity: 0`
   in its base style. If animation is unsupported, switched off or half-loaded, every element
   renders finished and visible.
3. **Newer features sit behind `@supports`.** A browser without `animation-timeline: view()`,
   `interpolate-size` or `::details-content` simply shows the page as it was before.
4. **The h1 slides but never fades.** It is the largest paint on most pages; starting it at zero
   opacity would hold that paint back.
5. **What is on screen when the page opens is never held back.** The band that opens a page is
   exempt from the scroll reveal, so a contact or booking form never opens part-faded.

### What moves

| Where | What | Class | Timing |
| --- | --- | --- | --- |
| Hero and page headers | Each line rises 12px and fades in, one after another. The h1 only slides | `.enter` on the container | 480ms each, 60ms apart, starting at 40ms |
| Hero illustration | Rises in after the text | `.enter-aside` | 500ms, after 260ms |
| Every band below the fold | Its content rises 12px and fades in as it enters the viewport, driven by scroll position | Automatic on `.section > .shell`; `.reveal` opts in anything else | Settled once the band is about a third of the way in |
| Linked cards | Lift 3px, light shadow, border warms to champagne | `.card-lift` | 500ms |
| FAQ answers and the mobile menu's sections | Open and close at their own height instead of snapping | Automatic on `<details>` | 420ms |
| Between pages | Soft crossfade on a document navigation | `@view-transition` | 320ms |
| Hero thermostat | Counts from 31 to 24, once | `.temp-readout` | 3.6s, after 0.6s |
| Hero airflow | Dashed lines drift downward | `.airflow` | 4 to 5.6s, looping |
| "Open now" dot | Slow pulse | `.pulse-dot` | 3.2s, looping |
| Hover and focus elsewhere | Colour and border changes | Tailwind transitions | 300ms |
| Menus and assistant | Open and close | Component transitions | 300 to 350ms |

Two things that do not apply:

- **Exempt from the scroll reveal**: the first band after a page header (`.page-hero + .section`)
  and a band that opens `main` itself, such as the 404 page. They are part of the first view.
- **The cross-page fade and the router.** `@view-transition` applies to document navigations: arriving
  from outside, reloading, or any navigation with JavaScript off. A click on a `<Link>` is handled
  by the Next.js router inside the page, so it does not trigger it; the page header's entrance
  plays instead, which gives every page change a soft arrival. A React `<ViewTransition>` in each
  page would extend the fade to router navigations if that is ever wanted.

### Adding motion

- Use the keyframes that exist (`rise-in`, `slide-in`) and the classes above before writing new ones.
- Put anything new inside the reduced-motion query, and behind `@supports` if it needs a feature
  that is not universal.
- Never set an element hidden in its base style to "prepare" it for an animation.
- Add a case to `tests/motion.spec.ts`.

### Testing

`playwright.config.ts` sets `reducedMotion: "reduce"` for every test, so contrast and axe audits
read the settled page rather than a frame mid-animation. `tests/motion.spec.ts` switches motion
back on and checks that it runs, that it ends fully visible, that the h1 never fades, that
nothing scrolls sideways at 360px while it moves, that it works without JavaScript, and that
nothing at all moves under reduced motion.

## Accessibility

Target: WCAG 2.2 AA.

- Skip link, landmarks, one h1 per page, headings in order.
- Visible 2px arctic-blue focus ring on every interactive element.
- Buttons, menu items and form controls are at least 44px tall, and contact actions at least 48px.
- Form errors announced and linked to fields. Results of a submission receive focus.
- Icons are hidden from assistive technology or labelled. Decorative rules are `aria-hidden`.
- The automated axe audit reports no violations on any template or interactive state, at 1440
  and at 390.

## Voice

Plain, specific and honest. Say what something is and what happens next. The design got quieter
and more expensive; the writing did not change at all.

- "Refrigerant is not used up. If the level is low, there is a leak." Not "We offer premium gas
  top-up solutions."
- "This sends a request. We call you to agree a time." Not "Booking confirmed!"
- No superlatives, no "No.1", no "100%", no claims the business has not confirmed.
