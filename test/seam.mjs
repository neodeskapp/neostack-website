// Checks the built home page in a browser: along a slab's round top edge there is the slab
// below, then the seam in the page colour, then the slab itself. Nothing of the slab below
// may show again between the seam and the slab, which it did as a hairline when the two only
// met. Run `node build.mjs` first.
//
//   node test/seam.mjs                 needs the package "playwright" with Chromium
//   PLAYWRIGHT=<path to a playwright package> node test/seam.mjs
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT || 'playwright');
const dist = path.resolve(process.env.DIST_DIR || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist'));

/** A hairline shows or hides with the display's scaling and with where the page is scrolled to */
const SCALES = [1, 1.25, 1.5, 2];
const OFFSETS = [0, 0.4];
const WINDOWS = [[1600, 1000], [390, 844]];
const SCHEMES = ['dark', 'light'];
/** How far a pixel may be from the colours between seam and slab, as a distance in RGB */
const LIMIT = 10;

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
let edges = 0;
for (const [width, height] of WINDOWS) {
	for (const scale of SCALES) {
		for (const colorScheme of SCHEMES) {
			const tab = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: scale, colorScheme });
			await tab.goto(base + '/', { waitUntil: 'networkidle' });
			// Only the slabs and their seams count, so what stands on the slabs is taken out
			await tab.addStyleTag({ content: '.layer > * { visibility: hidden !important; }' });
			const count = await tab.evaluate(() => document.querySelectorAll('.layer + .layer').length);
			if (!count) problems.push(`${width} x ${height}: no slab with a seam found`);
			for (let i = 0; i < count; i++) {
				for (const offset of OFFSETS) {
					const edge = await tab.evaluate(([i, offset]) => {
						const slab = document.querySelectorAll('.layer + .layer')[i];
						window.scrollTo(0, 0);
						window.scrollTo(0, slab.getBoundingClientRect().top - 300 - offset);
						const shows = (color) => !/, 0\)$/.test(color) && color !== 'transparent';
						const css = getComputedStyle(slab);
						const before = getComputedStyle(slab, '::before');
						const after = getComputedStyle(slab, '::after');
						return {
							name: slab.className,
							top: slab.getBoundingClientRect().top,
							round: parseFloat(css.borderTopLeftRadius),
							seam: -parseFloat(before.top),
							// Whichever way the two are drawn: as a background or as a line around it
							seamColor: shows(before.backgroundColor) ? before.backgroundColor : before.borderTopColor,
							slabColor: shows(css.backgroundColor) ? css.backgroundColor : after.backgroundColor
						};
					}, [i, offset]);
					// The left corner: from above the seam down to where the edge runs straight, cut on
					// whole pixels of the display
					const clip = { x: 0, y: Math.floor((edge.top - edge.seam - 4) * scale) / scale, width: Math.ceil(edge.round + edge.seam + 8), height: Math.ceil(edge.round + edge.seam + 8) };
					const shot = await tab.screenshot({ clip });
					const worst = await tab.evaluate(async ([data, seamColor, slabColor]) => {
						const img = new Image();
						img.src = 'data:image/png;base64,' + data;
						await img.decode();
						const canvas = document.createElement('canvas');
						canvas.width = img.width;
						canvas.height = img.height;
						const ctx = canvas.getContext('2d');
						ctx.drawImage(img, 0, 0);
						const px = ctx.getImageData(0, 0, img.width, img.height).data;
						const rgb = (c) => c.match(/[\d.]+/g).slice(0, 3).map(Number);
						const a = rgb(seamColor);
						const b = rgb(slabColor);
						// Distance of a colour from the line between the seam's and the slab's colour
						const off = (c) => {
							const ab = b.map((v, k) => v - a[k]);
							const len = ab.reduce((s, v) => s + v * v, 0);
							const t = len ? Math.min(1, Math.max(0, c.reduce((s, v, k) => s + (v - a[k]) * ab[k], 0) / len)) : 0;
							return Math.hypot(...c.map((v, k) => v - (a[k] + ab[k] * t)));
						};
						let worst = { off: 0 };
						let reached = 0;
						for (let x = 0; x < img.width; x++) {
							let inSeam = false;
							for (let y = 0; y < img.height; y++) {
								const c = [px[(y * img.width + x) * 4], px[(y * img.width + x) * 4 + 1], px[(y * img.width + x) * 4 + 2]];
								if (!inSeam) {
									// The column has reached the seam once a pixel has exactly its colour
									if (Math.hypot(...c.map((v, k) => v - a[k])) < 2) { inSeam = true; reached++; }
									continue;
								}
								const d = off(c);
								if (d > worst.off) worst = { off: d, x, y, color: c };
							}
						}
						return { ...worst, reached, columns: img.width };
					}, [shot.toString('base64'), edge.seamColor, edge.slabColor]);
					edges++;
					const where = `${width} x ${height}, scale ${scale}, ${colorScheme}, ${edge.name}, scrolled ${offset}`;
					if (worst.reached < worst.columns * 0.9) problems.push(`${where}: the seam was found in ${worst.reached} of ${worst.columns} pixel columns only`);
					if (worst.off > LIMIT) problems.push(`${where}: below the seam a pixel has the colour rgb(${worst.color.join(', ')}), which is ${Math.round(worst.off)} away from the seam's and the slab's colours`);
				}
			}
			await tab.close();
		}
	}
}
await browser.close();
server.close();
if (problems.length) {
	console.error(`Something shows between a seam and its slab:\n` + problems.map((x) => `  - ${x}`).join('\n'));
	process.exit(1);
}
console.log(`Nothing shows between seam and slab on ${edges} edges`);
