## UI: shared-ui

This site uses shared-ui, vendored in `{{DIR}}/` (source: github.com/MaulDev13/shared-ui). All sites that use it share one look through the same tokens and palette.

- **Palette of this site:** {{PALETTE}}. Keep it identical to the sibling sites. Change it only on the `<html>` tag.
- **Never edit `{{DIR}}/`.** To update, re-run the shared-ui install script (`node scripts/install.mjs <this-site>` from a shared-ui clone, or the one-liner in its README). It overwrites the copy.
- **Colors, spacing, radius, fonts and shadows come only from shared-ui tokens:** `var(--primary)`, `var(--surface)`, `var(--text-body)`, `var(--border)`, `var(--space-md)`, `var(--radius-md)`, `var(--shadow-sm)`. Text on the accent color uses `var(--on-primary)`.
- **No hex, `rgb()` or `hsl()` colors, and no redefined tokens** (for example `--primary: ...`) in site CSS. That breaks dark mode and the match with other sites. Dark mode needs no extra CSS when tokens are used.
- **Use shared-ui classes first:** `.button`, `.card`, `.card-grid`, `.tag`, `.badge`, `.table`, `.modal`, `.tabs`, `.toast`, `.accordion`, `.field`, `.check`, `.toggle`, and so on. Examples of each: README.md and index.html in the shared-ui repo.
- **Site-only CSS** goes in a separate file loaded after the kit, built from tokens.
- **Missing a component or palette?** Add it to shared-ui, rebuild, and re-install here. Do not fork it into this site.
- **Before finishing:** search the site's CSS for color literals (`#[0-9a-f]{3,8}`, `rgb(`, `hsl(`); there should be none. Check the page in dark mode.
