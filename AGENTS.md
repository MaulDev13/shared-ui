# AGENTS.md

Instructions for AI coding agents (and humans) working in this repo.

## What this is

shared-ui: a framework-independent UI kit in plain HTML, CSS and JS, built for HTMX. Sites use it by adding classes. It must stay free of dependencies, build tools beyond `node`, and third-party CDNs. The design source is https://github.com/MaulDev13/mauldev13.github.io; this repo is now the source of truth for tokens and components.

## Layout

```
css/tokens.css          design values (one light-dark() palette) + @supports fallback
css/themes.css          accent palettes via <html data-palette="...">
css/base.css            reset, typography, layout helpers, .hidden, .prose
css/components/*.css    one file per component
js/shared-ui.js         the only script (theme, palette, accordion, dropdown, table, modal, tabs, toast)
css/print.css           print rules, listed LAST in the build so they win over components
scripts/build.mjs       joins css/ and js/ into dist/
scripts/install.mjs     installs the kit into another project (files, head snippet, AGENTS.md block)
templates/              text the installer writes into sites (site-agents.md)
dist/                   BUILT output, committed because GitHub Pages serves it
index.html              demo of every component
fragments/              HTML snippets the demo loads with HTMX
```

## Commands

```
npm run build     # rebuild dist/ (no dependencies)
npx serve         # preview index.html (needs http, file:// breaks the HTMX demo)
```

There is no test suite or linter. Verify by building, then opening the demo in light and dark mode.

## Rules

1. **Edit `css/` and `js/`, never `dist/`.** Run `npm run build` after every change and commit `dist/` with the source.
2. **New CSS file:** add it to the `sources` array in `scripts/build.mjs`, in the right order (tokens, themes, base, then components). A file that is not listed is not shipped.
3. **Colors and sizes come from tokens.** Use `var(--...)`, no raw colors or spacing. Status colors (`--success`, `--warning`, `--danger`) are the same in light and dark; the only hardcoded text colors are on filled danger and success surfaces, picked for contrast. Text that sits on the accent color uses `var(--on-primary)`, never `--text-invert` (white on teal fails contrast), and each palette in `themes.css` must define `--on-primary`. Aim for 4.5:1 for text; check any new color pair. If you add a color token, give it a `light-dark(light, dark)` value in `tokens.css` and the same light value in the `@supports not (color: light-dark(...))` block. Palettes in `themes.css` need the same two places.
4. **Naming:** block `.card`, modifier `.card--soft`, part `.accordion__trigger`, state `.is-open`. Prefix nothing. Existing class names match mauldev13.github.io, so never rename one without being asked.
5. **JavaScript:** plain ES5-style (`var`, `function`), no modules, no dependencies. Use one delegated listener on `document` per feature, never per-element listeners, so content swapped in by HTMX works with no re-initialization. Drive behavior from `data-*` attributes and state from classes or ARIA (`aria-expanded`, `aria-pressed`).
6. **Prefer CSS and native elements** over JS (`<dialog>`, `<input type="checkbox">`, `:has()`, `:focus-within`).
7. **Accessible by default:** real `<button>`/`<label>`/`<dialog>`, visible `:focus-visible`, ARIA state where JS changes it, motion respects `prefers-reduced-motion` (handled in `base.css`).
8. **Components that appear above the page** (modal, toast) must work in the top layer: a `<dialog>` or `popover` is above any `z-index`, so anything shown while a modal is open has to be in the top layer too. Insert user-supplied text with `textContent`, never `innerHTML`.
9. **The global `*` reset zeroes margins.** Elements that rely on default margins (such as `<dialog>`'s `margin: auto`) must set them again.
10. **Do not recolor plain `<a>`.** Use `.link` or `.prose`.
11. **Print:** a new component that is interactive-only (menus, toasts, overlays) should be hidden in `css/print.css`; one that hides content (collapsed panels) should open it there.
12. **No tags, releases, or CDN URLs.** `main` is the only version. Do not add `raw.githubusercontent.com` links (wrong content type for CSS).

## Using shared-ui in another site (vendor)

Goal: every site that vendors shared-ui looks like the same family. The rule is simple: **the site never defines its own colors; it picks a palette and uses the tokens.** The installer does the setup and puts the site rules into that site's `AGENTS.md` for you.

### Set up (once per site)

**Use the installer.** From a clone of this repo (run `npm run build` first), or with the download one-liner in `README.md` (no clone needed):

```
node scripts/install.mjs ../my-site --palette ocean
```

It copies `shared-ui.min.css` and `shared-ui.js` to `vendor/shared-ui/`, writes `vendor/shared-ui/head.html` (the snippet below), and adds or updates a block in the site's `AGENTS.md` between `<!-- shared-ui:start -->` and `<!-- shared-ui:end -->`. Re-run the same command to update a site. Do not hand-edit that block or the vendored folder; both are overwritten.

The remaining steps are what the installer sets up, or what to do by hand:

1. Copy `dist/shared-ui.min.css` and `dist/shared-ui.js` into the site, for example `vendor/shared-ui/`. Do not edit them there.
2. In every page's `<head>`, in this order (the installer's `head.html` has this):

