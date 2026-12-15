import { expect, test, type Page } from "@playwright/test";

/**
 * Motion. playwright.config.ts runs every other spec with reduced motion so they read the
 * settled page; this file switches motion back on where it needs to see it run.
 */

const PAGES = [
  "/",
  "/services",
  "/services/ac-repair-dubai",
  "/areas",
  "/areas/dubai-marina",
  "/about",
  "/contact",
  "/book",
  "/blog",
  "/blog/why-is-my-ac-leaking-water",
  "/privacy-policy",
  "/terms",
];

/** Pages long enough to have bands below the fold on a laptop screen. */
const LONG_PAGES = ["/", "/services/ac-repair-dubai", "/areas/dubai-marina", "/blog/why-is-my-ac-leaking-water"];

const IDENTITY = new Set(["none", "matrix(1, 0, 0, 1, 0, 0)"]);

/** Scroll down the page a screen at a time, giving scroll-driven animations a frame at each stop. */
async function scrollThrough(page: Page, onStep?: () => Promise<void>) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  const step = await page.evaluate(() => Math.round(innerHeight * 0.75));
  for (let y = 0; y <= height; y += step) {
    await page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);
    await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
    if (onStep) await onStep();
  }
}

/** Wait for the time-based entrance animations (not the endless ones) to finish. */
async function entranceFinished(page: Page) {
  await page.evaluate(() =>
    Promise.all(
      document
        .getAnimations()
        .filter(
          (a) =>
            a.timeline instanceof DocumentTimeline &&
            ["rise-in", "slide-in"].includes((a as CSSAnimation).animationName),
        )
        .map((a) => a.finished),
    ),
  );
}

/**
 * Bring band `index` to the top of the screen and wait for it to finish. Polls from the test
 * rather than waiting on requestAnimationFrame, which never fires with JavaScript off.
 */
async function expectBandSettled(page: Page, index: number, label: string) {
  await page.evaluate((i) => {
    // Instant: the site scrolls smoothly when motion is allowed.
    document.querySelectorAll<HTMLElement>(".section > .shell")[i].scrollIntoView({ block: "start", behavior: "instant" });
  }, index);
  await expect
    .poll(
      () =>
        page.evaluate((i) => {
          const shell = document.querySelectorAll<HTMLElement>(".section > .shell")[i];
          const style = getComputedStyle(shell);
          return `${style.opacity} ${style.transform === "none" ? "matrix(1, 0, 0, 1, 0, 0)" : style.transform}`;
        }, index),
      { message: label },
    )
    .toBe("1 matrix(1, 0, 0, 1, 0, 0)");
}

async function horizontalOverflow(page: Page) {
  return page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
}

