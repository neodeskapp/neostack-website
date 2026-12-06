// Builds neostack.systems into dist/: every page in every language, the styles under a
// hashed name, and public/ as it is. Node alone runs it, there is nothing to install.
//
//   node build.mjs                       for https://neostack.systems
//   SITE_URL=https://beta.neostack.systems node build.mjs
//   DIST_DIR=/tmp/site node build.mjs    writes there instead of dist/
//
// The build ends with the checks in check.mjs and stops when one fails.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { COMPANY, LINKS, TEXT } from './src/text.mjs';
import { check } from './check.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SITE_URL = (process.env.SITE_URL || 'https://neostack.systems').replace(/\/$/, '');
const DIST = path.resolve(process.env.DIST_DIR || path.join(ROOT, 'dist'));
/** A build for another host than the real one stays out of search engines */
const INDEXED = SITE_URL === 'https://neostack.systems';

/** The languages: the first is the one without a prefix */
const LANGS = [
	{ code: 'en', prefix: '' },
	{ code: 'de', prefix: '/de' }
];
/** The pages after the home page, in the order of the sitemap */
const PAGES = ['support', 'company', 'imprint', 'privacy'];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const read = (...p) => fs.readFileSync(path.join(ROOT, ...p), 'utf8');
const icons = JSON.parse(read('src', 'icons.json'));
const wordmark = JSON.parse(read('src', 'wordmark.json'));
const glyph = ({ d, size }) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="${d}"></path></svg>`;

/** A page's address in a language: href('de', 'support') is /de/support/ */
const href = (lang, page = '') => `${LANGS.find((l) => l.code === lang).prefix}/${page ? `${page}/` : ''}`;

// ---------------------------------------------------------------- the marks as large shapes

/** NeoStack: the two slabs, as neodeskapp/branding draws them */
const LAYERS =
	'<svg class="deco" viewBox="10 10 44 44" aria-hidden="true" focusable="false">' +
	'<path class="sq" d="M23.584 27.261A11.901 7.855 0 0 1 40.416 27.261L50.514 33.926A11.901 7.855 0 0 1 50.514 45.034L40.416 51.699A11.901 7.855 0 0 1 23.584 51.699L13.486 45.034A11.901 7.855 0 0 1 13.486 33.926Z"/>' +
	'<path class="ci" d="M23.584 12.301A11.901 7.855 0 0 1 40.416 12.301L50.514 18.966A11.901 7.855 0 0 1 50.514 30.074L40.416 36.739A11.901 7.855 0 0 1 23.584 36.739L13.486 30.074A11.901 7.855 0 0 1 13.486 18.966Z"/>' +
	'<path class="ov" d="M16.404 32L23.584 27.261A11.901 7.855 0 0 1 40.416 27.261L47.596 32L40.416 36.739A11.901 7.855 0 0 1 23.584 36.739Z"/></svg>';
/** NeoDesk: the square, the circle and what they share */
const DESK =
	'<svg class="deco" viewBox="10 10 44 44" aria-hidden="true" focusable="false"><defs><clipPath id="desk-c"><circle cx="38" cy="26" r="16"/></clipPath></defs>' +
	'<rect class="sq" x="10" y="22" width="32" height="32" rx="10"/><circle class="ci" cx="38" cy="26" r="16"/>' +
	'<rect class="ov" x="10" y="22" width="32" height="32" rx="10" clip-path="url(#desk-c)"/></svg>';
/** NeoPBX: its circle and square, without the receiver */
const PBX =
	'<svg class="deco" viewBox="10 10 44 44" aria-hidden="true" focusable="false"><defs><clipPath id="pbx-c"><circle cx="35" cy="29" r="19"/></clipPath></defs>' +
	'<rect class="sq" x="10" y="31" width="23" height="23" rx="7.1875"/><circle class="ci" cx="35" cy="29" r="19"/>' +
	'<rect class="ov" x="10" y="31" width="23" height="23" rx="7.1875" clip-path="url(#pbx-c)"/></svg>';
/** Bulwark: its shield, the four parts of the project's own drawing */
const SHIELD =
	'<svg class="deco" viewBox="0 0 1000 1000" aria-hidden="true" focusable="false"><g class="bw-fill">' +
	'<path d="M483.028 563.647L63.713 187.183C59.029 182.978 55.226 174.454 55.226 168.159L55.226 122.542C55.226 116.247 60.206 109.988 66.339 108.573L215.181 74.225C221.314 72.809 226.293 76.77 226.293 83.065L226.293 176.92L352.034 147.895C358.167 146.479 363.147 140.219 363.147 133.925L363.147 51.483C363.147 45.189 368.126 38.93 374.259 37.514L488.888 11.061C495.021 9.646 504.979 9.646 511.112 11.061L625.741 37.514C631.874 38.93 636.853 45.189 636.853 51.483L636.853 133.925C636.853 140.219 641.833 146.479 647.966 147.895L773.707 176.92L773.707 83.065C773.707 76.77 778.686 72.809 784.819 74.225L933.661 108.573C939.794 109.988 944.774 116.247 944.774 122.542L944.774 168.159C944.774 174.454 940.971 182.978 936.287 187.183L516.972 563.647C507.605 572.056 492.395 572.056 483.028 563.647Z"/>' +
	'<path d="M944.774 332.832L944.774 396.969C944.774 403.263 941.16 411.987 936.709 416.437L884.411 468.736C879.96 473.186 876.347 481.91 876.347 488.204L876.347 682.08C876.345 718.462 866.664 750.017 847.953 778.668L658.833 589.547L944.774 332.832Z"/>' +
	'<path d="M55.226 332.832L55.226 385.564C55.226 398.153 62.453 415.6 71.355 424.501L107.525 460.671C116.426 469.573 123.653 487.02 123.653 499.609L123.653 682.08C123.655 718.462 133.336 750.017 152.047 778.668L341.167 589.547L55.226 332.832Z"/>' +
	'<path d="M765.645 857.641C701.996 901.327 612.26 941.932 500 990Q500 990 500 990C387.74 941.932 298.004 901.327 234.355 857.641L427.917 664.079C435.604 668.703 443.74 672.579 452.215 675.636C467.543 681.179 483.703 684.007 500 683.996C516.297 684.007 532.457 681.179 547.785 675.636C556.261 672.579 564.396 668.703 572.083 664.079L765.645 857.641Z"/></g></svg>';

// ---------------------------------------------------------------- parts of a page

/** A screenshot in the visitor's colour scheme, in two sizes: w and h are the larger file's */
function shot(name, w, h, alt, sizes, eager = false) {
	const set = (mode) => `/img/shot-${name}-${mode}-half.webp ${w / 2}w, /img/shot-${name}-${mode}.webp ${w}w`;
	return (
		`<picture><source media="(prefers-color-scheme: light)" type="image/webp" srcset="${set('light')}" sizes="${sizes}">` +
		`<img class="shot" src="/img/shot-${name}-dark.webp" srcset="${set('dark')}" sizes="${sizes}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"></picture>`
	);
}

/** A logo for the dark and for the light scheme */
const logo = (file, alt, cls, w, h) =>
	`<img class="${cls} only-dark" src="/img/${file}-on-dark.svg" width="${w}" height="${h}" alt="${esc(alt)}">` +
	`<img class="${cls} only-light" src="/img/${file}-on-light.svg" width="${w}" height="${h}" alt="${esc(alt)}">`;

function header(lang, page) {
	const t = TEXT[lang];
	const other = LANGS.find((l) => l.code !== lang).code;
	const current = (p) => (p === page ? ' aria-current="page"' : '');
	const entries =
		`<a href="${href(lang)}#products">${esc(t.nav.products)}</a>` +
		`<a href="${href(lang, 'support')}"${current('support')}>${esc(t.nav.support)}</a>` +
		`<a href="${href(lang, 'company')}"${current('company')}>${esc(t.nav.company)}</a>`;
	const github = (cls) => `<a class="${cls}" href="${LINKS.github}">${glyph(icons.GITHUB_ICON)}<span>${esc(t.nav.github)}</span></a>`;
	const language = `<a class="top-lang" href="${href(other, page === '404' ? '' : page)}" lang="${other}" hreflang="${other}">${glyph(icons.LANGUAGE_ICON)}<span>${esc(TEXT[other].name)}</span></a>`;
	return (
		`<a class="skip" href="#main">${esc(t.skip)}</a>\n` +
		`<header class="top">\n` +
		`  <a class="logo" href="${href(lang)}">${logo('neostack-logo', 'NeoStack', '', 124, 28)}</a>\n` +
		`  <nav class="top-nav" aria-label="${esc(t.menu)}">${entries}${github('top-github')}${language}</nav>\n` +
		`  <details class="top-menu"><summary>${esc(t.menu)}</summary><nav class="top-menu-panel" aria-label="${esc(t.menu)}">${entries}${github('')}${language}</nav></details>\n` +
		`</header>`
	);
}

function footer(lang) {
	const t = TEXT[lang];
	const f = t.footer;
	const group = (label, links) =>
		`<div class="foot-group"><p class="foot-label">${esc(label)}</p><ul>${links.map(([to, text]) => `<li><a href="${to}">${esc(text)}</a></li>`).join('')}</ul></div>`;
	return (
		`<footer class="foot">\n  <div class="foot-top">\n` +
		`    <div class="foot-about"><p>${esc(f.about)}</p><p>${esc(f.made)}</p></div>\n` +
		`    <nav class="foot-nav" aria-label="${esc(f.products)}">` +
		group(f.products, [[LINKS.neodesk, 'NeoDesk'], [LINKS.neopbx, 'NeoPBX'], [LINKS.bulwark, 'Bulwark']]) +
		group(f.company, [[href(lang, 'company'), f.about_page], [href(lang, 'support'), f.support], [LINKS.github, 'GitHub'], [LINKS.branding, f.logos]]) +
		group(f.legal, [[href(lang, 'imprint'), f.imprint], [href(lang, 'privacy'), f.privacy]]) +
		`</nav>\n  </div>\n` +
		`  <svg class="wordmark" viewBox="${wordmark.viewBox}" aria-hidden="true" focusable="false"><path d="${wordmark.d}"/></svg>\n` +
		`</footer>`
	);
}

function document(lang, page, { title, description }, main, css) {
	const address = page === '404' ? null : SITE_URL + href(lang, page);
	const alternates = address
		? LANGS.map((l) => `<link rel="alternate" hreflang="${l.code}" href="${SITE_URL}${href(l.code, page)}">`).join('\n') +
			`\n<link rel="alternate" hreflang="x-default" href="${SITE_URL}${href('en', page)}">`
		: '';
	const robots = !INDEXED || !address ? '<meta name="robots" content="noindex">\n' : '';
	const social = address
		? `<meta property="og:type" content="website">\n<meta property="og:site_name" content="NeoStack">\n<meta property="og:title" content="${esc(title)}">\n` +
			`<meta property="og:description" content="${esc(description)}">\n<meta property="og:url" content="${address}">\n` +
			`<meta property="og:image" content="${SITE_URL}/img/og.png">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n` +
			`<meta name="twitter:card" content="summary_large_image">`
		: '';
	return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="color-scheme" content="dark light">
${robots}${address ? `<link rel="canonical" href="${address}">\n` : ''}${alternates}
${social}
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preload" href="/fonts/FunnelDisplay-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/IBMPlexSans-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${css}">
</head>
<body>
${header(lang, page)}
<main id="main" class="page">
${main}
</main>
${footer(lang)}
</body>
</html>
`;
}

