## UI: shared-ui

This site uses shared-ui, copied into `{{DIR}}/` (source: github.com/MaulDev13/shared-ui).

- **Palette:** {{PALETTE}}. Set it only on the `<html>` tag and keep it the same as the sibling sites.
- **Never edit `{{DIR}}/`.** To update, run `{{UPDATE}}` in this project. It overwrites that folder and this block.
- **Use shared-ui classes first** (`.button`, `.card`, `.tag`, `.table`, `.modal`, `.tabs`, `.field`, `.check`, `.toggle`, ...). Examples: README.md and index.html in the shared-ui repo.
- **Colors, spacing, radius, fonts and shadows come only from tokens:** `var(--primary)`, `var(--surface)`, `var(--text-body)`, `var(--border)`, `var(--space-md)`, `var(--radius-md)`. Text on the accent color uses `var(--on-primary)`.
- **No hex, `rgb()` or `hsl()` colors and no redefined tokens** in site CSS. Dark mode then works with no extra CSS.
- **Site-only CSS** goes in its own file, loaded after the kit.
- **Missing a component or palette?** Add it to shared-ui, then update here. Do not fork it into this site.
