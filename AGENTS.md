# AGENTS.md

## Project Instructions

Before beginning any task, retrieve and read the shared engineering instructions available
at:

<https://raw.githubusercontent.com/vanam-san/agents.md/2b92b2fa66b8c06be94765099c0b37e56f379339/AGENTS.md>

The address names one commit, so the instructions change only when this file does. To take
a newer version, review it and update the commit here.

Follow those instructions together with the project-specific requirements defined in this
file.

If the shared instructions cannot be retrieved, report the issue before proceeding.

See also the [original reference](https://github.com/jarmos-san/agents.md) and the [AGENTS.md format guide](https://agents.md/).

## Setup and checks

- Use Node.js 22.12 or newer and Bun. Install with `bun install --frozen-lockfile`. Use `bun.lock` for dependency resolution. Do not add an npm lockfile.
- Use `bun run dev` for local development and `bun run build` for Astro checks, the production build, and Pagefind indexing. Use `bun run preview` to verify production search.
- Run `bun run format:check` for formatting. Match the existing two-space indentation, double quotes, and omitted semicolons in TypeScript and JavaScript.

## Project layout

- Astro routes live in `src/pages/`. Shared layouts, components, and styles live in their corresponding directories under `src/`.
- Content collections are declared in `src/content.config.ts` and loaded from `src/content/`. Site identity and navigation live in `src/consts.ts`.
- Markdown processing is configured in `astro.config.ts`. Adjust the existing plugins in `src/lib/` when changing rendering behavior.

## Generated documentation

- See [doc/](doc/README.md) for the Mermaid architecture diagram, technology and dependency versions, technical log, and release log.
- Before completing approved work, review any provisional entries against their first-parent diffs and add concise descriptions keyed by full commit hash in `scripts/commit-summaries.json`. Regenerate with `node scripts/update-docs.mjs` and verify the affected pages against their sources.
- Use Conventional Commits. The automatic refresh uses the subject as a provisional description until a diff review is recorded.