test.describe("with motion allowed", () => {
  test.use({ reducedMotion: "no-preference" });

  test("the homepage hero comes in line by line, and the h1 only slides", async ({ page }) => {
    await page.goto("/");
    const lines = await page.evaluate(() =>
      [...document.querySelectorAll(".enter > *")].map((el) => {
        const anim = el.getAnimations().find((a) => a instanceof CSSAnimation) as CSSAnimation | undefined;
        const timing = anim?.effect?.getTiming();
        return {
          tag: el.tagName.toLowerCase(),
          name: anim?.animationName ?? null,
          delay: Number(timing?.delay ?? -1),
          fades: (anim?.effect as KeyframeEffect | undefined)?.getKeyframes().some((k) => "opacity" in k) ?? null,
        };
      }),
    );

    expect(lines.length).toBeGreaterThanOrEqual(5);
    for (const line of lines) expect(line.name, `${line.tag} has an entrance`).not.toBeNull();

    // Each line starts a little after the one above it.
    const delays = lines.map((l) => l.delay);
    expect(delays).toEqual([...delays].sort((a, b) => a - b));
    expect(new Set(delays).size).toBe(delays.length);

    // The h1 slides but never fades, so its paint is never held back.
    const h1 = lines.find((l) => l.tag === "h1");
    expect(h1?.name).toBe("slide-in");
    expect(h1?.fades).toBe(false);
    await expect(page.locator("h1")).toHaveCSS("opacity", "1");

    // The illustration arrives after the text.
    await expect(page.locator(".enter-aside")).toHaveCount(1);
    const asideAnim = await page
      .locator(".enter-aside")
      .evaluate((el) => (el.getAnimations()[0] as CSSAnimation | undefined)?.animationName ?? null);
    expect(asideAnim).toBe("rise-in");

    await entranceFinished(page);
    const settled = await page.evaluate(() =>
      [...document.querySelectorAll(".enter > *, .enter-aside")].map((el) => ({
        opacity: getComputedStyle(el).opacity,
        transform: getComputedStyle(el).transform,
      })),
    );
    for (const s of settled) {
      expect(s.opacity).toBe("1");
      expect(IDENTITY.has(s.transform), `settled transform ${s.transform}`).toBe(true);
    }
  });

  test("every page header comes in, and every h1 slides without fading", async ({ page }) => {
    for (const path of PAGES.filter((p) => p !== "/")) {
      await page.goto(path);
      const h1 = await page.locator(".enter > h1").evaluate((el) => {
        const anim = el.getAnimations()[0] as CSSAnimation | undefined;
        return {
          name: anim?.animationName ?? null,
          fades: (anim?.effect as KeyframeEffect | undefined)?.getKeyframes().some((k) => "opacity" in k),
          opacity: getComputedStyle(el).opacity,
        };
      });
      expect(h1.name, path).toBe("slide-in");
      expect(h1.fades, path).toBe(false);
      expect(h1.opacity, path).toBe("1");

      await entranceFinished(page);
      const lowest = await page.evaluate(() =>
        Math.min(...[...document.querySelectorAll(".enter > *")].map((el) => Number(getComputedStyle(el).opacity))),
      );
      expect(lowest, `${path} header settles fully visible`).toBe(1);
    }
  });

  test("bands below the fold rise in on scroll and end fully visible", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    for (const path of LONG_PAGES) {
      await page.goto(path);

      // Driven by the element's own place in the viewport, not by time or script.
      const below = await page.evaluate(() => {
        const shells = [...document.querySelectorAll<HTMLElement>(".section > .shell")];
        const offscreen = shells.filter((s) => s.getBoundingClientRect().top > innerHeight);
        return {
          count: shells.length,
          offscreen: offscreen.length,
          hidden: offscreen.filter((s) => Number(getComputedStyle(s).opacity) < 0.05).length,
          viewTimeline: offscreen.every((s) =>
            // ViewTimeline is not in the TypeScript DOM library yet.
            s.getAnimations().some((a) => a.timeline?.constructor.name === "ViewTimeline"),
          ),
        };
      });
      expect(below.count, path).toBeGreaterThan(0);
      expect(below.offscreen, `${path} has bands below the fold`).toBeGreaterThan(0);
      expect(below.hidden, `${path} waits below the fold`).toBe(below.offscreen);
      expect(below.viewTimeline, path).toBe(true);

      // Bring each band to the top of the screen: by then it must be finished.
      for (let i = 0; i < below.count; i++) {
        await expectBandSettled(page, i, `${path} band ${i + 1} settles`);
      }
    }
  });

  test("the band that opens a page is shown at once, so a form never opens part-faded", async ({ page }) => {
    // At laptop height this band is already half on screen when the page opens.
    await page.setViewportSize({ width: 1024, height: 768 });
    for (const path of ["/contact", "/book", "/about", "/services", "/privacy-policy", "/this-page-does-not-exist"]) {
      await page.goto(path);
      const first = await page.evaluate(() => {
        const shell = document.querySelector<HTMLElement>(
          ".page-hero + .section > .shell, main > .section:first-child > .shell",
        );
        return shell ? { opacity: getComputedStyle(shell).opacity, animations: shell.getAnimations().length } : null;
      });
      expect(first, path).toEqual({ opacity: "1", animations: 0 });
    }
  });

  test("a card lifts under the pointer without moving the layout", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/areas");
    const card = page.locator(".card-lift").first();
    await card.scrollIntoViewIfNeeded();

    const layout = () =>
      card.evaluate((el: HTMLElement) => {
        const next = el.closest("li")?.nextElementSibling as HTMLElement | null;
        return {
          card: [el.offsetLeft, el.offsetTop, el.offsetWidth, el.offsetHeight],
          next: next ? [next.offsetLeft, next.offsetTop] : null,
          page: document.documentElement.scrollHeight,
        };
      });

    const before = await layout();
    await card.hover();
    await expect
      .poll(() => card.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m42))
      .toBeLessThan(-2);
    await expect.poll(() => card.evaluate((el) => getComputedStyle(el).boxShadow)).not.toBe("none");

    // Transform and shadow only: the box, its neighbour and the page height do not move.
    expect(await layout()).toEqual(before);

    const transitioned = await card.evaluate((el) => getComputedStyle(el).transitionProperty);
    expect(transitioned).toContain("transform");
    expect(transitioned).toContain("box-shadow");
  });

  test("an FAQ answer opens and closes at its own height", async ({ page }) => {
    await page.goto("/");
    const item = page.locator('[aria-labelledby="faq-heading"] details').first();
    const answer = item.locator("p");
    await item.scrollIntoViewIfNeeded();
    await expect(answer).toBeHidden();

    await item.locator("summary").click();
    const moving = await item.evaluate((el) =>
      el.getAnimations({ subtree: true }).some((a) => a instanceof CSSTransition),
    );
    expect(moving, "the panel eases open").toBe(true);
    await expect(item).toHaveAttribute("open", "");
    await expect(answer).toBeVisible();
    await expect.poll(() => item.evaluate((el) => el.getAnimations({ subtree: true }).length)).toBe(0);
    expect((await answer.boundingBox())!.height).toBeGreaterThan(20);

    await item.locator("summary").click();
    await expect(item).not.toHaveAttribute("open", "");
    await expect(answer).toBeHidden();
  });

  test("a page load fades in through a view transition", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "no-preference" });
    await context.addInitScript(() => {
      window.addEventListener("pagereveal", (e) => {
        (window as unknown as { __vt: boolean }).__vt = Boolean((e as PageRevealEvent).viewTransition);
      });
    });
    const page = await context.newPage();
    await page.goto("/");
    // A full document navigation, the kind @view-transition applies to. A <Link>
    // click is handled by the router inside the page and never reaches it.
    await page.evaluate(() => {
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- bypassing the router is the point here
      window.location.href = "/about";
    });
    await page.waitForURL("**/about");
    expect(await page.evaluate(() => (window as unknown as { __vt: boolean }).__vt)).toBe(true);
    await context.close();
  });

  test("the cool-down, airflow and status dot still move", async ({ page }) => {
    await page.goto("/");
    const names = await page.evaluate(() =>
      [".temp-readout", ".airflow path", ".pulse-dot"]
        .map((s) => document.querySelector(s))
        .filter((el): el is Element => el !== null)
        .map((el) => getComputedStyle(el).animationName),
    );
    expect(names.length).toBeGreaterThan(0);
    expect(names.every((n) => ["cool-down", "airflow", "pulse-dot"].includes(n))).toBe(true);
  });

  test("everything moves and settles with JavaScript switched off", async ({ browser }) => {
    const context = await browser.newContext({
      javaScriptEnabled: false,
      reducedMotion: "no-preference",
      viewport: { width: 390, height: 844 },
    });
    const page = await context.newPage();
    await page.goto("/services/ac-repair-dubai");
    const names = await page.evaluate(() => [
      ...new Set(document.getAnimations().map((a) => (a as CSSAnimation).animationName)),
    ]);
    expect(names).toEqual(expect.arrayContaining(["rise-in", "slide-in"]));

    await entranceFinished(page);
    await expect(page.locator("h1")).toHaveCSS("opacity", "1");
    const shells = await page.locator(".section > .shell").count();
    expect(shells).toBeGreaterThan(1);
    for (let i = 0; i < shells; i++) {
      await expectBandSettled(page, i, `band ${i + 1} settles without JavaScript`);
    }
    await context.close();
  });

  test("nothing scrolls sideways at 360px while it moves", async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 360, height: 740 });
    for (const path of PAGES) {
      // Measure mid-entrance, before anything has settled.
      await page.goto(path, { waitUntil: "commit" });
      // Animations only exist once the stylesheet applies, so this also rules out
      // measuring an unstyled page.
      await page.waitForFunction(
        () => (document.querySelector(".enter")?.getAnimations({ subtree: true }).length ?? 0) > 0,
      );
      expect(await horizontalOverflow(page), `${path} during entrance`).toBeLessThanOrEqual(0);

      await page.waitForLoadState("load");
      await scrollThrough(page, async () => {
        expect(await horizontalOverflow(page), `${path} while scrolling`).toBeLessThanOrEqual(0);
      });
    }
  });
});

