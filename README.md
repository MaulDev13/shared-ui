# shared-ui

Small, dependency-free UI kit in plain HTML, CSS and JS, built to work with HTMX. It started from the tokens and class names of [mauldev13.github.io](https://github.com/MaulDev13/mauldev13.github.io). Once that site imports this kit, **this repo is the source of truth** for tokens and components.

Dark mode needs a 2024+ browser (the palette uses `light-dark()`: Chrome 123, Safari 17.5, Firefox 120). Older browsers get the light palette through an `@supports` fallback in `tokens.css`; keep its values equal to the light side of each token.

## Install

Pick one source for the two URLs below (`shared-ui.min.css` and `shared-ui.js`):

| Source | Base URL | Version |
| --- | --- | --- |
| GitHub Pages, latest | `https://mauldev13.github.io/shared-ui/dist/` | always the latest `main` |
| GitHub Pages, pinned | `https://mauldev13.github.io/shared-ui/releases/v0.1.0/` | fixed, never changes |
| Copy the files | your own `/vendor/shared-ui/` | whatever you copied |

No third-party CDN is used. `raw.githubusercontent.com` does not work: it sends the wrong content type for CSS.

```html
<head>
	<!-- 1. Pre-paint theme: inline, BEFORE the stylesheet, so there is no flash of the wrong theme -->
	<script>try{var t=localStorage.getItem("shared-ui-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}</script>

	<!-- 2. Styles -->
	<link rel="stylesheet" href="https://mauldev13.github.io/shared-ui/dist/shared-ui.min.css">

	<!-- 3. Behavior (deferred, does not block rendering) -->
	<script src="https://mauldev13.github.io/shared-ui/dist/shared-ui.js" defer></script>
</head>
```

The inline snippet is what prevents the flash. Loading `shared-ui.js` alone in `<head>` without `defer` also works, but blocks rendering while it downloads.

## Theme

- Follows the OS, or is forced by `<html data-theme="light|dark">`. The choice is saved in `localStorage` under `shared-ui-theme`.
- Different key (for example `theme`): set `<html data-theme-key="theme">` and use the same key in the inline snippet.
- Toggle: any element with `data-theme-toggle`. The script sets `aria-pressed` (`true` = dark) and fills a `[data-theme-icon]` child with 🌙 (light) or ☀️ (dark). Toggles re-sync after `htmx:afterSwap` and on OS changes while no choice is saved.
- Round button style: `class="nav-btn theme-toggle"`.

## Color palettes

Three accent palettes, each with light and dark variants. Set one on `<html>`:

| Palette | Attribute | Accent |
| --- | --- | --- |
| Teal (default) | none, or `data-palette="teal"` | teal |
| Ocean | `data-palette="ocean"` | blue |
| Rose | `data-palette="rose"` | rose / red |

```html
<html data-palette="ocean">
```

Only the accent tokens change (`--primary*`, `--border-focus`). Surfaces, text and status colors are shared. Palettes combine with light/dark mode. To add one, copy a block in `css/themes.css`, change the seven values, and rebuild. To switch at runtime, use `SharedUI.setPalette("rose")` or a `data-palette-set="rose"` button. This is not saved; set the attribute in your HTML for a fixed palette.

## Components

| Area | Classes |
| --- | --- |
| Layout | `.container`, `.content-center`, `.page-stack`, `.row`, `.grid`, `.hidden`, `.prose` |
| Button | `.button` + `--primary` `--secondary` `--ghost` `--danger`, `--sm` `--lg` |
| Card | `.card` + `--sm` `--soft` `--flat` `--interactive`, `.is-active`, `.card-group`, `.card--clip` (hide overflow; `min-width: 0` is already the default) |
| Tag | `.tag` (neutral), `--primary` / `.is-highlight`, `--success` `--warning` `--danger`, `.tag-row`, `.tag-group`, `.tag-label` |
| Avatar | `.avatar` + `--sm` `--md` `--lg` `--xl`, `.avatar-group` |
| Navbar | `.navbar.card` > `.nav-group` > `.nav-btn` (`.is-active`), `.nav-dropdown` (`-toggle`, `-menu`, `-item`, `-sep`, `.nav-caret`); opens on click/tap, Esc and outside click close it, hover/focus also open it on devices that hover |
| Link | `.link` (underline reveal) |
| Form | `.field`, `.input`, `.select`, `.textarea`, `.field--error`, `.field-error` |
| Table | `.table` + `.is-striped` `.is-compact`; `th.sortable`; `tr.is-clickable` `tr.selected`; cells `.is-success` `.is-warning` `.is-danger`; optional `.table-wrapper` around the table |
| Accordion | `.accordion`, `.accordion__item`, `__trigger`, `__icon`, `__panel`; `.is-open`; add `.accordion__body` inside the panel for a CSS-only open/close animation |
| Quote | `.quote` or any `<blockquote>` inside `.prose`; `<cite>` for the author |
| Footer | `.footer` |
| Alert | `.alert` + `--success` `--warning` `--danger` |
| Loading | `.spinner`, `.htmx-indicator`, `.is-busy`; table `htmx-request` / `htmx-swapping` / `htmx-added` states |

### Decisions on name collisions

- **`.tag`**: neutral with a border by default. Teal is opt-in via `.tag--primary` or `.is-highlight`.
- **`.table-wrapper`**: optional. `<div class="table-wrapper"><table class="table">` puts the border, radius and shadow on the wrapper and scrolls sideways when the table is wide; the table drops its own frame. Existing `<div class="table-wrapper">` markup needs no change. Without a wrapper, the table scrolls itself under 768px.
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

`dist/` holds three files, and nothing else:

| File | Use |
| --- | --- |
| `shared-ui.min.css` | production |
| `shared-ui.css` | same CSS, readable: one titled section per source file |
| `shared-ui.js` | the script |

No `@import`s. `dist/` is committed because GitHub Pages serves it. Edit `css/` and `js/`, then rebuild.

## Publish

One-time: in the repo go to Settings > Pages, set Source to `Deploy from a branch`, branch `main`, folder `/ (root)`.

Then for every update:

```
npm run build
git add -A
git commit -m "Describe the change"
git push
```

Pages redeploys in about a minute and always serves `main`. Browsers may cache the CSS for a few minutes after a deploy.

## Release (versions)

A release is a frozen copy in `releases/vX.Y.Z/`, served by GitHub Pages, plus a git tag. Bump `version` in `package.json` first.

```
npm run release        # builds dist/ and freezes releases/v0.2.0/ (fails if it already exists)
git add -A
git commit -m "Release v0.2.0"
git tag -a v0.2.0 -m "shared-ui v0.2.0"
git push origin main
git push origin v0.2.0
```

Sites pin with `https://mauldev13.github.io/shared-ui/releases/v0.2.0/shared-ui.min.css`. Never edit a folder in `releases/` or reuse a tag; ship a new version. Use `v0.x.y` while the API can still change, and `v1.0.0` once it is stable.

Released: `v0.1.0`.

## Roadmap

- Modal
- Tabs
- Toast

## License

MIT
