# NeoStack website

The website for [neostack.systems](https://neostack.systems): the home page that presents
NeoDesk, NeoPBX and Bulwark, and the pages Support and licences, Company, Imprint and Privacy,
each in English and German.

`node build.mjs` turns this folder into static files in `dist/`, which any web server can host.
It needs Node 22 and nothing else: there are no packages to install.

```sh
node build.mjs                                            # writes dist/ for https://neostack.systems
SITE_URL=https://beta.neostack.systems node build.mjs     # for another host; that build is not indexed
cd dist && python3 -m http.server 4477                    # look at it on http://localhost:4477
```

## Layout

```text
build.mjs         the build: the frame of a page, the header, the footer, the home page's slabs
check.mjs         what the build checks at its end
test/fold.mjs     a browser test of the home page's first window
test/seam.mjs     a browser test of the seams between the home page's slabs
src/text.mjs      every sentence, in English and German, the company's details and the links
src/site.css      the styles
src/icons.json    the GitHub and language glyphs of the header
src/wordmark.json the wordmark's outline for the footer
src/logos/        the product logos in one colour, which the home page puts inline
public/           files that go into dist/ as they are: fonts and images
```

## Changing a text

All text is in `src/text.mjs`, once per language under the same keys. A value may hold HTML.
On the text pages a link to another page of this site is written as `{{support}}`,
`{{company}}`, `{{imprint}}` or `{{privacy}}`, so that it stays in the page's language.

## Checks

The build stops with a list of problems when one of these fails:

- English and German have the same keys in `src/text.mjs`.
- Every link, image and style a page points to was built, and an anchor's `id` exists.
- Every page exists in both languages and names its other version.
- Every page has one `h1`, a title of at most 60 characters that no other page has, and a
  description of at most 155 characters.
- Every image has an alt text, and no placeholder is left in a page.

`test/fold.mjs` looks at the built home page in a browser, in window sizes from a phone to a
large screen: before a visitor scrolls, the opening fills the window, its headline is in sight
and nothing of the first product's slab is. `test/seam.mjs` looks at the round top edge of
every slab, at several display scalings and in both colour schemes: between the seam and the
slab nothing of the slab below shows. CI runs both on every pull request. To run them
yourself, build first and point them at a Playwright package that has Chromium:

```sh
node build.mjs
PLAYWRIGHT=/path/to/node_modules/playwright node test/fold.mjs
PLAYWRIGHT=/path/to/node_modules/playwright node test/seam.mjs
```

## Pictures

The screenshots are real ones from the products' own sites and docs, as WebP in two sizes
(`shot-<product>-<dark|light>.webp` and `-half.webp`). The logos come from
[neodeskapp/branding](https://github.com/neodeskapp/branding) and from Bulwark's project.
The one-colour logos in `src/logos/` are drawn with `fill="currentColor"`, so on the home
page they take the text colour of the slab they lie on. Each holds its name (`role="img"`
and `aria-label`), and Bulwark's also a clip path id, so each may appear once per page.
The site runs no scripts, sets no cookies and loads nothing from other hosts; the privacy page
says so, so keep it that way or change that page too.

## Deploying

Every push to `main` goes to https://beta.neostack.systems through the Deploy workflow.
https://neostack.systems is deployed by hand: Actions, Deploy, Run workflow, target production.
`bash deploy.sh beta|production` does the same from a machine that can log in to the web server.
