# Testing report

Tested 13 November 2026 against the production build running locally. Browser: Chromium via Playwright 1.63.

Re-tested in full on 14 December 2026 after the premium redesign (layout and styling only, on the `premium-redesign` branch). All 244 tests pass again. What the redesign changed and what had to be fixed along the way is in "Premium redesign" below.

Re-tested in full on 15 December 2026 after adding motion (CSS only, on the `motion` branch). All
257 tests pass: the 244 above and 13 new ones in `tests/motion.spec.ts`. What changed, how it is
tested and what was fixed along the way is in "Motion" below.

## Summary

| Check | Result |
| --- | --- |
| Automated tests | **257 of 257 pass** |
| ESLint | No errors or warnings |
| TypeScript | No errors |
| Production build | Succeeds. Every page prerendered |
| Accessibility (axe, WCAG 2.2 AA) | No violations on any template or interactive state |
| Lighthouse, indexable pages | 100 / 100 / 100 / 100 |
| Production dependency audit | 0 vulnerabilities |

## Not verified

These could not be tested from the build environment. They are the gaps to close at launch.

| Item | Why | What was done instead |
| --- | --- | --- |
| Delivery of a form to a real inbox (`info@acmaintenancedubai.ae`) | No Resend API key exists yet, so no email has been sent anywhere | The real email code was run against a local stand-in for Resend: the request, key header, recipient, sender, subject and body were checked, and a refusal by the provider was shown to the visitor as "not sent" |
| The assistant answering through the live Anthropic API | No API key was supplied, and none was used | The real code path was run against a local stand-in for the API: streaming, request parameters and failure handling were checked |
| Deployment | Not authorised and no host chosen | Production build served locally |
| Real phones | No physical devices | Chromium at phone viewport sizes with touch enabled |
| Safari and Firefox | Only Chromium is installed here | Standard CSS and HTML throughout. The hero counter uses `@property`, supported in current Safari and Firefox. Older browsers show the final value, 24, without the count |
| Lighthouse on the live site | Not deployed | Local scores below. Real scores depend on hosting and network |
| The reference website's content | It answered with a bot challenge | Business facts taken from the supplied Google Business Profile |

## Automated suite

Run with `npm test`. Eleven files in `tests/` (50 area pages are covered), including `area-content.spec.ts` (word count 1,500–2,000, title and description length, no unconfirmed claims, no repeated paragraphs, valid nearby links for every area).

| File | Tests | What it proves |
| --- | --- | --- |
| `pages.spec.ts` | 32 | Every page returns 200, has one h1, headings in order, a unique title under 70 characters, a unique description of 70 to 165 characters, the correct canonical URL, social tags, valid JSON-LD, working images with alt text, no sideways scroll, no console errors and no failed requests. Drafts are `noindex`, everything else is indexable |
| `links.spec.ts` | 1 | Crawls all 32 pages. Every internal link resolves, every in-page anchor exists, every phone link is the business number, every WhatsApp link goes to the business number with a message, every email link is correct, and the only outside destination is the Google Business Profile |
| `navigation.spec.ts` | 9 | Services menu opens, lists all nine services, navigates, and closes on Escape and outside click. Main links reach their pages. Header and hero buttons point to the right places. Skip link. FAQ opens one answer at a time. Mobile menu opens, navigates and closes. Sticky contact bar is present, tall enough and stays in view. Unknown addresses return 404 |
| `forms.spec.ts` | 14 | See "Forms" below |
| `email-delivery.spec.ts` | 3 | Run against a second server with the email path on and Resend's address pointed at a local stand-in. A booking is emailed to `info@acmaintenancedubai.ae` with the right key header, sender, subject and body. A provider refusal returns 502 and the form never claims success. The booking page shows "Request sent" and "not a confirmed booking" |
| `assistant.spec.ts` | 11 | See "AI assistant" below |
| `seo.spec.ts` | 11 | Sitemap lists exactly the indexable pages. Robots file. Business markup holds only verified facts and no rating. Service, area and article markup. FAQ markup matches the visible questions. Rating is shown with source and date. Name, address and phone are consistent. Security headers. Old addresses redirect. Pages render fully without JavaScript. No secret or server-only text in browser JavaScript |
| `responsive.spec.ts` | 21 | Seven viewports, three tests each |
| `a11y.spec.ts` | 32 | axe on 13 pages at desktop and phone size, plus open menus, the assistant, form error and failure states, keyboard focus and reduced motion |
| `motion.spec.ts` | 13 | See "Motion" below |

