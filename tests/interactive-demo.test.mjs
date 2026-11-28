import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test, { after } from 'node:test';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import react from '@vitejs/plugin-react';

const work = JSON.parse(await readFile(new URL('../src/content/work.json', import.meta.url), 'utf8'));

test('publishes the approved interactive learning prototype separately from films', () => {
  assert.equal(work.interactiveDemo?.title, 'Hostile Fire Events');
  assert.equal(work.interactiveDemo.url, 'https://beamish-narwhal-799130.netlify.app/');
  assert.equal(work.interactiveDemo.enabled, true);
  assert.match(work.interactiveDemo.label, /prototype/i);
  assert.equal(work.elearningVideos.length, 20);
  assert.equal(work.promoVideos.length, 7);
  assert.deepEqual(work.elearningVideos.slice(-4).map(video => video.id), [
    'QYtqpC3wWi0', 'dD0TlmZ9UKU', 'aYoBSNURPIU', 'LtEX2U0DSC4',
  ]);
});

const server = await createServer({
  configFile: false,
  plugins: [react()],
  server: { middlewareMode: true, watch: null },
  logLevel: 'error',
});
after(() => server.close());
const { default: InteractiveDemo, DemoViewer } = await server.ssrLoadModule('/src/components/InteractiveDemo.tsx');

test('preview renders a real screenshot and launch controls, without loading the iframe', async () => {
  const markup = renderToStaticMarkup(createElement(InteractiveDemo, { demo: work.interactiveDemo }));
  assert.match(markup, /Hostile Fire Events/);
  assert.match(markup, /Launch demo/);
  assert.match(markup, /aria-haspopup="dialog"/);
  assert.match(markup, /Open in new tab/);
  assert.match(markup, /target="_blank" rel="noopener noreferrer"/);
  assert.match(markup, /hostile-fire-events-preview\.jpg/);
  assert.doesNotMatch(markup, /<iframe/);
  const image = await readFile(new URL(`../public${work.interactiveDemo.image}`, import.meta.url));
  assert.deepEqual([...image.subarray(0, 3)], [255, 216, 255]);
});

test('disabled, absent, or unsafe CMS demo does not render', () => {
  for (const demo of [undefined, { ...work.interactiveDemo, enabled: false },
    ...['javascript:alert(1)', 'http://example.com', 'not a url', 'https://user:password@example.com']
      .map(url => ({ ...work.interactiveDemo, url }))]) {
    assert.equal(renderToStaticMarkup(createElement(InteractiveDemo, { demo })), '');
  }
});

test('credits creative production and UI design without claiming development', () => {
  const markup = renderToStaticMarkup(createElement(InteractiveDemo, { demo: work.interactiveDemo }));
  assert.match(markup, /not software development/);
  for (const contribution of ['scripting', 'storyboards', 'narrative development', 'shot creation', 'Gen AI visuals', 'voiceover', 'video', 'UI design', 'visual effects']) {
    assert.ok(markup.includes(contribution), `Missing contribution: ${contribution}`);
  }
  assert.equal(work.interactiveDemo.highlights.length, 3);
});

test('viewer keeps its close control and external fallback alongside a sandboxed course', () => {
  const markup = renderToStaticMarkup(createElement(DemoViewer, { demo: work.interactiveDemo, onClose() {} }));
  assert.match(markup, /<dialog/);
  assert.match(markup, /aria-label="Close dialog"/);
  assert.match(markup, /title="Hostile Fire Events interactive course"/);
  assert.match(markup, /sandbox="allow-scripts allow-same-origin"/);
  assert.match(markup, /src="https:\/\/beamish-narwhal-799130.netlify.app\/"/);
  assert.match(markup, /allowFullScreen=""/);
  assert.match(markup, /Open in new tab/);
  assert.match(markup, /Loading course/);
});
