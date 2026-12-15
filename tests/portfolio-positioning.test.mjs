import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test, { after } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { createServer } from "vite";
import react from "@vitejs/plugin-react";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const home = JSON.parse(await read("src/content/home.json"));
const work = JSON.parse(await read("src/content/work.json"));

test("positions hands-on AI motion design first without an unqualified speed claim", () => {
  assert.equal(
    home.hero.highlight,
    "Senior AI-Powered Motion Graphics Designer",
  );
  assert.match(home.hero.body, /motion design/i);
  assert.match(home.hero.body, /Gen AI/);
  assert.ok(home.metrics.every((metric) => !metric.value.includes("%")));
  assert.ok(home.metrics.some((metric) => metric.value === "6+"));
});

test("makes the confirmed Thinketh contract visible without inventing dates", () => {
  const job = home.experiences.find((job) => job.company === "Thinketh Media");
  assert.equal(job.period, "2020 - 2024");
  assert.match(job.engagement || "", /contract/i);
  assert.match(job.engagement || "", /renewed annually/i);
});

test("preserves every published film and CGI gallery", () => {
  assert.equal(work.elearningVideos.length, 20);
  assert.equal(work.promoVideos.length, 7);
  assert.equal(home.cgiSection.cases[0].galleryImages.length, 5);
  assert.equal(home.cgiSection.cases[2].galleryImages.length, 5);
  assert.equal(home.cgiSection.cases[1].galleryImages, undefined);
  assert.match(work.interactiveDemo.description, /not software development/);
  assert.ok(
    home.awardsSection.awards.every((award) =>
      award.url.startsWith("https://www.tellyawards.com/"),
    ),
  );
});

const server = await createServer({
  configFile: false,
  plugins: [react()],
  optimizeDeps: { noDiscovery: true, include: [] },
  server: { middlewareMode: true, watch: null, hmr: false },
  logLevel: "error",
});
after(() => server.close());
const { default: Home } = await server.ssrLoadModule("/src/pages/Home.tsx");

test("home exposes projects, credits, capabilities and primary actions without autoplay", () => {
  const markup = renderToStaticMarkup(
    createElement(MemoryRouter, null, createElement(Home)),
  );
  assert.match(markup, /Senior AI-Powered Motion Graphics Designer/);
  assert.match(markup, /Hostile Fire Events/);
  assert.match(markup, /not software development/);
  assert.match(markup, /My contribution/);
  assert.match(markup, /id="capabilities"/);
  assert.match(markup, /id="awards"/);
  assert.match(markup, /Download resume/);
  assert.match(
    markup,
    /<a[^>]+download=""[^>]+href="\/uploads\/mufaddal-kachwala-resume.pdf"/,
  );
  assert.match(markup, /\/home\/img\/portrait.jpg/);
  assert.doesNotMatch(markup, /<iframe/);
  assert.equal((markup.match(/<h1[ >]/g) || []).length, 1);
});

test("home and library share routing, with recovery handling intact", async () => {
  const app = await read("src/App.tsx");
  assert.match(app, /path="\/" element={<Home\s*\/?>}/);
  assert.doesNotMatch(app, /window\.location\.assign/);
  const html = await read("index.html");
  assert.match(html, /recovery_token=/);
  assert.match(html, /\/admin\/cms.html/);
});
