import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require(process.argv[3] || "playwright");
const base = process.argv[2] || "http://127.0.0.1:5174";
const output = resolve(process.argv[4] || "../portfolio-checks");
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const report = { layouts: [], checks: [], errors };

async function checkLayout(label, width, height, path = "/") {
  await page.setViewportSize({ width, height });
  await page.goto(base + path, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: resolve(output, `${label}-viewport.jpg`),
    type: "jpeg",
    quality: 85,
  });
  const topMedia = await page
    .locator(".film-image, .demo-preview")
    .first()
    .evaluate((element) => element.getBoundingClientRect().top);
  assert.ok(
    topMedia < height - 50,
    `${label}: work starts too far down at ${topMedia}`,
  );
  const homeLink = page.getByRole("link", { name: "Go to homepage" });
  assert.ok(await homeLink.isVisible());
  assert.ok(
    await homeLink.evaluate((link) => !!link.closest("header")),
    "Home should not float over the work",
  );
  // Scroll to each content image so native lazy loading is exercised. Marquee
  // logos move continuously, so load that strip as a group instead.
  for (const image of await page
    .locator("img:visible:not(.logo-marquee img)")
    .all()) {
    await image.scrollIntoViewIfNeeded();
    await image.evaluate((element) => element.decode());
  }
  if (await page.locator(".clients-section").count()) {
    await page.locator(".clients-section").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
  }
  await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
  const layout = await page.evaluate(() => ({
    width: innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    title: document.querySelector("h1")?.textContent,
    headerHeight: document.querySelector("header")?.getBoundingClientRect()
      .height,
    iframes: document.querySelectorAll("iframe").length,
  }));
  assert.ok(
    layout.scrollWidth <= width + 1,
    `${label}: horizontal overflow ${layout.scrollWidth}/${width}`,
  );
  assert.equal(
    layout.iframes,
    0,
    `${label}: media should load only after activation`,
  );
  await page.screenshot({
    path: resolve(output, `${label}.jpg`),
    fullPage: true,
    type: "jpeg",
    quality: 80,
  });
  report.layouts.push({ label, topMedia, ...layout });
}

