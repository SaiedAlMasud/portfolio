# Project & Development Guidelines

## Project Context
- `SPEC.md` is the source of truth. `PROGRESS.md` tracks completed work.
- The root is an existing Vite + React (JavaScript) project. Do not create a new one.
- `Old porfolio/` is the previous HTML/Tailwind/JS site. Use it for content and assets only.

## Session Workflow & Context Management
- **Session start:** Read `PROGRESS.md` first (create it if missing), then only the relevant sections of `SPEC.md` and the files needed for the current phase.
- **Execution cycle:** Complete one phase at a time, then:
  1. Run `npm run build` and fix any errors (skip for documentation-only work).
  2. Update `PROGRESS.md`.
  3. Stop and report.
- **Progress log:** Keep `PROGRESS.md` under 200 lines by summarizing older entries.
- **Old site:** Read it once, record useful findings in `PROGRESS.md`, and reread only if a task needs it. Skip `node_modules` and `dist`.

## Code Quality & Architecture
- Keep components under ~300 lines.
- Edit existing files incrementally instead of rewriting them.
- Check library versions in `package.json` and follow the matching documentation.

## Content Integrity
- Do not invent facts, skills, numbers, links or work experience.
- If information is missing, add a `TODO:` comment and tell me.
- If `SPEC.md` and the old site disagree, follow `SPEC.md`.
- Never copy secrets (API keys, tokens, credentials) or unverifiable numbers/stats from the old site.

## Git & Asset Safety
- Work on the `redesign` branch. Before the first code change, make sure the existing state is committed.
- Never edit or delete anything in `Old porfolio/`, including the CV. Copy needed assets into `public/`.