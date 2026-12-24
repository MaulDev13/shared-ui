# shared-ui

Small, dependency-free UI kit in plain HTML, CSS and JS, built to work with HTMX. It started from the tokens and class names of [mauldev13.github.io](https://github.com/MaulDev13/mauldev13.github.io). Once that site imports this kit, **this repo is the source of truth** for tokens and components.

Dark mode needs a 2024+ browser (the palette uses `light-dark()`: Chrome 123, Safari 17.5, Firefox 120). Older browsers get the light palette through an `@supports` fallback in `tokens.css`; keep its values equal to the light side of each token.

## Install

Pin a release. Do not use `@main` (jsDelivr caches branches) or `raw.githubusercontent.com` (wrong content type for CSS).

```html
<head>
	<!-- 1. Pre-paint theme: inline, BEFORE the stylesheet, so there is no flash of the wrong theme -->
	<script>try{var t=localStorage.getItem("shared-ui-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}</script>

	<!-- 2. Styles -->
	<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/MaulDev13/shared-ui@v0.1.0/dist/shared-ui.min.css">

	<!-- 3. Behavior (deferred, does not block rendering) -->
	<script src="https://cdn.jsdelivr.net/gh/MaulDev13/shared-ui@v0.1.0/dist/shared-ui.js" defer></script>
</head>
```

The inline snippet is what prevents the flash. Loading `shared-ui.js` alone in `<head>` without `defer` also works, but blocks rendering while it downloads.

## Theme

- Follows the OS, or is forced by `<html data-theme="light|dark">`. The choice is saved in `localStorage` under `shared-ui-theme`.
- Different key (for example `theme`): set `<html data-theme-key="theme">` and use the same key in the inline snippet.
- Toggle: any element with `data-theme-toggle`. The script sets `aria-pressed` (`true` = dark) and fills a `[data-theme-icon]` child with 🌙 (light) or ☀️ (dark). Toggles re-sync after `htmx:afterSwap` and on OS changes while no choice is saved.
- Round button style: `class="nav-btn theme-toggle"`.

## Components

| Area | Classes |
| --- | --- |
| Layout | `.container`, `.content-center`, `.page-stack`, `.row`, `.grid`, `.hidden`, `.prose` |
| Button | `.button` + `--primary` `--secondary` `--ghost` `--danger`, `--sm` `--lg` |
| Card | `.card` + `--sm` `--soft` `--flat` `--interactive`, `.is-active`, `.card-group` |
| Tag | `.tag` (neutral), `--primary` / `.is-highlight`, `--success` `--warning` `--danger`, `.tag-row`, `.tag-group`, `.tag-label` |
| Avatar | `.avatar` + `--sm` `--md` `--lg` `--xl`, `.avatar-group` |
| Navbar | `.navbar.card` > `.nav-group` > `.nav-btn` (`.is-active`), `.nav-dropdown` (`-toggle`, `-menu`, `-item`, `-sep`, `.nav-caret`); opens on click/tap, Esc and outside click close it, hover/focus also open it on devices that hover |
| Link | `.link` (underline reveal) |
| Form | `.field`, `.input`, `.select`, `.textarea`, `.field--error`, `.field-error` |
| Table | `.table` + `.is-striped` `.is-compact`; `th.sortable`; `tr.is-clickable` `tr.selected`; cells `.is-success` `.is-warning` `.is-danger` |
| Accordion | `.accordion`, `.accordion__item`, `__trigger`, `__icon`, `__panel`; `.is-open` |
| Alert | `.alert` + `--success` `--warning` `--danger` |
| Loading | `.spinner`, `.htmx-indicator`, `.is-busy`; table `htmx-request` / `htmx-swapping` / `htmx-added` states |

### Decisions on name collisions

- **`.tag`**: neutral with a border by default. Teal is opt-in via `.tag--primary` or `.is-highlight`.
- **`.table`**: self-contained. Put the class on `<table>`; there is no `.table-wrap`. Below 768px the table itself scrolls horizontally. Plain `<button>` inside cells is restyled as a quiet icon button; `.button` inside cells keeps its own style.
- **`.navbar`**: the card style with `.nav-group` / `.nav-btn` / `.nav-dropdown`. The earlier `.navbar-inner` / `.navbar-links` variant was removed.
- **`.card`**: a standalone card has `margin-bottom: var(--space-md)`. Cards inside `.card-group` do not (the group's gap spaces them).
- **Links**: plain `<a>` is not recolored. Use `.link` or wrap prose in `.prose`.
- **`.button`**: no base border, so it is the same size as on mauldev13.github.io. Only `.button--secondary` adds a 1px border (making it 2px larger than the others, as on that site).

### Accordion

```html
<div class="accordion" data-accordion>  <!-- + data-accordion-multiple / data-accordion-scroll -->
	<div class="accordion__item card">
		<button class="accordion__trigger" type="button" aria-expanded="false" aria-controls="p1" data-accordion-trigger>
			Title <span class="accordion__icon" aria-hidden="true"></span>
		</button>
		<div id="p1" class="accordion__panel hidden">Content</div>
	</div>
</div>
```

One item open at a time by default. The icon rotates in CSS when `.is-open` is set; no text swapping.

### Table behavior

`th.sortable` sorts the column (numbers numerically, text with `localeCompare`) and sets `asc`/`desc` plus `aria-sort`. Add `data-table-select` to the `<table>` to make row clicks toggle `.selected`. Both use event delegation, so HTMX-swapped tables work. A swapped table is not re-sorted automatically.

## Build

```
npm run build     # node scripts/build.mjs, no dependencies
```

Writes `dist/shared-ui.css` (readable), `dist/shared-ui.min.css` and `dist/shared-ui.js`. No `@import`s. `dist/` is committed because jsDelivr serves tagged files from the repo. Edit `css/` and `js/`, then rebuild.

## Release

```
npm run build
git add -A
git commit -m "Release v0.1.0"
git tag v0.1.0
git push origin main --tags
```

Then check `https://cdn.jsdelivr.net/gh/MaulDev13/shared-ui@v0.1.0/dist/shared-ui.min.css` loads. Bump `version` in `package.json` for each tag.

## Roadmap

- Modal
- Tabs
- Toast

## License

MIT
