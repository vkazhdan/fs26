# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

«Побачення» — a couples' date-planning app (Next.js 15 App Router, React 19, Tailwind 4, `better-sqlite3`). All UI text and seed content are in Ukrainian; keep new user-facing strings in Ukrainian.

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm start
npx tsc --noEmit   # type-check (strict); there is no lint or test setup
```

There is no test runner or linter configured.

## Architecture

- **Database** (`src/lib/db.ts`): a single `better-sqlite3` connection, cached on `globalThis._db` so Next dev hot-reload doesn't open duplicates. Schema is created inline with `CREATE TABLE IF NOT EXISTS` (no migration system — schema changes to existing tables need manual handling) and seeded from `src/lib/data.ts` (`QUESTIONS`, `IDEAS`) via `INSERT OR IGNORE` on every startup; `text`/`title` are `UNIQUE`, so editing seed text adds a new row rather than updating the old one. DB file: `data/pobachennya.db` (WAL mode, gitignored). `better-sqlite3` is listed in `serverExternalPackages` in `next.config.mjs` — keep it there.
- **Domain model**: a `dates` row is either `TALK` (linked to ordered questions through `date_questions`) or `IDEA` (references one `ideas` row). Status is `PLANNED` → `DONE`; marking done records `done_at`, `rating`, `review`. `photos` rows point at files in `uploads/` (gitignored; served only through `/api/photos/[id]`, which uses `path.basename` on the stored filename). Photos and date_questions cascade on date delete.
- **Suggestions** (`src/lib/suggestions.ts`): random picks that prefer questions/ideas not yet used in any date, falling back to the full bank when exhausted; the client passes `exclude` ids to get a "reroll".
- **API routes** (`src/app/api/**`): `dates` (list/create), `dates/[id]` (PATCH to complete/edit, DELETE), `dates/[id]/photos` (multipart upload), `photos/[id]` (GET/DELETE), `suggestions?type=TALK|IDEA&exclude=1,2`. Read routes use `export const dynamic = "force-dynamic"`; dynamic route `params` are Promises (Next 15) and must be awaited.
- **Pages**: `src/app/page.tsx` (history), `new/page.tsx` (create flow), `dates/[id]/page.tsx` (detail). Server components query the DB directly; the client component `src/components/DateActions.tsx` mutates through the API and then calls `router.refresh()`.

## Language

- Technical content is in **English**: specs, code, identifiers, comments, commit messages, PR descriptions, and documentation (including this file).
- User-facing UI strings and seed content stay in **Ukrainian** (see Project).
- In the Claude chat, reply in the language of the user's latest message.

## Spec-driven development

New features and significant changes go through a spec in `specs/` (see `specs/README.md`, template `specs/TEMPLATE.md`). Do not write code until the spec is Approved. A behavior change means updating the spec first, then the code. Specs are written in English.
