# HDAdvisors Typography Style Explorer

## What this project is

An interactive React app for HDAdvisors (a small affordable housing consulting firm) to experiment with and finalize branded text styles for use across Google Docs, Word templates, and other written materials. The app lets users adjust font, weight, size, line height, and color for 9 style classes, preview them on a simulated US Letter page with realistic housing content, and save/load named presets.

## Current state

The app is a single React component (`typography-explorer.jsx`) built as a Claude.ai artifact. It needs to be wrapped in a Vite project and deployed to GitHub Pages.

## How it's built

- **Single-file React component** with a default export (`App`)
- Uses `useState`, `useEffect`, `useCallback`, `useRef` from React
- No external UI libraries — all styling is inline `style` objects
- Loads Google Fonts (Roboto Slab, Lato) dynamically via a `<link>` tag in a `useEffect`
- No router, no state management library, no build-time CSS

## Brand context

HDAdvisors has 4 core colors (Blue `#445ca9`, Green `#8baeaa`, Yellow `#e9ab3f`, Coral `#e76f52`) plus light/dark variants and neutrals — all defined in the `BRAND_COLORS` array. Brand fonts are Roboto Slab (headings) and Lato (body), with Georgia and Corbel as Windows-friendly fallbacks. The logo font (Museo 500) is not used in this app.

## Style classes

Title, Subtitle, Heading 1, Heading 2, Heading 3, Body, Figure/Table Label, Figure/Table Caption, Footnote.

## Key features

- **Preset system**: "Base" is the built-in default. Users can save the current settings as named custom presets and delete them individually.
- **Live preview**: Right panel shows a simulated US Letter page (816px wide, 96px side padding) with sample housing-related content.
- **Spec summary**: Expandable table at the bottom of the controls panel with a copy-to-clipboard function (uses `document.execCommand("copy")` with a textarea fallback).

## Deployment goal

Publish to GitHub Pages so the team has a permanent shareable URL. Use Vite as the build tool. The `vite.config.js` needs `base` set to the repo name for correct asset paths on Pages (e.g., `base: '/hda-typography/'`). Use `gh-pages` npm package for deployment.

## Things to preserve when making changes

- All brand colors, fonts, and their hex/RGB values are authoritative — do not change them
- The "Base" preset values are intentional starting points agreed on with the client
- Sample text content is realistic housing policy language — keep it domain-appropriate
- The figure/chart placeholder uses a 1.618:1 (golden ratio) aspect ratio on a white background, full content width
- Numeric input fields should be wide enough to show 3 digits plus stepper arrows (currently 56px)