// ---------------------------------------------------------------- the pages

function product(t, id, logoHtml, figure, primary, secondary) {
	return `<section class="row" id="${id}">
  <div class="copy">
    ${logoHtml}
    <h2 class="display">${t.h2}</h2>
    <p class="lead">${esc(t.lead)}</p>
    <ul class="facts">${t.facts.map(([term, text]) => `<li><b>${esc(term)}:</b> ${esc(text)}</li>`).join('')}</ul>
    <p class="actions"><a class="link-strong" href="${primary}">${esc(t.site)}</a><a class="link-strong" href="${secondary}">${esc(t.more)}</a></p>
  </div>
  <figure class="fig">${figure}</figure>
</section>`;
}

function home(lang) {
	const t = TEXT[lang].home;
	const scene = '(min-width: 900px) 50vw, 100vw';
	const pile = '(min-width: 900px) 38vw, 68vw';
	return `<section class="row hero">
  <div class="copy">
    <h1>${t.h1}</h1>
    <p class="lead">${esc(t.lead)}</p>
    <p class="actions"><a class="btn" href="#products">${esc(t.toProducts)}</a><a class="link-strong" href="${href(lang, 'support')}">${esc(t.toSupport)}</a></p>
  </div>
  <figure class="fig pile">${LAYERS}
    ${shot('bulwark', 1600, 900, t.pileAlt.bulwark, pile, true)}
    ${shot('neopbx', 1280, 800, t.pileAlt.neopbx, pile, true)}
    ${shot('neodesk', 1600, 907, t.pileAlt.neodesk, pile, true)}
  </figure>
</section>
<div id="products">
${product(t.neodesk, 'neodesk', logo('neodesk-logo', 'NeoDesk', 'product-logo', 169, 40), DESK.replace('class="deco"', 'class="deco" style="--x:34%;--w:74%;--dy:-4%"') + shot('neodesk', 1600, 907, t.neodesk.alt, scene), LINKS.neodesk, LINKS.neodeskDocs)}
${product(t.neopbx, 'neopbx', logo('neopbx-logo', 'NeoPBX', 'product-logo', 156, 40), PBX.replace('class="deco"', 'class="deco" style="--x:30%;--w:78%;--dy:-2%"') + shot('neopbx', 1280, 800, t.neopbx.alt, scene), LINKS.neopbxRepo, LINKS.neopbx)}
${product(t.bulwark, 'bulwark', logo('bulwark-logo', 'Bulwark', 'product-logo', 220, 40), SHIELD.replace('class="deco"', 'class="deco" style="--x:28%;--w:80%;--dy:2%"') + shot('bulwark', 1600, 900, t.bulwark.alt, scene), LINKS.bulwark, LINKS.bulwarkDemo)}
</div>
<section class="row shared" id="shared">
  <h2 class="display">${t.shared.h2}</h2>
  <dl>${t.shared.rows.map(([term, text]) => `<div><dt>${esc(term)}</dt><dd>${esc(text)}</dd></div>`).join('')}</dl>
</section>
<section class="row closing">
  <div class="copy">
    <h2 class="display">${t.support.h2}</h2>
    <p class="lead">${esc(t.support.lead)}</p>
    <p class="body">${esc(t.support.body)}</p>
    <p class="actions"><a class="link-strong" href="${href(lang, 'support')}">${esc(t.support.link)}</a></p>
  </div>
</section>`;
}