try {
  for (const [name, width, height] of [
    ["desktop", 1440, 1000],
    ["laptop", 1280, 720],
    ["tablet", 768, 1024],
    ["phone", 390, 844],
    ["small-phone", 320, 780],
  ]) {
    await checkLayout(name, width, height);
  }
  await page
    .getByRole("button", { name: "Open navigation", exact: true })
    .click();
  assert.equal(
    await page.evaluate(() => document.activeElement?.textContent),
    "Work",
  );
  await page.getByRole("link", { name: "Skills", exact: true }).click();
  assert.ok(page.url().endsWith("#capabilities"));
  assert.equal(
    await page
      .getByRole("button", { name: "Open navigation", exact: true })
      .getAttribute("aria-expanded"),
    "false",
  );
  await page
    .getByRole("button", { name: "Open navigation", exact: true })
    .click();
  await page.keyboard.press("Escape");
  assert.equal(
    await page.evaluate(() =>
      document.activeElement?.getAttribute("aria-label"),
    ),
    "Open navigation",
  );
  assert.equal(
    await page
      .getByRole("button", { name: "Open navigation", exact: true })
      .getAttribute("aria-expanded"),
    "false",
  );
  report.checks.push("Mobile navigation, anchor and Escape dismissal");

  await page.getByRole("link", { name: "Go to homepage", exact: true }).click();
  await page.waitForFunction(() => scrollY < 5);
  await page
    .getByRole("button", {
      name: "Play TB365 product motion film",
      exact: true,
    })
    .click();
  await page.getByRole("dialog").waitFor();
  assert.match(
    await page.locator(".video-embed iframe").getAttribute("src"),
    /_0aeCMkb_dk/,
  );
  assert.match(
    await page
      .getByRole("link", { name: "Watch on YouTube" })
      .getAttribute("href"),
    /_0aeCMkb_dk/,
  );
  await page.getByRole("button", { name: "Next film", exact: true }).click();
  assert.match(
    await page.locator(".video-embed iframe").getAttribute("src"),
    /Aly-VuR2HVo/,
  );
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("iframe").count(), 0);
  assert.match(
    await page.evaluate(() =>
      document.activeElement?.getAttribute("aria-label"),
    ),
    /Play TB365/,
  );
  report.checks.push(
    "Video dialog, next film, YouTube fallback, Escape and restored focus",
  );

  await page.getByRole("button", { name: "Launch demo", exact: true }).click();
  const demo = page.locator(".demo-frame");
  await demo.waitFor();
  assert.equal(
    await demo.getAttribute("src"),
    "https://beamish-narwhal-799130.netlify.app/",
  );
  assert.ok(
    await page
      .getByRole("dialog")
      .getByRole("link", { name: "Open in new tab" })
      .isVisible(),
  );
  await page.screenshot({
    path: resolve(output, "demo-phone.jpg"),
    type: "jpeg",
    quality: 85,
  });
  await page.getByRole("button", { name: "Close dialog", exact: true }).click();
  assert.equal(await page.locator("iframe").count(), 0);
  report.checks.push("Demo launch, external fallback and iframe cleanup");

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(base + "/#cgi");
  await page.locator(".cgi-project").first().locator("summary").click();
  assert.equal(
    await page
      .locator(".cgi-project")
      .first()
      .locator(".image-gallery img")
      .count(),
    5,
  );
  await page
    .locator(".cgi-project")
    .first()
    .locator(".image-gallery button")
    .first()
    .click();
  const enlargedImage = page.getByRole("dialog").locator("img");
  await enlargedImage.evaluate((image) => image.decode());
  assert.ok(await enlargedImage.isVisible());
  await page.keyboard.press("Escape");
  await page.screenshot({
    path: resolve(output, "cgi-expanded.jpg"),
    type: "jpeg",
    quality: 85,
  });
  report.checks.push("CGI expansion and five-image gallery with lightbox");

  await page
    .getByRole("button", { name: "Pause ambient motion", exact: true })
    .click();
  assert.equal(
    await page.locator("html").getAttribute("data-motion"),
    "paused",
  );
  await page.reload();
  assert.equal(
    await page.locator("html").getAttribute("data-motion"),
    "paused",
  );
  report.checks.push("Motion pause preference persists");
  await page.emulateMedia({ reducedMotion: "reduce" });
  assert.equal(
    await page
      .locator("body")
      .evaluate((element) => getComputedStyle(element).animationName),
    "none",
  );
  report.checks.push("Reduced motion disables ambient animation");

  await checkLayout("work-desktop", 1440, 1000, "/work");
  await checkLayout("work-phone", 390, 844, "/work");
  await page
    .getByRole("searchbox", { name: "Search AI learning videos" })
    .fill("Professional Communication");
  assert.equal(await page.locator("#learning .film-card").count(), 1);
  await page
    .getByRole("searchbox", { name: "Search AI learning videos" })
    .fill("not-a-project");
  assert.ok(
    await page.getByRole("heading", { name: "No films found" }).isVisible(),
  );
  await page.getByRole("button", { name: "Clear filters" }).click();
  assert.equal(await page.locator("#learning .film-card").count(), 20);
  await page.getByRole("button", { name: "Course Intro", exact: true }).click();
  assert.equal(await page.locator("#learning .film-card").count(), 2);
  assert.equal(await page.locator("#broadcast .film-card").count(), 7);
  report.checks.push(
    "Library search, empty state, category filter and original video counts",
  );

  const resume = await page.request.get(
    base + "/uploads/mufaddal-kachwala-resume.pdf",
  );
  assert.equal(resume.status(), 200);
  assert.equal((await resume.body()).subarray(0, 4).toString(), "%PDF");
  report.checks.push("Resume is a downloadable PDF");
  await page.goto(base + "/");
  await page.locator("#about").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1500);
  const broken = await page
    .locator("img")
    .evaluateAll((images) =>
      images
        .filter((image) => image.complete && image.naturalWidth === 0)
        .map((image) => image.src),
    );
  report.brokenImages = broken;
  assert.deepEqual(broken, []);
  assert.deepEqual(errors, []);
  console.log(JSON.stringify(report, null, 2));
} finally {
  await writeFile(
    resolve(output, "report.json"),
    JSON.stringify(report, null, 2),
  );
  await browser.close();
}
