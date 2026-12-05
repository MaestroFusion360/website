# MaestroFusion360 Website

Personal portfolio built with SvelteKit 3, Svelte 5, TypeScript and Tailwind CSS 4, exported as a static PWA.

Live: <https://maestrofusion360.github.io/website/>

## Development

Use Node.js 24.15 or newer in the Node 24 release line (see .nvmrc), or Node.js 26+.

```sh
npm ci
npm run dev
```

Open <http://localhost:5173/website/>.

## Project catalog

The single typed source is [src/lib/data/projects.ts](src/lib/data/projects.ts). It contains English and Russian descriptions, repository links and optional screenshots or videos for these projects:

- [MiniCAD](https://github.com/MaestroFusion360/minicad-site)
- [svelte-comp](https://github.com/MaestroFusion360/svelte-comp)
- [Easy G-Code Plot](https://github.com/MaestroFusion360/easy_gcode_plot)
- [CAD/CAM Tools for VS Code](https://github.com/MaestroFusion360/cadcam-vscode) ([VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=MaestroFusion360.cadcam-vscode))
- [DXF Viewer](https://github.com/MaestroFusion360/dxf-viewer)
- [Planning](https://github.com/MaestroFusion360/task_planning)
- [SmartPost](https://github.com/MaestroFusion360/SmartPost)
- [CNC Calc](https://github.com/MaestroFusion360/calc-cnc-pwa)
- [DrillCalc](https://github.com/MaestroFusion360/DrillCalc)
- [mini-tools](https://github.com/MaestroFusion360/mini-tools)
- [Fusion Script Console](https://github.com/MaestroFusion360/FusionScriptConsole)
- [BackupProject](https://github.com/MaestroFusion360/BackupProject)

Cards and Schema.org metadata use this catalog. Edit it directly; no Python editor or generated JSON/TypeScript copies are needed. The MiniCAD and Easy G-Code Plot demos are streamed from their project websites.

## Structure

- src/lib/data/projects.ts - project data and types.
- src/lib/data/technologies.ts - the 16 primary tools from the profile README, with local icons.
- src/lib/ - reusable Svelte components and DOM tests.
- src/routes/components/ - page sections.
- src/routes/schema.ts - JSON-LD derived from the catalog.
- src/stories/ and .storybook/ - component stories.
- vite.config.ts - SvelteKit, static adapter, base path and Vitest configuration.
- src/service-worker/ - native SvelteKit offline cache; static/manifest.webmanifest - PWA metadata.

The page supports English/Russian and light/dark themes with localStorage persistence.

## Commands

- npm run check - Svelte and TypeScript checks.
- npm run lint - Prettier and ESLint.
- npm run format - format source files.
- npm test - DOM and Node tests.
- npm run validate - checks, lint, tests and production build.
- npm run build - static site in build/.
- npm run preview - preview the production build.
- npm run storybook - component development.
- npm run build-storybook - static Storybook build.

Optional browser tests require Playwright Chromium. Install it with npx playwright install chromium, then set VITEST_BROWSER=1 when running npm test.
To use an installed Microsoft Edge instead, also set PLAYWRIGHT_CHANNEL=msedge.

TypeScript stays on the latest compatible 6.0 release because typescript-eslint currently requires TypeScript <6.1.

## GitHub Pages

[.github/workflows/pages.yml](.github/workflows/pages.yml) is adapted from [calc-cnc-pwa](https://github.com/MaestroFusion360/calc-cnc-pwa/blob/main/.github/workflows/pages.yml).

Pushes to main run validation, build Storybook, upload build/ and deploy through GitHub Pages Actions. Pull requests targeting main run the same checks without deploying. Manual runs deploy only when main is selected.

In repository Settings - Pages, set Source to GitHub Actions. No gh-pages or static publishing branch is needed. The site and PWA share the /website/ base path.

## License

MIT - see [LICENSE.md](LICENSE.md).