/** A text page: its heading, its lead and its sections */
function textPage(lang, page) {
	const t = TEXT[lang][page];
	const country = (name) =>
		`<address>${esc(COMPANY.name)}<br>${esc(COMPANY.street)}<br>${esc(COMPANY.city)}<br>${esc(name)}</address>`;
	const fill = (html) =>
		html
			.replace(/\{\{address:([^}]+)\}\}/g, (_, name) => country(name))
			.replace(/\{\{(support|company|imprint|privacy)\}\}/g, (_, p) => href(lang, p));
	const sections = t.main
		.map(([id, heading, parts]) => `  <h2 id="${id}">${esc(heading)}</h2>\n${parts.map((x) => `  ${fill(x)}`).join('\n')}`)
		.join('\n');
	return `<article class="text">\n  <h1 class="display">${esc(t.h1)}</h1>\n  <p class="lead">${esc(t.lead)}</p>\n${sections}\n</article>`;
}

function notFound(lang) {
	const t = TEXT[lang].notFound;
	return `<article class="text">\n  <h1 class="display">${esc(t.h1)}</h1>\n  <p class="lead">${esc(t.lead)}</p>\n  <p><a class="link-strong" href="${href(lang)}">${esc(t.home)}</a></p>\n</article>`;
}

// ---------------------------------------------------------------- writing dist/