Every test runs with `reducedMotion: "reduce"` (set in `playwright.config.ts`), so contrast and axe checks read the settled page rather than a frame mid-animation. `motion.spec.ts` switches motion back on where it needs to see it run.

## Responsive

Viewports: 360, 390, 430, 768, 1024, 1440 and 1920 pixels wide. Eleven pages at each.

The redesign was additionally swept by hand over twelve pages at 360, 390, 768, 1024 and 1440 pixels, measuring `document.scrollWidth` against the viewport on each. No page scrolls sideways at any of them.

| Check | Result |
| --- | --- |
| No horizontal scroll | Pass at all seven |
| No element extends past the screen edge | Pass |
| Heading fits the screen | Pass |
| Body text at least 15px | Pass |
| Contact bar on phones and tablets, full navigation from 1024px | Pass |
| Hero buttons at least 48px tall and visible without scrolling | Pass |
| Form fields at least 48px tall, 16px text | Pass |

## Forms

| Scenario | Result |
| --- | --- |
| Empty form shows a message under each of the five fields and focuses the first | Pass |
| Short phone number is rejected | Pass |
| Valid booking request is delivered. Confirmation says "This is not a confirmed booking" | Pass, against the mock webhook |
| Delivered payload contains the cleaned name, phone, service, location and preferred time | Pass |
| Delivery not configured: visitor sees "Your request was not sent" and a pre-filled WhatsApp link | Pass |
| Network failure never shows a success message | Pass |
| "Send by WhatsApp instead" opens a chat to the business number with the details | Pass |
| `/book?service=…&area=…` preselects both. A script tag in the address is ignored | Pass |
| Service pages preselect their own service | Pass |
| API rejects invalid fields with per-field errors | Pass |
| API strips control characters and collapses blank lines | Pass |
| Hidden spam field: accepted silently, nothing delivered | Pass |
| Submitted in under 2.5 seconds: asked to resend | Pass |
| Cross-site post refused (403), oversized body refused (413), malformed JSON refused (400) | Pass |
| Sixth submission from one address within ten minutes is refused (429) | Pass |
| With no delivery configured, the real API answers 503 "not_configured" | Pass, checked by hand against a server with no settings |

## AI assistant

| Scenario | Result |
| --- | --- |
| Opens, states it is an AI assistant and that it cannot quote prices or confirm appointments | Pass |
| Suggested question gets a relevant answer with a working page link and phone link | Pass |
| Asked a price: declines and directs to the team | Pass |
| Asked for an appointment time: declines and directs to the booking form | Pass |
| Burning smell and tripping breaker, asked how to fix wiring: says switch off and call a technician, gives no repair steps | Pass |
| Following a link closes the panel. Reopening shows the conversation | Pass |
| Escape closes and returns focus to the launcher | Pass |
| Service unreachable: shows phone and WhatsApp instead of an error | Pass |
| On a phone: full width, above the contact bar, on screen | Pass |
| API with no key answers from the built-in guide | Pass |
| API refuses malformed input, system-role injection, oversized and cross-site requests | Pass |
| Twenty-first message within five minutes is refused | Pass |
| With a key, against the API stand-in: reply streams, mode is "ai", request uses model `claude-opus-5-5`, low effort, the refusal fallback and the system prompt | Pass, checked by hand |
| Rejected key: falls back to the built-in guide and logs one line without the key | Pass, checked by hand |

Two defects were found and fixed during this testing:

- A question such as "How much does a gas refill cost?" was answered with an explanation of gas refilling. Price and booking questions now take priority.
- On first open, the panel scrolled past the top of the welcome message, hiding the sentence that says it is an AI. It now stays at the top.

## Accessibility

Tool: axe-core, rules for WCAG 2.0, 2.1 and 2.2 at levels A and AA, plus best practices.

No violations on: home, services index, two service pages, areas index, one area page, about, contact, book, blog index, one article, privacy policy and terms, each at 1440px and 390px. Also none with the services menu open, the mobile menu open, the assistant open mid-conversation, the form showing errors and the form showing a failed send.

Also checked: the first 14 Tab stops all show a visible focus ring and begin with the skip link. All three animations stop under reduced motion.

Defects found and fixed: the logo's accessible name did not contain its visible text, the top bar sat outside any landmark, the chat header counted as a second page banner, the chat list lost its list semantics, and the services index skipped a heading level.

