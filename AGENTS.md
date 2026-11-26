# Repository Guidelines

## Project Structure & Module Organization

GMS / ARC is an Astro 7 static site for Gitamo Microelectronics Solutions. `src/pages/index.astro` defines the page shell and home view. `public/scripts/legacy.js` holds content data, hash routing, and interactions such as the inquiry form. Shared design tokens live in `src/styles/tokens.css`, with layout and component styles in `src/styles/legacy.css`.

Brand assets live in `public/brand/`. The internal prototype in `reference/` is Git-ignored. See `docs/DEPLOYMENT.md` for hosting configuration.

## Build, Test, and Development Commands

Use Node.js 22.12 or later and npm. CI uses Node.js 24.

- `npm ci` installs dependencies from the lockfile.
- `npm run dev` starts Astro’s local development server.
- `npm run build` generates the static site in `dist/`.
- `npm run preview` serves the built site locally.
- `npm run cf:preview` builds the site and starts a local Cloudflare Workers preview.

## Coding Style & Naming Conventions

Match the surrounding indentation in existing files. Use two spaces for new formatted CSS, kebab-case for CSS classes and custom properties, and camelCase for JavaScript functions and local variables. Reuse shared design tokens for brand colors and keep hash links synchronized with the browser-side router. The repository has no configured linter or formatter.

## Testing Guidelines

CI runs `npm ci` and `npm run build`. There is no automated test suite or coverage threshold. `npm run check` requires `@astrojs/check` and TypeScript, which are absent from the lockfile. For UI changes, preview the build at desktop and mobile widths. Exercise affected hash links and interactions, including local brief generation when editing the inquiry form.

## Commit & Pull Request Guidelines

The initial commit uses a Conventional Commits-style subject. Follow that pattern with a short, specific subject such as `fix: restore mobile menu focus`. In pull requests, summarize the change, list verification steps, link relevant issues, and include screenshots for visible changes.