function write(file, content) {
	const target = path.join(DIST, file);
	fs.mkdirSync(path.dirname(target), { recursive: true });
	fs.writeFileSync(target, content);
}

// Empty the folder instead of removing it: a local web server may be serving from it
fs.mkdirSync(DIST, { recursive: true });
for (const entry of fs.readdirSync(DIST)) fs.rmSync(path.join(DIST, entry), { recursive: true, force: true });
fs.cpSync(path.join(ROOT, 'public'), DIST, { recursive: true });
fs.copyFileSync(path.join(ROOT, 'public', 'img', 'favicon.ico'), path.join(DIST, 'favicon.ico'));

const styles = read('src', 'site.css');
const css = `/assets/site.${crypto.createHash('sha256').update(styles).digest('hex').slice(0, 10)}.css`;
write(css, styles);

const addresses = [];
for (const { code } of LANGS) {
	write(path.join(href(code), 'index.html'), document(code, '', TEXT[code].home, home(code), css));
	addresses.push(href(code));
	for (const page of PAGES) {
		write(path.join(href(code, page), 'index.html'), document(code, page, TEXT[code][page], textPage(code, page), css));
		addresses.push(href(code, page));
	}
}
// nginx answers a missing page with /404.html; it is English, as the address tells no language
write('404.html', document('en', '404', TEXT.en.notFound, notFound('en'), css));

write('robots.txt', INDEXED ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
if (INDEXED) {
	write(
		'sitemap.xml',
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
			addresses.map((x) => `  <url><loc>${SITE_URL}${x}</loc></url>`).join('\n') +
			`\n</urlset>\n`
	);
}

const problems = check({ dist: DIST, langs: LANGS.map((l) => l.code), text: TEXT, pages: ['', ...PAGES], href });
if (problems.length) {
	console.error(`The build has ${problems.length} problem${problems.length === 1 ? '' : 's'}:\n` + problems.map((x) => `  - ${x}`).join('\n'));
	process.exit(1);
}
console.log(`Built ${addresses.length} pages for ${SITE_URL} into ${DIST}`);