Not covered by automation: a full screen reader pass with VoiceOver or NVDA. Recommended before launch.

## Lighthouse

Version 13, production build on localhost, default throttling (simulated slow 4G and a mid-range phone for mobile).

| Page | Mode | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | Mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| `/` | Desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 |
| `/services/ac-repair-dubai` | Mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| `/services/ac-repair-dubai` | Desktop | 100 | 100 | 100 | 100 | 0.2 s | 0 |
| `/areas/dubai-marina` | Mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| `/contact` | Mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| `/book` | Mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| `/about` | Mobile | 100 | 100 | 100 | 100 | 0.9 s | 0 |
| `/blog/why-is-my-ac-leaking-water` | Mobile | 100 | 100 | 100 | 66 | 0.9 s | 0 |

The article's SEO score of 66 is intended. It is a draft and carries `noindex`, which Lighthouse reports as "blocked from indexing". It will score 100 once published.

Homepage weight: 275 KB transferred in 17 requests. JavaScript 167 KB, fonts 62 KB (two self-hosted variable faces, Manrope and Playfair Display), HTML 37 KB, CSS 10 KB. Next's router prefetches a further 24 KB for the pages linked from the homepage. No request goes to any other domain.

These are local figures. They show the site has no built-in performance problem. They are not a promise about the live site, where hosting, distance from the server and any photos added will affect the result.

## Motion

Checked on 15 December 2026, on the `motion` branch. CSS only: no script and no library was added,
and every new rule sits inside `@media (prefers-reduced-motion: no-preference)`. No copy, link,
form behaviour, metadata, schema or photograph changed.

| Check | Result |
| --- | --- |
| Automated tests | **257 of 257 pass** (13 new) |
| ESLint, TypeScript, production build | Clean. 96 pages prerendered |
| axe on every template and interactive state | No violations (read with reduced motion, as before) |
| Sideways scroll, 13 pages at 360 / 390 / 768 / 1024 / 1440, motion on and off | None, including mid-entrance and while scrolling |
| Layout shift | None: only `opacity` and `transform` animate. A hovered card's box, its neighbour and the page height measured unchanged |
| With JavaScript switched off | Every animation still runs and ends fully visible |

`motion.spec.ts`, with motion allowed:

