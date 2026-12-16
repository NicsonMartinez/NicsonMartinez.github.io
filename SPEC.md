# Portfolio Spec

This is the source of truth for **what** this site does. The architecture docs in `docs/architecture/` describe **how** it's built.

**How this file works**
- **Humans** add or change requirements and answer open questions. Humans don't edit code.
- **AI** builds every unchecked requirement, then, in the same change, checks it off, records any decisions, and updates the architecture docs.
- This file describes the **current state** and the reasons behind it. Git history records what changed and when.
- Requirement IDs never change or get reused. To drop a requirement, strike it through (`~~R-012 …~~`) and add a decision explaining why.

---

## Goal

A personal portfolio for Nicson Martinez, a software engineer with 6+ years at Microsoft building production software, cloud infrastructure and data platforms for Microsoft Teams. It targets **Senior Software Engineer** and **Forward Deployed Engineer** roles, so it should lead with real-world impact (case studies), not a list of technologies.

**Audience:** recruiters and hiring managers (skim in under a minute), and engineers on interview loops (read a case study in depth).

---

## Requirements

### Foundation
- [x] **R-001** The site is built with React and TypeScript.
- [x] **R-002** Every merge to `main` deploys the site automatically to GitHub Pages. While it's being built, it's previewable at https://nicsonmartinez.github.io/new-portfolio/.
- [x] **R-003** Images used by the gists are served at their current addresses: `/images/management-portal/` and `/images/travelscrape/` (copied from the 2019 site's repo).
- [ ] **R-004** When the site is ready, it takes over https://nicsonmartinez.github.io and the 2019 site goes offline. R-003 must be done first.

### Content
- [x] **R-010** **Intro:** name, "Software Engineer", links to LinkedIn, GitHub and the resume, and this summary: "Software engineer with 7+ years of experience, 6+ of them at Microsoft building production software, cloud infrastructure and data platforms for Microsoft Teams. Lately, I design spec-driven agentic workflows that make AI coding agents reliable teammates."
- [x] **R-011** **Case studies:** the two case studies below, each with a short summary (problem, what I did, headline result) linking to its own page on the site (R-016), plus a placeholder for a third.
  - *Taking a 2-Billion-Row Data Platform to Sovereign Clouds* (headline: new cloud setup went from about 1–1.5 months to about a week)
  - *Decoupling a Call-Diagnostics Tool from a Partner Team's Service* (headline: partner-caused breaking issues went from about 10 a year to zero)
  - *Placeholder:* a write-up on spec-driven development, using this site's rebuild as the example. Marked as coming soon, with no page yet.
- [x] **R-011a** The case studies section is called **Featured work**, with no intro line. The cards go newest first; the coming-soon card goes last until its write-up is published, then moves to the top.
- [x] **R-011c** Each card has a tag saying where the work comes from: **Microsoft** on Sovereign Clouds and Decoupling, and **Microsoft → this site** on the spec-driven card, whose description reads: "A spec-driven workflow I built at Microsoft, now applied to rebuilding this site: a spec that both people and AI coding agents keep up to date."
- [x] **R-011b** Each card shows a design diagram: Sovereign Clouds uses its deployment diagram, Decoupling uses its Phase 2 diagram, and the spec-driven card gets a new diagram of the workflow (spec → AI agent → code and docs → my review → merge).
- [ ] **R-012** **Skills:** the "Core Skills" line from the resume, shown as a compact list (no cards, no "last updated" dates).
- [ ] **R-013** **Experience:** the four roles from the resume (Microsoft Teams Data Platform, Microsoft LEAP, IntegraTouch, Prosper IT Consulting) with dates, and education.
- [ ] **R-014** **Earlier work:** the Prosper IT Consulting projects (Management Portal, TravelScrape), linking to their gists, presented as earlier work below the case studies. The Pizza Order Drill isn't included.
- [ ] **R-015** **Contact:** email address, LinkedIn and GitHub.
- [x] **R-016** **Case study pages:** each case study has its own page with the full write-up and its diagrams, in the site's design. The content starts from the current gists, word for word:
  - https://gist.github.com/NicsonMartinez/fa028bbef6a99758504cb06feabf4e9f
  - https://gist.github.com/NicsonMartinez/b8c2c07d736ed92ef718901fb91f02c8
- [ ] **R-017** Once the case study pages are live, each gist starts with a line pointing readers to the page on the site.
- [x] **R-018** **Resume page:** the full resume as a page on the site. The content comes from the resume gist (https://gist.github.com/NicsonMartinez/a76dc6f4da6b8e482bfa1ad5abed717b), which matches `Nicson_Martinez_Resume_12_2_26.pdf`, except the summary leaves out the sentence "Targeting Senior Software Engineer and Forward Deployed Engineer roles." The intro's resume link (R-010) goes here.
- [x] **R-019** **Resume download:** the resume page offers `Nicson_Martinez_Resume_12_2_26.pdf` as a download, published under the name `Nicson_Martinez_Resume.pdf`.

### Design
- [x] **R-030** A fresh design (nothing carried over from the 2019 site) built on a navy blue, brown and beige palette.
- [x] **R-031** Supports light and dark mode. It follows the visitor's system setting by default, and a button lets them switch.

### Quality
- [ ] **R-020** Works well on phones, tablets and desktops.
- [ ] **R-021** Accessible: meaningful image descriptions, readable contrast, usable with a keyboard.

---

## Open questions

*Answer these by editing this section. AI moves the answers into requirements and decisions, then removes the question.*

*None right now.*

---

## Decisions

*Product decisions only: choices about what the site is or shows that someone might reasonably reverse without knowing why. Technical choices belong in `docs/architecture/`. Keep each one short. Remove a decision once it's reversed or no longer relevant; git keeps the history.*

- **D-001 · Rebuild in React and TypeScript instead of updating the 2019 site** (R-001)
  Why: the 2019 site reflects bootcamp-era work, and building the new one in React and TypeScript demonstrates skills listed on the resume.
- **D-002 · Build in a new repo, then take over the main address** (R-002, R-004)
  Why: a new repo starts with a clean history, and the 2019 site stays live until the new one is ready. The resume, LinkedIn and gists link to https://nicsonmartinez.github.io, so the new site must end up there. The switch is done by renaming repos: the 2019 repo moves aside, and this repo is renamed to `NicsonMartinez.github.io`.
- **D-003 · Lead with case studies, not technologies** (R-011, R-012)
  Why: for senior and Forward Deployed roles, real problems and measurable results say more than a skills list. Skills become one compact line; no cards with "last updated" dates, which aged badly on the 2019 site.
- **D-004 · One spec for the whole site** (this file)
  Why: the site is small. Start with one spec, and split it only if changes get too large to review easily or the spec gets hard to follow.
- **D-005 · Serve the gist images from this site** (R-003)
  Why: the Management Portal and TravelScrape gists load their screenshots from https://nicsonmartinez.github.io/images/. When this site takes over that address, it has to serve the same files at the same paths, or the gists lose their images.
- **D-006 · Take the 2019 site offline after the switch** (R-004)
  Why: it no longer represents current work. Its repo is kept (renamed and made private or archived), so nothing is lost.
- **D-007 · Case studies live on the site; the site is the source of truth** (R-011, R-016, R-017)
  Why: readers stay on the site instead of leaving for GitHub, the case studies match the site's design and work better on phones, and hosting the main content makes the portfolio feel complete. Keeping full copies in two places would let them drift apart, so the site holds the real version and the gists point to it.
- **D-008 · A fresh design in navy blue, brown and beige** (R-030)
  Why: the new site marks a clean break from the 2019 one. The palette is Nicson's choice.
- **D-009 · Resume as both a page and a PDF** (R-018, R-019)
  Why: a page is quick to read on any device, and a PDF is what recruiters need to save or attach.
- **D-010 · Drop the Pizza Order Drill** (R-014)
  Why: it was a bootcamp exercise and doesn't reflect current work. The Prosper IT Consulting projects stay as earlier work because they were real team projects.
- **D-011 · Show a placeholder for the spec-driven development case study** (R-011)
  Why: this rebuild is the example for that write-up, so it can't be finished until the site is. A "coming soon" card signals it's on the way.
- **D-019 · Featured work, newest first, with the coming-soon card last** (R-011a)
  Why: recent work is most relevant, so it goes first. "Featured work" avoids calling a section "Portfolio" on a portfolio site. A placeholder at the top would make unfinished work the first thing visitors see, so it stays last until it's written.
- **D-021 · Tags show where each piece of work comes from** (R-011c)
  Why: a tag per card makes it clear which work was done at Microsoft, so the section needs no intro line. Each Microsoft write-up already says it's described at a high level in its own note. The spec-driven method was built at Microsoft and is shown here on this site, which "Microsoft → this site" says in three words.
- **D-020 · A diagram on each card** (R-011b)
  Why: a picture of the system shows the shape of the work at a glance and makes the section more inviting than text alone.
- **D-017 · The resume page leaves out the "Targeting…" sentence** (R-018)
  Why: naming the roles you're targeting suits a resume sent to a specific employer, but reads differently on a public page. The PDF keeps it.
- **D-018 · The resume PDF is published without a date in its name** (R-019)
  Why: the download link stays the same when the resume is updated, and visitors don't see a date that can make it look old.
