# How to work in this repo

This repo uses **spec-driven development**. `SPEC.md` is the source of truth for what the site does. Humans change the spec; AI makes all the code changes and keeps the spec and architecture docs in sync.

## Before changing anything
1. Read `SPEC.md` in full.
2. Read the files in `docs/architecture/` that relate to the change.

## Doing the work
- **Build only what the spec asks for.** Work on unchecked requirements. Don't add features the spec doesn't describe.
- **Requests made in chat go into the spec first.** If someone asks for something that isn't in `SPEC.md`, add it as a new requirement (next free ID, in the right section), then build it.
- **Keep changes small and reviewable.** Prefer a few requirements per change. If a requirement is large, split it into smaller ones in the spec first.
- **Ask, don't guess.** If a requirement is unclear or conflicts with another one, add it to "Open questions" in the spec and ask instead of picking an answer.

## In the same change as the code, always
1. **Check off** each requirement you completed in `SPEC.md`. If only part is done, leave it unchecked and split what's left into its own requirement.
2. **Record decisions.** If you (or a human) made a choice the requirements don't spell out, add or update an entry under "Decisions" with the reason, using the next free `D-` number. Building a requirement exactly as written doesn't need an entry. If a change reverses a decision, update or remove it.
3. **Update `docs/architecture/`** so it matches the code: components, styling, deployment, and anything new worth explaining.
4. **Mention the requirement and decision IDs** in the commit message and pull request description. Git history is the record of what changed and when; the spec doesn't repeat it.

## What goes where
- `SPEC.md`: **what** the site does (requirements) and **why** (decisions), as it stands now. No implementation details.
- `docs/architecture/`: **how** it's built: component tree, file layout, styling approach, build and deployment.

## Content rules
- Don't invent facts, numbers or dates. Content comes from the spec, the resume or the linked gists. If something is missing, ask.
