// What the build checks before it calls a site done. check() returns the problems as
// sentences; the build prints them and stops when there are any.
import fs from 'node:fs';
import path from 'node:path';

/** The keys of a value, with their shape, so two languages can be compared */
function shape(value, at = '') {
	if (Array.isArray(value)) return value.flatMap((x, i) => shape(x, `${at}[${i}]`));
	if (value && typeof value === 'object') return Object.keys(value).flatMap((k) => shape(value[k], at ? `${at}.${k}` : k));
	return [at];
}

function files(dir, base = dir) {
	return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
		const full = path.join(dir, e.name);
		return e.isDirectory() ? files(full, base) : [path.relative(base, full).split(path.sep).join('/')];
	});
}

/** The addresses of this site a page points to: links, images, styles, fonts */
function localAddresses(html) {
	const found = [];
	for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) found.push(m[1]);
	for (const m of html.matchAll(/\ssrcset="([^"]*)"/g)) for (const part of m[1].split(',')) found.push(part.trim().split(/\s+/)[0]);
	return found.filter((x) => x.startsWith('/'));
}

export function check({ dist, langs, text, pages, href }) {
	const problems = [];
	const built = new Set(files(dist));
	const has = (address) => {
		const clean = address.split('#')[0].split('?')[0];
		return built.has(clean.endsWith('/') ? `${clean.slice(1)}index.html` : clean.slice(1));
	};

	// Every language says the same things
	const first = shape(text[langs[0]]).join('\n');
	for (const lang of langs.slice(1)) {
		const own = shape(text[lang]);
		const want = new Set(first.split('\n'));
		for (const key of own) if (!want.has(key)) problems.push(`text.mjs: ${lang} has "${key}", ${langs[0]} doesn't`);
		for (const key of want) if (!own.includes(key)) problems.push(`text.mjs: ${lang} lacks "${key}"`);
	}

	const titles = new Map();
	for (const file of [...built].filter((x) => x.endsWith('.html'))) {
		const html = fs.readFileSync(path.join(dist, file), 'utf8');
		if (/\{\{|\}\}|undefined|\[object Object\]/.test(html)) problems.push(`${file}: holds a placeholder that was not filled in`);
		for (const address of localAddresses(html)) {
			if (!has(address)) problems.push(`${file}: points to ${address}, which the build did not write`);
			const anchor = address.split('#')[1];
			if (anchor && has(address)) {
				const clean = address.split('#')[0];
				const target = fs.readFileSync(path.join(dist, clean.endsWith('/') ? `${clean.slice(1)}index.html` : clean.slice(1)), 'utf8');
				if (!target.includes(`id="${anchor}"`)) problems.push(`${file}: points to ${address}, but that page has no id "${anchor}"`);
			}
		}
		const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
		const description = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
		const plain = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"');
		if (!title) problems.push(`${file}: has no title`);
		if (plain(title).length > 60) problems.push(`${file}: the title is ${plain(title).length} characters, at most 60 fit a search result`);
		if (!description) problems.push(`${file}: has no description`);
		if (plain(description).length > 155) problems.push(`${file}: the description is ${plain(description).length} characters, at most 155 fit a search result`);
		if (titles.has(title)) problems.push(`${file}: has the same title as ${titles.get(title)}`);
		titles.set(title, file);
		if ((html.match(/<h1[\s>]/g) || []).length !== 1) problems.push(`${file}: needs exactly one h1`);
		for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt="[^"]+"/.test(m[0])) problems.push(`${file}: an image has no alt text: ${m[0].slice(0, 80)}`);
	}

	// Every page exists in every language and names the others
	for (const page of pages) {
		for (const lang of langs) {
			const file = `${href(lang, page).slice(1)}index.html`;
			if (!built.has(file)) {
				problems.push(`${file}: was not built`);
				continue;
			}
			const html = fs.readFileSync(path.join(dist, file), 'utf8');
			if (!html.includes(`<html lang="${lang}">`)) problems.push(`${file}: is not marked as ${lang}`);
			for (const other of langs) {
				if (!html.includes(`hreflang="${other}" href="`) || !html.includes(`${href(other, page)}"`)) problems.push(`${file}: doesn't name its ${other} version`);
			}
		}
	}
	return problems;
}