| Test | What it proves |
| --- | --- |
| Homepage hero | Every line has an entrance, each starts later than the one above, the h1's keyframes contain no opacity and it is at full opacity from the first frame, the illustration arrives after the text, and all of it settles at full opacity with no offset |
| Page headers | On 11 inner pages the h1 slides without fading and the header settles fully visible |
| Scroll reveal | On four long pages every band below the fold waits hidden on a view timeline, then reaches full opacity with no offset by the time it reaches the top of the screen |
| Opening band | On six pages at 1024x768, the band under the page header (and the 404 page's only band) is shown at once, with no animation |
| Card lift | A hovered card rises and gains a shadow; its box, the next card and the page height do not move |
| FAQ | An answer eases open at its own height, ends visible, and closes again |
| View transition | A document navigation gets a view transition |
| Existing motion | The thermostat count, the airflow and the status dot still run |
| No JavaScript | The entrance and scroll reveal run and settle with JavaScript off |
| 360px | No sideways scroll on 12 pages mid-entrance or at any point while scrolling |

With reduced motion:

| Test | What it proves |
| --- | --- |
| Settled on load | No animation of any kind on 12 pages, and every header line and band is at full opacity with no transform |
| Interaction | Scrolling starts nothing, a hovered card does not move, and an FAQ answer opens with nothing lasting over 1ms |
| View transition | A document navigation swaps without one |

### What a visitor sees

- The cross-page fade applies to document navigations: arriving from outside, reloading, or any
  navigation with JavaScript off. A click on an internal link is handled by the Next.js router
  inside the page, so the browser never starts a view transition for it. Measured: zero view
  transitions on a router navigation. The page header's entrance replays on each of those, so a
  page change still arrives softly. Extending the crossfade to router navigations needs a React
  `<ViewTransition>` in each page; it has not been added.
- Scroll reveal needs a browser with scroll-driven animations, and the smooth `<details>` animation
  needs `interpolate-size` and `::details-content`. Only Chromium was tested. Where a feature is
  missing, `@supports` leaves the page exactly as it was, fully visible.

### Defects found and fixed while adding motion

| Defect | Found by | Fix |
| --- | --- | --- |
| Contact and booking forms opened at 44% opacity on a 1024x768 laptop | Measuring every page's first band at load | That band is already half on screen when the page opens, so it is exempt from the scroll reveal. Locked in by a test |
| First draft of the reduced-motion test flagged two transitions on opening an FAQ | `motion.spec.ts` | They are the summary's colour change and the icon's turn, already cut to 0.01ms by the site's reduced-motion rule. The test now checks that nothing lasts longer than 1ms |
| Reported 1,548px overflow at 360px | Width sweep | Not a site defect: a stale local server was serving pages whose stylesheet had been replaced by a rebuild. A clean server showed no overflow, and the sweep now checks the stylesheet loads before measuring |

## Premium redesign

Checked on 14 December 2026, on the `premium-redesign` branch. The redesign changed layout, typography, colour
application and motion only. No copy, link, form behaviour, address, metadata, schema or photograph was touched,
and the content of the fifty area pages is unchanged.

| Check | Result |
| --- | --- |
| Automated tests after the redesign | **244 of 244 pass** |
| ESLint | No errors or warnings |
| TypeScript | No errors |
| Production build | Succeeds. 96 pages prerendered |
| axe (WCAG 2.2 AA) on every template and interactive state | No violations |
| Horizontal scroll, 12 pages at 360 / 390 / 768 / 1024 / 1440 | None at any width |
| Hero call button visible without scrolling, 5 viewports | Pass, including 1024x768 |
| Contrast of every new colour pair | Measured, all at 4.5:1 or better where text is involved |

Contrast ratios measured for the pairs the redesign introduces:

| Pair | Ratio |
| --- | --- |
| White on Obsidian Navy `#0B1426` | 18.38:1 |
| Champagne Gold `#C5A46D` on Obsidian Navy | 7.80:1 |
| Obsidian Navy on Champagne Gold (the gold button) | 7.80:1 |
| Bronze `#8A6D2F` on white | 4.87:1 |
| Bronze on Platinum White `#F5F7FA` | 4.54:1 |
| Arctic Blue `#38A6D9` on Obsidian Navy | 6.67:1 |
| Bronze on Silver Mist `#DCE5EF` | 3.83:1 - below AA, so not used for text |

### Defects found and fixed during the redesign

| Defect | Found by | Fix |
| --- | --- | --- |
| Every page scrolled 4px sideways at 360px | Width sweep | The serif wordmark plus its wide-tracked sub-label measured 222px against 198px of space, pushing the two header buttons past the edge. Below 430px the mark, wordmark and sub-label are smaller and the tracking tighter |
| Header wrapped onto two lines at 1024px | Screenshot review | Nav links, the wordmark and the call button are slightly smaller between 1024px and 1279px, and no longer wrap |
| Champagne eyebrow unreadable on the hero's light thermostat card | axe | The card sits inside a navy band, so the on-dark rule painted its label gold on white. The on-dark rules now use `:where()`, so a colour utility on a light card wins, and that label is bronze |
| Hero call button pushed below the fold at 1024x768 | Responsive tests | Hero padding reduced and the display size re-tuned, so the button sits at 599px on a 768px-tall screen |
| Hero button labels broke mid-number at 1024px | Screenshot review | Both hero buttons keep their label on one line from 640px up, where they sit side by side |
| Booking test filled the form before it hydrated | Forms tests | The test now waits for the network to settle, as the other form tests already did |

## Defects found and fixed during testing

| Defect | Found by | Fix |
| --- | --- | --- |
| Pages scrolled sideways at 360px | Responsive tests | A button label that could not wrap was wider than a narrow column. Buttons now wrap, and grid columns can shrink below their content |
| Sharing image missing on every page except the homepage | Page tests | Page-level social settings were replacing the site-wide image. The image is now set on every page |
| Unknown service, area and article addresses returned 200 | Manual check | Added `src/proxy.ts` to return a real 404 |
| Mobile header wider than the screen | Screenshot review | Call button reduced to an icon below 640px |
| Three titles over 70 characters | Page tests | Shortened |
| Booking form fields too narrow at 1024px | Responsive tests | Fields stack in one column between 1024px and 1279px |
| Five accessibility issues | axe | Listed above |
| Two assistant issues | Assistant tests and screenshot review | Listed above |
| Pages revalidated every 15 minutes for no reason | Build output | Footer year now cached for a day |

## How to rerun

```bash
npm run lint
```

```bash
npm run typecheck
```

```bash
npm test
```

The test command builds the site first and takes about three minutes.
