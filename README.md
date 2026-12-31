# shared-ui

A small UI kit in plain HTML, CSS and JavaScript, made to work with HTMX. No framework, no dependencies, no CDN. You add classes to your HTML; a small script handles the few things CSS can't do (theme toggle, accordion, table sort).

Class names and colors follow [mauldev13.github.io](https://github.com/MaulDev13/mauldev13.github.io). This repo is the source of truth for them.

## Install in a project (one command)

The installer copies the kit into your project, saves the `<head>` snippet, and adds a short rules block to the project's `AGENTS.md` so every site (and its AI agent) stays on the same palette.

**From a clone of this repo** (after `npm run build`):

```
node scripts/install.mjs ../my-site
node scripts/install.mjs ../my-site --palette ocean
```

**Without a clone** (downloads the installer, then the kit, from GitHub):

```
# PowerShell
iwr https://raw.githubusercontent.com/MaulDev13/shared-ui/main/scripts/install.mjs -OutFile $env:TEMP\shared-ui-install.mjs; node $env:TEMP\shared-ui-install.mjs .

# bash
curl -fsSL https://raw.githubusercontent.com/MaulDev13/shared-ui/main/scripts/install.mjs -o /tmp/shared-ui-install.mjs && node /tmp/shared-ui-install.mjs .
```

Run it from the project folder (the `.` at the end). It needs Node 18 or newer and no `npm install`.

| Option | Meaning |
| --- | --- |
| `--palette ocean` | `teal` (default), `ocean` or `rose`. Written into the snippet and `AGENTS.md`. |
| `--dir assets/ui` | Folder inside the project (default `vendor/shared-ui`). |
| `--no-agents` | Do not touch the project's `AGENTS.md`. |
| `--remote` | Download from GitHub even when run from a clone. |

It writes `shared-ui.min.css`, `shared-ui.js`, `head.html` and a "do not edit" `README.txt` into the folder. It then prints the snippet to paste into your `<head>`. Your existing `AGENTS.md` text is kept: the installer only adds or replaces its own block, marked by `<!-- shared-ui:start -->` and `<!-- shared-ui:end -->`.

**To update a site**, run the same command again. It overwrites the vendored files and the marked block, and nothing else.

## Quick start (manual)

Prefer to do it by hand? Put this in your `<head>`, in this order:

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
| `css/components/*.css` | One file per component: button, card (and card grid), tag, form, check (checkbox and radio), table, alert, navbar, avatar, link, accordion, quote, footer, badge, toggle, modal, tabs, toast, tooltip, pagination, breadcrumb, empty, loading (spinner and skeleton). |
| `css/print.css` | Print rules: white page, hides navigation, keeps cards whole, opens accordions. Loaded last. |
| `js/shared-ui.js` | The only script: theme toggle, palette switch, accordion, nav dropdown, table sort and select, modal, tabs, toast. |
| `scripts/build.mjs` | Build script. Joins everything in `css/` and `js/` into `dist/`. |
| `scripts/install.mjs` | Installer. Copies the kit into another project, writes its `<head>` snippet and the `AGENTS.md` block. |
| `templates/site-agents.md` | The rules block the installer adds to a site's `AGENTS.md`. Edit it here to change the rules for every site. |
| `dist/` | The built files that sites load. Generated, do not edit by hand. |
| `AGENTS.md` | Rules for AI agents and contributors in this repo, plus a ready-to-paste block that keeps sites using the vendored kit on the same palette. |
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
| Card grid | `.card-grid` (responsive columns), `.card-grid--2` `--3` `--4`, `--card-min` |
| Tag | `.tag` + `--primary` `--success` `--warning` `--danger`, `.tag-row`, `.tag-group`, `.tag-label` |
| Avatar | `.avatar` + `--sm` `--md` `--lg` `--xl`, `.avatar-group` |
| Navbar | `.navbar.card` > `.nav-group` > `.nav-btn`; dropdown: `.nav-dropdown`, `-toggle`, `-menu`, `-item`, `-sep` |
| Link | `.link` (underline on hover) |
| Form | `.field`, `.input`, `.select`, `.textarea`, `.field--error`, `.field-error`, `.field-hint`, `.form-row` (`--2` `--3`), `.form-actions` |
| Checkbox, radio | `.check` around a native `<input>`, `.check-group` (`--inline`) |
| Table | `.table` + `.is-striped` `.is-compact`, `th.sortable`, `tr.is-clickable`, `.table-wrapper` |
| Accordion | `.accordion`, `.accordion__item`, `__trigger`, `__panel`, `__body` |
| Badge | `.badge` + `--neutral` `--success` `--warning` `--danger`, `--sm`, `--dot`, `.badge-anchor` + `--corner` |
| Toggle | `.toggle` > `.toggle__input` + `.toggle__track` + `.toggle__label`, `--sm` |
| Modal | `dialog.modal` + `--sm` `--lg`, `.modal__header` `__body` `__footer` `__close`, `data-modal-open` / `data-modal-close` |
| Tabs | `.tabs[data-tabs]` > `.tabs__list` > `.tabs__tab`, `.tabs__panel`, `.tabs--pills` |
| Toast | `SharedUI.toast()`, `data-toast`, or an `HX-Trigger` header (the markup is created for you) |
| Tooltip | `.tooltip` + `data-tooltip="Text"`, `--bottom` `--left` `--right` |
| Pagination | `.pagination` > `.pagination__item` (`.is-active`), `.pagination__gap` |
| Breadcrumb | `.breadcrumb` > `.breadcrumb__list` > `.breadcrumb__item` |
| Empty state | `.empty` > `__icon` `__title` `__text` `__actions`, `.empty--boxed` |
| Alert | `.alert` + `--success` `--warning` `--danger` |
| Quote | `.quote`, or any `<blockquote>` inside `.prose` |
| Footer | `.footer` |
| Loading | `.spinner`, `.htmx-indicator`, `.is-busy`, `.skeleton` + `--text` `--title` `--block` `--circle` |
| Print | `.no-print`, `.print-only` (the rest is automatic) |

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

### Card grid

```html
<div class="card-grid">
	<div class="card">One</div>
	<div class="card">Two</div>
	<div class="card">Three</div>
</div>
```

Columns wrap automatically (minimum 16rem, change with `style="--card-min: 12rem"`). Use `.card-grid--3` for a fixed count; it becomes one column under 640px. Cards need no margin inside a grid.

### Toggle

```html
<label class="toggle">
	<input class="toggle__input" type="checkbox" role="switch">
	<span class="toggle__track" aria-hidden="true"></span>
	<span class="toggle__label">Notifications</span>
</label>
```

It is a real checkbox, so it works in forms and with the keyboard. Read the state with `input.checked`. Do not confuse it with `data-theme-toggle`, which is the light/dark button.

### Badge

```html
<span class="badge badge--success">Online</span>
<span class="badge-anchor"><button class="button button--secondary">Inbox</button><span class="badge badge--danger badge--corner">9</span></span>
```

Use a badge for status or counts and a `.tag` for topics and keywords.

### Modal

```html
<button class="button button--primary" data-modal-open="m1">Open</button>

<dialog id="m1" class="modal" aria-labelledby="m1-title">
	<div class="modal__header">
		<h3 id="m1-title">Title</h3>
		<button class="modal__close" type="button" data-modal-close aria-label="Close">&times;</button>
	</div>
	<div class="modal__body">Content</div>
	<div class="modal__footer">
		<button class="button button--secondary" type="button" data-modal-close>Cancel</button>
	</div>
</dialog>
```

It uses the native `<dialog>`, so Esc closes it, focus stays inside and returns to the button, and the page behind can't scroll. A click on the dark backdrop also closes it. Open it from JS with `SharedUI.openModal("m1")` and close with `SharedUI.closeModal(dialog)`. To fill it with HTMX, put `hx-get` and `hx-target="#id-of-modal-body"` on the same button as `data-modal-open` (see `index.html`).

### Tabs

```html
<div class="tabs" data-tabs>
<div class="tabs__list" role="tablist" aria-label="Sections">
<button class="tabs__tab" role="tab" id="t1" aria-controls="p1" aria-selected="true" type="button">One</button>
<button class="tabs__tab" role="tab" id="t2" aria-controls="p2" aria-selected="false" tabindex="-1" type="button">Two</button>
</div>
<div class="tabs__panel" role="tabpanel" id="p1" aria-labelledby="t1">First</div>
<div class="tabs__panel hidden" role="tabpanel" id="p2" aria-labelledby="t2">Second</div>
</div>
```

Click a tab, or use Left, Right, Home and End on a focused tab. Write the first tab as selected and the other panels with `class="hidden"`; the script does the rest. To load a panel with HTMX, add `hx-get` and `hx-target="#p2"` to its tab.

### Toast

```js
SharedUI.toast("Saved", { type: "success" });   // info (default), success, warning, danger
SharedUI.toast("Working...", { duration: 0 });  // 0 = stays until closed; default is 4000 ms
```

```html
<button data-toast="Saved" data-toast-type="success">Save</button>
```

From an HTMX response, send a header and the toast appears with no JS of your own:

```
HX-Trigger: {"toast": {"message": "Saved", "type": "success"}}
```

The message is inserted as text, never HTML. Toasts show above an open modal in browsers that support popovers (Chrome 114, Safari 17, Firefox 125); elsewhere they still appear but a modal can cover them.

### Tooltip

```html
<button class="button button--ghost tooltip" data-tooltip="Save changes" aria-label="Save changes">Save</button>
```

CSS only, shows on hover and keyboard focus. It can't go on `<input>` or `<img>` (wrap them in `<span class="tooltip">`), and a parent with `overflow: hidden` clips it. Add an `aria-label` to icon-only controls; the tooltip text is a visual hint.

### Pagination and breadcrumb

```html
<nav class="pagination" aria-label="Pagination">
<a class="pagination__item" href="?p=1">1</a>
<a class="pagination__item is-active" href="?p=2" aria-current="page">2</a>
<a class="pagination__item" href="?p=3" hx-get="?p=3" hx-target="#list">3</a>
</nav>

<nav class="breadcrumb" aria-label="Breadcrumb">
<ol class="breadcrumb__list">
<li class="breadcrumb__item"><a href="/">Home</a></li>
<li class="breadcrumb__item" aria-current="page">Current</li>
</ol>
</nav>
```

No JavaScript. Items can be links or buttons; mark the current one with `.is-active` or `aria-current="page"` and a missing one with `aria-disabled="true"`.

### Empty state and skeleton

```html
<div class="empty empty--boxed">
<div class="empty__icon" aria-hidden="true">&#128237;</div>
<h3 class="empty__title">No messages</h3>
<p class="empty__text">When someone writes, it shows up here.</p>
<div class="empty__actions"><button class="button button--primary">Compose</button></div>
</div>

<div aria-busy="true">
<div class="skeleton skeleton--title"></div>
<div class="skeleton skeleton--text"></div>
<div class="skeleton skeleton--text" style="width: 60%"></div>
</div>
```

Return an `.empty` block from the server when a search finds nothing. Use skeletons as the starting content of an element that HTMX replaces.

### Checkbox, radio and form rows

```html
<div class="form-row form-row--2">
<div class="field"><label for="a">First name</label><input id="a" class="input"></div>
<div class="field"><label for="b">Last name</label><input id="b" class="input"></div>
</div>

<div class="check-group">
<label class="check"><input type="checkbox"> Remember me</label>
<label class="check"><input type="radio" name="plan" checked> Free</label>
</div>

<div class="form-actions">
<button class="button button--secondary" type="button">Cancel</button>
<button class="button button--primary" type="submit">Send</button>
</div>
```

`.form-row` wraps fields onto separate lines when the screen is narrow; `--2` and `--3` fix the column count and go to one column under 640px. `.check` styles the real input, so forms and the keyboard still work. A checkbox with `indeterminate = true` shows a dash.

### Print

`css/print.css` loads last and needs no markup: the page prints on white in the light palette, and the navbar, footer, toasts, modals, pagination and breadcrumb are hidden. Cards, alerts and table rows don't split across pages, and accordion and tab content prints expanded. Links in `.prose` print their address. Use `.no-print` to hide something on paper and `.print-only` to show something only on paper. Page size and margins (`@page`) are yours to set.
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

Dark mode and palettes need a 2024+ browser (Chrome 123, Safari 17.5, Firefox 120). Older browsers get the light theme. The tabs and tooltip work everywhere modern; toasts above modals need popovers (see Toast). The modal needs the native `<dialog>` (Chrome 37, Safari 15.4, Firefox 98). The animated accordion and the page scroll lock behind a modal need `:has()` (Chrome 105, Safari 15.4, Firefox 121). On older browsers its panels stay open; use the plain version (`class="hidden"` on the panel, no `.accordion__body`) if you need to support them.

## Roadmap

- A generic dropdown menu (the current one is part of the navbar)
- Arrow-key navigation inside the navbar dropdown
- Contrast-safe status text colors (`--success` and `--warning` text on white are below 4.5:1)

## License

MIT
