# HDAdvisors Typography Style Explorer

## What this project is

An interactive React app for HDAdvisors (a small affordable housing consulting firm) to experiment with and finalize branded text styles for use across Google Docs, Word templates, and other written materials. The app lets users adjust font, weight, size, line height, and color for 9 style classes, preview them on a simulated US Letter page with realistic housing content, and save/load named presets.

## Project structure

```
hda-style-explorer/
├── src/
│   ├── main.jsx                  # React entry point (renders <App /> into #root)
│   └── hda-style-explorer.jsx    # Single-file React component (all app logic)
├── index.html                    # Vite HTML entry point
├── vite.config.js                # base: '/hda-style-explorer/'
├── package.json
└── .github/workflows/deploy.yml  # Auto-deploys to GitHub Pages on push to main
```

## How it's built

- **Vite + React** — no TypeScript, no router, no state management library
- **Single-file component** (`src/hda-style-explorer.jsx`) with a default export (`App`)
- Uses `useState`, `useEffect`, `useCallback`, `useRef` from React
- No external UI libraries — all styling is inline `style` objects
- Loads Google Fonts (Roboto Slab, Lato) dynamically via a `<link>` tag in a `useEffect`

## Development

```bash
npm install    # install dependencies
npm run dev    # local dev server
npm run build  # production build to dist/
```

## Deployment

Deployed automatically to GitHub Pages via GitHub Actions on every push to `main`.

**Live URL:** https://hdadvisors.github.io/hda-style-explorer/

The workflow (`.github/workflows/deploy.yml`) builds with Vite and deploys via `actions/deploy-pages`. The `base` in `vite.config.js` is set to `/hda-style-explorer/` to match the repo name.

## Brand context

HDAdvisors has 4 core colors (Blue `#445ca9`, Green `#8baeaa`, Yellow `#e9ab3f`, Coral `#e76f52`) plus light/dark variants and neutrals — all defined in the `BRAND_COLORS` array. Brand fonts are Roboto Slab (headings) and Lato (body), with Georgia and Corbel as Windows-friendly fallbacks. The logo font (Museo 500) is not used in this app.

## Style classes

Title, Subtitle, Heading 1, Heading 2, Heading 3, Body, Figure/Table Label, Figure/Table Caption, Footnote.

## Key features

- **Preset system**: "Base" is the built-in default. Users can save the current settings as named custom presets and delete them individually.
- **Live preview**: Right panel shows a simulated US Letter page (816px wide, 96px side padding) with sample housing-related content.
- **Spec summary**: Expandable table at the bottom of the controls panel with a copy-to-clipboard function (uses `document.execCommand("copy")` with a textarea fallback).

## Things to preserve when making changes

- All brand colors, fonts, and their hex/RGB values are authoritative — do not change them
- The "Base" preset values are intentional starting points agreed on with the client
- Sample text content is realistic housing policy language — keep it domain-appropriate
- The figure/chart placeholder uses a 1.618:1 (golden ratio) aspect ratio on a white background, full content width
- Numeric input fields should be wide enough to show 3 digits plus stepper arrows (currently 56px)
