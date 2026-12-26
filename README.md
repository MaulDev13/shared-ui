# shared-ui

A small UI kit in plain HTML, CSS and JavaScript, made to work with HTMX. No framework, no dependencies, no CDN. You add classes to your HTML; a small script handles the few things CSS can't do (theme toggle, accordion, table sort).

Class names and colors follow [mauldev13.github.io](https://github.com/MaulDev13/mauldev13.github.io). This repo is the source of truth for them.

## Quick start

Put this in your `<head>`, in this order:

```html
<!-- 1. Applies the saved theme before first paint (no flash) -->
<script>try{var t=localStorage.getItem("shared-ui-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}</script>

<!-- 2. Styles -->
<link rel="stylesheet" href="https://mauldev13.github.io/shared-ui/dist/shared-ui.min.css">

<!-- 3. Behavior -->
<script src="https://mauldev13.github.io/shared-ui/dist/shared-ui.js" defer></script>
```

Then use the classes:

```html
<button class="button button--primary">Save</button>
<div class="card"><h3>Title</h3><p>Content</p></div>
<span class="tag tag--primary">New</span>
```

To freeze a version, copy the three files from `dist/` into your own project (for example `/vendor/shared-ui/`) and link to those instead. The URLs above always serve the latest `main`.

## What's in the repo

| Path | What it is |
| --- | --- |
| `css/tokens.css` | Design values: colors, spacing, fonts, radius, shadows. Light and dark in one place. |
| `css/themes.css` | Color palettes (`ocean`, `rose`) that replace the accent color. |
| `css/base.css` | Reset, headings, layout helpers (`.container`, `.row`, `.grid`), `.hidden`, `.prose`. |
| `css/components/*.css` | One file per component: button, card, tag, form, table, alert, navbar, avatar, link, accordion, quote, footer, loading. |
| `js/shared-ui.js` | The only script: theme toggle, palette switch, accordion, nav dropdown, table sort and select. |
| `scripts/build.mjs` | Build script. Joins everything in `css/` and `js/` into `dist/`. |
| `dist/` | The built files that sites load. Generated, do not edit by hand. |
| `index.html` | Demo page showing every component. |
| `fragments/table.html` | A piece of HTML the demo loads with HTMX. Only used by the demo. |
| `package.json` | Name, version and the `npm run build` command. |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are. |
| `LICENSE` | MIT. |

`dist/` contains:

| File | Use |
| --- | --- |
| `shared-ui.min.css` | Production. |
| `shared-ui.css` | Same CSS, readable, with a titled section per source file. |
| `shared-ui.js` | The script. |

## Theme (light and dark)

It follows the OS by default. Force one with `<html data-theme="light">` or `"dark"`.

Add a toggle button anywhere:

```html
<button class="nav-btn theme-toggle" data-theme-toggle aria-label="Toggle theme">
	<span data-theme-icon></span>
</button>
```

The choice is saved in `localStorage` as `shared-ui-theme`. To use another key, set `<html data-theme-key="theme">` and use the same key in the snippet from Quick start.

## Color palettes

Set one on the `<html>` tag:

| Palette | How | Accent |
| --- | --- | --- |
| Teal (default) | nothing, or `data-palette="teal"` | teal |
| Ocean | `<html data-palette="ocean">` | blue |
| Rose | `<html data-palette="rose">` | rose |

Only the accent color changes. Palettes work in both light and dark. To switch at runtime, use a `data-palette-set="rose"` button or `SharedUI.setPalette("rose")`. To add a palette, copy a block in `css/themes.css` and change its colors.

## Components

| Component | Classes |
| --- | --- |
| Layout | `.container`, `.content-center`, `.page-stack`, `.row`, `.grid`, `.hidden`, `.prose` |
| Button | `.button` + `--primary` `--secondary` `--ghost` `--danger`, size `--sm` `--lg` |
| Card | `.card` + `--sm` `--soft` `--flat` `--interactive` `--clip`, `.card-group` |
| Tag | `.tag` + `--primary` `--success` `--warning` `--danger`, `.tag-row`, `.tag-group`, `.tag-label` |
| Avatar | `.avatar` + `--sm` `--md` `--lg` `--xl`, `.avatar-group` |
| Navbar | `.navbar.card` > `.nav-group` > `.nav-btn`; dropdown: `.nav-dropdown`, `-toggle`, `-menu`, `-item`, `-sep` |
| Link | `.link` (underline on hover) |
| Form | `.field`, `.input`, `.select`, `.textarea`, `.field--error`, `.field-error` |
| Table | `.table` + `.is-striped` `.is-compact`, `th.sortable`, `tr.is-clickable`, `.table-wrapper` |
| Accordion | `.accordion`, `.accordion__item`, `__trigger`, `__panel`, `__body` |
| Alert | `.alert` + `--success` `--warning` `--danger` |
| Quote | `.quote`, or any `<blockquote>` inside `.prose` |
| Footer | `.footer` |
| Loading | `.spinner`, `.htmx-indicator`, `.is-busy` |

See `index.html` for working examples of each.

### Accordion

```html
<div class="accordion" data-accordion>
	<div class="accordion__item card">
		<button class="accordion__trigger" type="button" aria-expanded="false"
			aria-controls="p1" data-accordion-trigger>
			Title <span class="accordion__icon" aria-hidden="true"></span>
		</button>
		<div id="p1" class="accordion__panel">
			<div class="accordion__body">Content</div>
		</div>
	</div>
</div>
```

One item is open at a time. Add `data-accordion-multiple` to the container to allow several. Without the `.accordion__body` wrapper (and with `class="hidden"` on the panel) it still works, just without the open/close animation.

### Table

```html
<table class="table is-striped" data-table-select>
	<thead><tr><th class="sortable">Name</th><th class="sortable">Role</th></tr></thead>
	<tbody><tr><td>Alice</td><td>Backend</td></tr></tbody>
</table>
```

Click a `th.sortable` to sort (numbers as numbers, text alphabetically). `data-table-select` makes a row click select it. Wrap the table in `<div class="table-wrapper">` for a border and sideways scrolling on wide tables.

### Good to know

- Plain `<a>` is not recolored. Use `.link`, or put text inside `.prose`.
- A standalone `.card` has a bottom margin; cards inside `.card-group` do not.
- Everything works on content swapped in by HTMX, with no re-initialization.

## Develop

Edit files in `css/` and `js/`, then rebuild:

```
npm run build
```

Preview the demo with any static server (it fetches a file, so `file://` will not work):

```
npx serve
```

To add a component: create `css/components/name.css` using only `var(--...)` tokens, add it to the `sources` list in `scripts/build.mjs`, add an example to `index.html`, and rebuild.

## Publish

One-time: in the GitHub repo, go to Settings > Pages, choose "Deploy from a branch", branch `main`, folder `/ (root)`.

For every update:

```
npm run build
git add -A
git commit -m "Describe the change"
git push
```

Pages updates in about a minute. There are no tags or releases; `main` is the only version.

## Browser support

Dark mode and palettes need a 2024+ browser (Chrome 123, Safari 17.5, Firefox 120). Older browsers get the light theme. The animated accordion needs `:has()` (Chrome 105, Safari 15.4, Firefox 121). On older browsers its panels stay open; use the plain version (`class="hidden"` on the panel, no `.accordion__body`) if you need to support them.

## Roadmap

- Modal
- Tabs
- Toast

## License

MIT
