*Microsoft Teams Data Platform, then this site · AI coding agents (GitHub Copilot CLI, Claude Code), Markdown specs, React, TypeScript, GitHub Actions*

**NOTE:** This write-up describes my work at Microsoft at a high level to showcase it in my portfolio. The part about this site is the real setup, and anyone can read it in the [site's repo](https://github.com/NicsonMartinez/NicsonMartinez.github.io).

## Summary

At Microsoft, I built a spec-driven workflow for AI coding agents: a Markdown spec that people and AI both edit, kept in sync with the code, so the agent always knows what it built and why. It's an agentic workflow built to keep the engineer in the loop: the engineer steers through the spec, and the AI does the building.

**The site you're reading right now was built this way.** To show how the workflow works in practice, I rebuilt my portfolio with **Claude Code** as the AI coding agent: the spec says what the site does, Claude Code writes all the code, and I review every change before it ships. The [spec](https://github.com/NicsonMartinez/NicsonMartinez.github.io/blob/main/SPEC.md), the [rules the AI follows](https://github.com/NicsonMartinez/NicsonMartinez.github.io/blob/main/CLAUDE.md) and every [pull request](https://github.com/NicsonMartinez/NicsonMartinez.github.io/pulls?q=is%3Apr+is%3Amerged) are public, so you can check it yourself.

---

## The problem

AI coding agents are fast, but working with them raises a few problems:

- **Agents forget.** Each new session starts without the context of what was built before, why it was built that way, and what's still missing.
- **Engineers lose track.** A large diff from an agent doesn't explain itself. It's hard to tell what changed in plain terms, and whether it's what was intended.
- **There's no single source of truth.** What the system should do lives in chat messages, tickets and people's heads, so the code can drift from what was intended without anyone noticing.
- **Collaboration is hard.** A new engineer, a reviewer or a fresh AI session each has to rebuild the context from scratch.

## What spec-driven development solves

**The spec** is a Markdown (`.md`) file in the repo, such as `SPEC.md`, that describes **what** the system does, in plain words: its requirements, open questions, and the decisions behind it. It's written for people to read, and it's the main file that both engineers and the AI edit.

Next to it, **architecture docs** (also Markdown files) describe **how** it's built: for a React app, which components exist, which is the parent and which are the children, and why the main technical choices were made.

The one rule that ties it together: **the AI updates the spec and the docs in the same change as the code**, so the record of what was built never falls behind.

That answers each problem:

- **Agents forget → the spec is their context.** Every session starts by reading the spec and the docs, not from memory.
- **Engineers lose track → the spec keeps track of the work.** Anyone can see what's been built, what's left, and why, without reading the code. Reviews start with the spec's changes in plain words.
- **No single source of truth → the spec is the source of truth.** If the spec and the code disagree, the spec says what was intended. That also **helps detect issues when they're introduced**: a change that doesn't match the spec stands out in review, before it ships.
- **Collaboration is hard → everyone works from the same file.** Engineers and AI agents share one context, so a new engineer, a reviewer or a fresh AI session all start in the same place.

The engineer stays in the loop by steering through the spec. They add what they want to it, and the AI builds what's missing, updating the code, the spec and the architecture docs together.

```mermaid
---
config:
  flowchart:
    nodeSpacing: 60
    rankSpacing: 80
    padding: 20
    wrappingWidth: 400
---
flowchart TB
  engineer(["`🧑‍💻 **Engineer**
  writes the requirements`"])
  spec["`📄 **SPEC.md**
  requirements + decisions`"]
  rules["`📋 **Instructions file**
  e.g. CLAUDE.md, copilot-instructions.md`"]
  agent(["`🤖 **AI coding agent**
  builds from the spec`"])
  review(["`🧑‍💻 **Engineer**
  reviews and approves the code`"])
  merge["`🚀 **Merge and deploy**`"]
  engineer --> spec --> agent
  rules --> agent
  review -- "changes" --> spec
  agent -- "code, SPEC.md and architecture docs<br/>updated together" --> review
  review -- "approved" --> merge
```

> The loop: changes go into the spec first, and the AI builds from it.

**NOTE:** I created this diagram myself to illustrate the workflow. It isn’t a Microsoft diagram or an internal document.

---

## At Microsoft

**The problem we had:** we used AI coding agents to build metrics on the Microsoft Teams Data Platform, and a single metric could mean a lot of code. One metric might require changing several jobs, for example to keep records consistent from one dataset to another. That made it hard for an engineer to understand what a change actually did.

The context was also spread out. We worked with partner teams and checked with them that they were satisfied with a metric's logic and its consistency, so we didn't always have the full picture in one place. We had to piece the context together, talk it through with partners, and then move forward. Without a spec, that was slow and difficult.

**How the spec helped:**

- **One spec per metric.** Each spec described the metric's current state in plain words, not a history of changes, so the context lived in one place instead of being rebuilt each time.
- **Engineers didn't have to read all of the code to understand a change.** The spec said what the metric was supposed to do. To check the code, we changed the job's logic and ran it until the data met the consistency threshold we had set.
- **The AI updated the spec in the same change as the code**, so the spec and the code never drifted apart.
- **The result:** coding agents, working through GitHub Copilot CLI, got their implementation context from Markdown context files, and the spec stayed readable and in sync with the code.

**What I learned:** splitting work into smaller pieces keeps each change easier to review, and I applied that while building this site. For the metrics we were building, though, that wasn't always possible in practice: a change often had to touch several jobs at once to stay consistent. That's exactly where the spec earns its place, because it gives the reviewer a short, readable summary of a change that's too big to read line by line.

---

## How I built this site

I rebuilt my portfolio from scratch in React and TypeScript, with an AI coding agent (Claude Code) writing all the code. Everything below is public in the [site's repo](https://github.com/NicsonMartinez/NicsonMartinez.github.io). Three kinds of files drive the work:

| File | What it holds |
|---|---|
| [`SPEC.md`](https://github.com/NicsonMartinez/NicsonMartinez.github.io/blob/main/SPEC.md) | **What** the site does: requirements with IDs and checkboxes, open questions, and product decisions with a one-line "why" |
| [`docs/architecture/`](https://github.com/NicsonMartinez/NicsonMartinez.github.io/tree/main/docs/architecture) | **How** it's built: components, styling, deployment, and the reasons for technical choices |
| [`CLAUDE.md`](https://github.com/NicsonMartinez/NicsonMartinez.github.io/blob/main/CLAUDE.md) | The rules the AI follows on every change |

The rules in `CLAUDE.md` are the heart of it:

- Read the spec and the relevant docs before changing anything.
- Build only what's unchecked. **Requests made in chat go into the spec first**, then get built.
- In the same change: check off finished requirements, update the docs, and mention the requirement IDs in the commit and pull request.
- Ask instead of guessing, and never invent facts, numbers or dates in the site's content.

A typical change looks like this. For the resume page, I added two requirements (R-018 for the page, R-019 for the PDF download), answered the agent's open questions in the spec, and let it build. The [pull request](https://github.com/NicsonMartinez/NicsonMartinez.github.io/pull/3) contained the page, the spec with both requirements checked off, and updated architecture docs. One temporary decision was removed too, because it no longer applied.

### Changes I made along the way

The first version of the method didn't survive contact with a real project unchanged. These adjustments came up while building:

1. **The spec describes the current state, not a log.** My first idea was for the spec to track what the AI changed and when. I switched it to what the site does and why, because git already keeps the history, and a log in the spec would only grow.
2. **Decisions had to be kept short.** Early on, one pull request added four decisions at once. At that pace the decisions section would have become the longest part of the spec. I raised the bar:
   - The spec keeps only **product decisions**: choices about what the site is or shows, which someone might reverse without knowing why (for example, dropping an old bootcamp project from the site).
   - **Technical choices** (the build tool, fonts, which color goes where) moved to the architecture docs, next to the code they explain.
   - **Temporary decisions are removed** once they're resolved. Git keeps them if anyone needs them.
3. **One spec, split only when needed.** Because of the review problem at Microsoft, the spec starts as a single file, with a rule to split it only if changes get too hard to review or the spec gets hard to follow.
4. **Nothing ships without my review.** At first, finished changes were pushed right away. I changed the rule: every change is built and run locally, I review it, and only then does it get pushed.
5. **Small requests still go through the spec.** When I changed my mind mid-change, for example renaming "Case studies" to "Featured work" and adding a diagram to each card, those became new requirements in the spec before any code changed.

---

## Pros and cons

**What works well**

- **Context survives between sessions.** The rebuild ran across several long AI sessions. Each one picked up from the spec and the docs instead of from memory.
- **Reviews are easier.** I read the spec diff first to see what changed in plain words, then check the code against it.
- **Questions get answered before code is written.** Open questions live in the spec, so unclear requirements stop the work instead of turning into guesses.
- **Issues show up early.** Checking each change against the spec makes it easier to spot when something drifts from what was intended.
- **Decisions keep their reasons.** A one-line "why" stops the same question from being reopened later.

**What it costs**

- **Overhead on tiny changes.** Splitting one skill into two on the resume page didn't need a spec change, and forcing it would have been noise. The rules need judgment about what's spec-level.
- **The spec grows unless it's pruned.** Without the decisions rule, it would have turned into a changelog.
- **Docs can be wrong too.** At one point the styling doc claimed something about animations that the code didn't actually do. The AI writes the docs, so they need the same review as the code.
- **IDs get gaps.** Decisions that moved or were removed leave holes in the numbering. That's a fair trade for a short spec, but it looks odd at first.

---

## Results

- This site was built through more than a dozen small [pull requests](https://github.com/NicsonMartinez/NicsonMartinez.github.io/pulls?q=is%3Apr+is%3Amerged), each one tied to requirement IDs in the spec, and each one reviewed locally before it was pushed.
- The spec stayed short enough to read in a few minutes, because technical choices and temporary decisions don't live in it.
- Anyone, a person or an AI agent, can open `SPEC.md` and see what the site does, what's left to build, and why it looks the way it does.

## My role

At Microsoft, I built the spec-driven workflow and used it with GitHub Copilot CLI. For this site, I wrote and maintain the spec, set the rules Claude Code follows (in `CLAUDE.md`), and review every change. Claude Code writes all the code.