test.describe("with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("nothing animates and every page is already settled", async ({ page }) => {
    for (const path of PAGES) {
      await page.goto(path);
      const state = await page.evaluate(() => ({
        running: document.getAnimations().map((a) => (a as CSSAnimation).animationName ?? "unnamed"),
        notSettled: [...document.querySelectorAll(".enter > *, .enter-aside, .section > .shell")]
          .map((el) => ({ o: getComputedStyle(el).opacity, t: getComputedStyle(el).transform }))
          .filter((s) => s.o !== "1" || s.t !== "none").length,
      }));
      expect(state.running, path).toEqual([]);
      expect(state.notSettled, path).toBe(0);
    }
  });

  test("scrolling, hovering and opening an answer start no motion", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await scrollThrough(page);
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);

    const card = page.locator(".card-lift").first();
    await card.scrollIntoViewIfNeeded();
    await card.hover();
    await expect(card).toHaveCSS("transform", "none");

    const item = page.locator('[aria-labelledby="faq-heading"] details').first();
    await item.scrollIntoViewIfNeeded();
    await item.locator("summary").click();
    // The site's reduced-motion rule leaves the summary's colour and the icon's turn as
    // 0.01ms transitions: instant, not motion. Nothing may last longer than 1ms.
    const longest = await item.evaluate((el) =>
      Math.max(0, ...el.getAnimations({ subtree: true }).map((a) => Number(a.effect?.getTiming().duration ?? 0))),
    );
    expect(longest).toBeLessThanOrEqual(1);
    await expect(item.locator("p")).toBeVisible();
  });

  test("a page load swaps without a view transition", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    await context.addInitScript(() => {
      window.addEventListener("pagereveal", (e) => {
        (window as unknown as { __vt: boolean }).__vt = Boolean((e as PageRevealEvent).viewTransition);
      });
    });
    const page = await context.newPage();
    await page.goto("/");
    // A full document navigation, the kind @view-transition applies to. A <Link>
    // click is handled by the router inside the page and never reaches it.
    await page.evaluate(() => {
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- bypassing the router is the point here
      window.location.href = "/about";
    });
    await page.waitForURL("**/about");
    expect(await page.evaluate(() => (window as unknown as { __vt: boolean }).__vt)).toBe(false);
    await context.close();
  });
});
