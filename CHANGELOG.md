# Changelog

All notable changes to `avant-garde-skills` are documented in this file.

## [1.1.0] - 2026-11-27

### Added
- **Editorial Bold Default & Domain Constraints (`avant-garde-frontend/scripts/constraints.mjs`):** Elevated the default deck from a single warm-beige agency pattern to domain-diverse, usability-safe studio craft, and wired `--domain <saas|ecommerce|editorial|portfolio|wellness>` to inject domain-specific constraint cards.
- **Visual Redesign vs. Incremental Mode:** Separated existing-project handling across `frontend`, `desktop`, `ai-ux`, `mobile-tactile`, and `data-viz` so incremental screens (`Screen 2..N`) enforce `.ui-design-lock.json` while full UI refactors/redesigns intentionally replace visual DNA and re-lock.
- **CLI Enhancements (`bin/cli.mjs`):** Added `--all-agents` install flag, `npx avant-garde-skills test` self-test suite, and full 7-mode audit routing (`web`, `desktop`, `ai-ux`, `sonic`, `shaders`, `dataviz`, `mobile`).
- **External Token Support (`audit-ui.mjs`):** Added `--tokens <css-file>` flag for checking projects whose OKLCH tokens live in an external stylesheet.
- **Extracted `examples/` References:** Moved lengthy boilerplate snippets into `examples/` folders across `avant-garde-frontend`, `avant-garde-desktop`, and `avant-garde-motion-shaders` to reduce LLM context overhead.
- **Script Sync Guard & Expanded Test Suite (`scripts/check-sync.mjs`):** Added `npm run sync:scripts` plus SHA-256 verification and expanded `npm test` to cover CLI, sync-agents, all 7 constraint scripts, and all 7 auditors (19 checks total).
- **v1.1.0 Benchmark Evals:** Added `evals/v2-dumb-prompt-saas` (VECTRA FREIGHT) and `evals/v2-editorial-bold-studio` (KINETIK ACOUSTICS) with desktop and mobile verification captures.

### Changed
- **Anti-Monoculture Layman-to-Studio Translator:** Replaced the fixed single-palette layman mapping with domain-aware selection across Editorial Swiss High-Contrast, Sunlit Architectural Daylight, Obsidian Precision Studio, and Refractive Tactile Atelier, enforcing direct Concept B execution on action prompts and a 1-line Signature Moment declaration.
- **Cross-Skill Standardization:** Unified English-primary specs with bilingual EN/PT layman triggers across all 7 skills, removed contradictory `pill` component naming in favor of `NavSegment`, `segmented control`, `confidence readouts`, and `citation markers`.
- **Clean Packaged `history.md` Logs:** Reset packaged `history.md` files across all 7 skills to header-only templates so fresh npm installations start with an empty anti-repetition log.

### Fixed
- **`bin/cli.mjs`:** Eliminated duplicate banner on default run, restricted automatic installs to detected agent home directories (`~/.gemini`, `~/.claude`, `~/.agents`, `~/.codex`), rejected unknown `--agent` flags with non-zero exit code, and preserved existing user `history.md` logs on update.
- **`audit-ui.mjs`:** Fixed `saas-layout-monoculture` false positives on single-element responsive grids (`md:grid-cols-3 lg:grid-cols-4`), downgraded `oklch-tokens` to `warn` on standalone `.tsx`/`.jsx`/`.ts`/`.js` component files (keeping `error` on directories and stylesheets), and synced `avant-garde-desktop/scripts/audit-ui.mjs`.
- **Cross-Platform Playwright & Formatting:** Removed Windows-specific `--channel=msedge` Playwright flags from `avant-garde-ai-ux` and `avant-garde-sonic-haptics`, and fixed duplicate list numbering in `avant-garde-ai-ux/SKILL.md`.

## [1.0.1] - 2026-11-05

### Added
- Initial public release of the 7 Avant-Garde skills (`frontend`, `desktop`, `motion-shaders`, `data-viz`, `mobile-tactile`, `ai-ux`, `sonic-haptics`), `palette.mjs` (OKLCH + APCA), `design-lock.mjs`, zero-dependency auditors, CLI installer, and benchmark showcase gallery.
