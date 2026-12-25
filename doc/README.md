# Repository documentation

- [Architecture](architecture.md) shows the Astro routes, content collections, shared UI, and build pipeline in Mermaid.
- [Technology stack](technology-stack.md) lists runtime requirements, tools, and the exact Bun-locked versions of direct dependencies.
- [Technical log](technical-log.md) records commit hashes, dates, diff-reviewed descriptions, and file changes relative to the first parent. Merge commits include the net changes brought onto that parent. Shallow checkouts identify where history stops.
- [Release log](releases.md) records reachable version tags, tag dates, and selected highlights since the previous tag.

Run `node scripts/update-docs.mjs` to regenerate all four pages. It uses the working tree for package and architecture files and Git history for the logs.

Reviewed descriptions live in `scripts/commit-summaries.json`, keyed by full commit hash. During approved work, review pending commit diffs and add concise descriptions there before regenerating. Automatic refreshes display the subject as a provisional description while a review is pending.

For local refreshes after every commit, enable the repository hook once per clone with `git config --local core.hooksPath .githooks`. If you already use a custom hook path, add `node scripts/update-docs.mjs` to your existing post-commit hook. The refresh updates the working tree and leaves the index alone. A commit's full hash is available after Git creates it.

On branch pushes to `vanam-san/vanam-erudite`, GitHub Actions refreshes the pages and commits any changes in a follow-up commit. The technical log records each generated-only follow-up after the next commit advances the branch, so refreshing immediately after that follow-up leaves the snapshot stable. On release branches, the refresh runs after the tag-and-release job so newly created tags appear in the release log. GitHub Actions needs write access to the target branch. Copies of the template skip both jobs.
