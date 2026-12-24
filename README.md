# GeneralUI

Small, dependency-free UI kit in plain HTML, CSS and JS, designed to work with HTMX. Tokens and class names follow [mauldev13.github.io](https://github.com/MaulDev13/mauldev13.github.io) (`.button--primary`, `.card`, `.tag`, `.table`, light/dark via `data-theme`).

## Use

```html
<link rel="stylesheet" href="css/generalui.css">
<script src="js/generalui.js"></script> <!-- put in <head> to avoid theme flash -->
```

Toggle theme with any element that has `data-theme-toggle`. HTMX-swapped content works without re-initialization.

## Contents

- `css/tokens.css`: colors, spacing, type, radius, shadows, dark theme
- `css/base.css`: reset, typography, layout helpers (`.container`, `.grid`, `.row`, `.page-stack`)
- `css/components.css`: button, card, tag, form fields, table, alert, navbar, spinner, HTMX indicator
- `js/generalui.js`: theme toggle
- `index.html`: demo (serve locally, e.g. `npx serve`, for the HTMX fragment)

## Not yet included

Modal, dropdown, tabs, toast. Add them as needed.