```html
<script>try{var t=localStorage.getItem("shared-ui-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t)}catch(e){}</script>
<link rel="stylesheet" href="/vendor/shared-ui/shared-ui.min.css">
<link rel="stylesheet" href="/css/site.css">   <!-- site-only styles, AFTER the kit -->
<script src="/vendor/shared-ui/shared-ui.js" defer></script>
```

3. Choose the palette on the root tag. This is the only place a palette is chosen:

```html
<html lang="en">                      <!-- teal, the default -->
<html lang="en" data-palette="ocean"> <!-- blue -->
<html lang="en" data-palette="rose">  <!-- rose -->
```

Sites that should match each other use the same value. Do not build a palette picker per site unless asked; `SharedUI.setPalette()` exists if one is wanted.

### Rules for site code

- **Colors only from tokens.** Write `color: var(--text-body)`, `background: var(--surface)`, `border: 1px solid var(--border)`, `var(--primary)` for the accent. Never hex, `rgb()` or named colors, and never redefine a token (`--primary: ...`) in the site. Redefining a token breaks dark mode, the palettes and the match with other sites.
- **Text on the accent color** uses `var(--on-primary)`, not white.
- **Use kit classes first** (`.button`, `.card`, `.tag`, `.table`, `.modal`, ...). Add site CSS only for things the kit lacks, in `site.css`, built from tokens (`--space-*`, `--radius-*`, `--shadow-*`, `--text-*`).
- **Spacing, radius, fonts** also come from tokens, so sites share density and shape, not only color.
- **Dark mode** needs no extra CSS if the two rules above are followed. Do not add `@media (prefers-color-scheme)` rules for colors.
- **Theme key:** the light/dark choice is saved per origin. Sites on the same origin (for example all under `mauldev13.github.io`) share it if they use the same key. To share with an existing site that uses `theme`, put `data-theme-key="theme"` on `<html>` and use `"theme"` in the pre-paint snippet.
- **Missing something?** (a component, a color, a palette) Do not patch it in the site. Add it here in shared-ui (`css/themes.css` for a palette), rebuild, then re-copy `dist/` into the sites. A one-off local style is fine only if it is truly site-specific, and it still uses tokens.

### Check before finishing a site change

- `grep` the site's own CSS for `#[0-9a-fA-F]{3,8}`, `rgb(`, `hsl(`: there should be no color literals.
- Open the page with `data-theme="dark"` and with each palette; text must stay readable and nothing may stay light-only.

### The rules block that sites receive

It lives in `templates/site-agents.md` (placeholders `{{PALETTE}}` and `{{DIR}}` are filled in by the installer). **To change the rules for every site, edit that file**, then re-run the installer in each site. Keep it short and in sync with the "Rules for site code" list above. Do not duplicate it here.

### Changing the installer

`scripts/install.mjs` must stay dependency-free (Node 18+, built-ins only). It fetches all files before writing anything, never writes outside the target project (`--dir` must be relative and cannot contain `..`), and only replaces its own marked block in `AGENTS.md`. After changing it, test on a throwaway folder: a fresh project, a project with an existing `AGENTS.md`, and a second run (the block must be replaced, not duplicated).

## Adding a component

1. Create `css/components/name.css`, with a comment at the top showing the markup and modifiers.
2. Add it to `sources` in `scripts/build.mjs`.
3. If it needs behavior, add one delegated listener in `js/shared-ui.js`.
4. Add a working example to `index.html`.
5. Add it to the Components table in `README.md` (and the Roadmap if it was listed there).
6. `npm run build`, check light and dark, then commit source and `dist/` together.

## Do not

- Commit `node_modules`, secrets, or edits made only in `dist/`.
- Add a framework, a bundler, a CSS preprocessor, or npm dependencies.
- Move the existing demo to a different structure or reformat unrelated files.
- Push, tag, or change repository settings unless asked.
