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
scripts/install.mjs     copies dist/ into another project (npx github:MaulDev13/shared-ui#branch)
templates/              rules block the installer writes into a site's AGENTS.md
dist/                   BUILT output, committed because GitHub Pages serves it
index.html              docs (install, use) and demo of every component
assets/                 favicons for index.html (not shipped in dist/)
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
