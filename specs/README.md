# Specs

Each feature = `specs/NNN-short-name.md`, based on `TEMPLATE.md`.

Process: **Spec -> Review -> Implement -> Verify**
1. Write the spec (status Draft) and resolve open questions.
2. The user approves it (Approved); no code before that.
3. Implement following the task list, ticking `[x]`.
4. Verify the acceptance criteria (`npx tsc --noEmit`, `npm run build`, manual check), then set status to Implemented.
If the spec turns out to be wrong during implementation, update the spec first, then the code.
