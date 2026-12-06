// Checks the built home page in a browser: before a visitor scrolls, the opening fills the
// window, its headline and links are in sight, and nothing of the first product's slab (not
// even the seam along its round edge) is. Run `node build.mjs` first.
//
//   node test/fold.mjs                 needs the package "playwright" with Chromium
//   PLAYWRIGHT=<path to a playwright package> node test/fold.mjs
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const dist = path.resolve(process.env.DIST_DIR || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist'));

/** Windows from a phone to a large screen, wide and tall ones, and a very short one */
const WINDOWS = [[360, 560], [360, 640], [390, 844], [844, 390], [768, 1024], [1024, 768], [1280, 1024], [1366, 768], [1440, 900], [1920, 600], [1920, 1080], [1080, 1920], [2560, 950], [2560, 1440]];
const PAGES = ['/', '/de/'];

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.woff2': 'font/woff2', '.ico': 'image/x-icon' };
const server = http.createServer((req, res) => {
	let p = decodeURIComponent(req.url.split('?')[0]);
	if (p.endsWith('/')) p += 'index.html';
	fs.readFile(path.join(dist, p), (err, data) => {
		if (err) { res.writeHead(404); return res.end('not found'); }
		res.writeHead(200, { 'content-type': TYPES[path.extname(p)] || 'application/octet-stream' });
		res.end(data);
	});
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch();
const problems = [];
for (const [width, height] of WINDOWS) {
	for (const page of PAGES) {
		const tab = await browser.newPage({ viewport: { width, height } });
		await tab.goto(base + page, { waitUntil: 'networkidle' });
		const seen = await tab.evaluate(() => {
			const opening = document.querySelector('.layer-open');
			const next = opening.nextElementSibling;
			// The seam is drawn above the slab's own top edge
			const seam = parseFloat(getComputedStyle(next, '::before').borderTopWidth) || 0;
			return {
				nextTop: next.getBoundingClientRect().top - seam,
				openingBottom: opening.getBoundingClientRect().bottom,
				linksBottom: opening.querySelector('.actions').getBoundingClientRect().bottom,
				headlineTop: opening.querySelector('h1').getBoundingClientRect().top,
				headerBottom: document.querySelector('header').getBoundingClientRect().bottom,
				window: window.innerHeight
			};
		});
		if (seen.nextTop < seen.window - 0.5) problems.push(`${width} x ${height} ${page}: the next slab starts ${Math.round(seen.window - seen.nextTop)} px above the window's lower edge`);
		if (seen.openingBottom < seen.window - 0.5) problems.push(`${width} x ${height} ${page}: the opening ends ${Math.round(seen.window - seen.openingBottom)} px above the window's lower edge`);
		// A window under 520 px high is too low for the whole opening; there the links may follow below
		if (height >= 520 && seen.linksBottom > seen.window + 0.5) problems.push(`${width} x ${height} ${page}: the opening's links end ${Math.round(seen.linksBottom - seen.window)} px below the window's lower edge`);
		if (seen.headlineTop < seen.headerBottom - 0.5) problems.push(`${width} x ${height} ${page}: the headline starts ${Math.round(seen.headerBottom - seen.headlineTop)} px under the header`);
		await tab.close();
	}
}
await browser.close();
server.close();
if (problems.length) {
	console.error(`The first window shows more than the opening:\n` + problems.map((x) => `  - ${x}`).join('\n'));
	process.exit(1);
}
console.log(`The opening fills the first window in ${WINDOWS.length} window sizes on ${PAGES.length} pages`);
