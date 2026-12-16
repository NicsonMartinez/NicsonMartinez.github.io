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
- [ ] **R-001** The site is built with React and TypeScript.
- [ ] **R-002** Every merge to `main` deploys the site automatically to GitHub Pages. While it's being built, it's previewable at https://nicsonmartinez.github.io/new-portfolio/.
- [ ] **R-003** Images used by the gists are served at their current addresses: `/images/management-portal/` and `/images/travelscrape/` (copied from the 2019 site's repo).
- [ ] **R-004** When the site is ready, it takes over https://nicsonmartinez.github.io and the 2019 site goes offline. R-003 must be done first.

### Content
- [ ] **R-010** **Intro:** name, "Software Engineer", a one- or two-sentence summary (from the resume), and links to LinkedIn, GitHub and the resume.
- [ ] **R-011** **Case studies:** the two case studies below, each with a short summary (problem, what I did, headline result) and a way to read the full write-up.
  - *Decoupling a Call-Diagnostics Tool from a Partner Team's Service:* https://gist.github.com/NicsonMartinez/fa028bbef6a99758504cb06feabf4e9f (headline: partner-caused breaking issues went from about 10 a year to zero)
  - *Taking a 2-Billion-Row Data Platform to Sovereign Clouds:* https://gist.github.com/NicsonMartinez/b8c2c07d736ed92ef718901fb91f02c8 (headline: new cloud setup went from about 1–1.5 months to about a week)
- [ ] **R-012** **Skills:** the "Core Skills" line from the resume, shown as a compact list (no cards, no "last updated" dates).
- [ ] **R-013** **Experience:** the four roles from the resume (Microsoft Teams Data Platform, Microsoft LEAP, IntegraTouch, Prosper IT Consulting) with dates, and education.
- [ ] **R-014** **Earlier work:** the Prosper IT Consulting projects (Management Portal, TravelScrape), linking to their gists, presented as earlier work below the case studies.
- [ ] **R-015** **Contact:** LinkedIn and GitHub links.

### Quality
- [ ] **R-020** Works well on phones, tablets and desktops.
- [ ] **R-021** Accessible: meaningful image descriptions, readable contrast, usable with a keyboard.

---

## Open questions

*Answer these by editing this section. AI moves the answers into requirements and decisions, then removes the question.*

1. **Case studies:** should the full case studies live on the site as their own pages, or should the site link to the gists?
2. **Design:** keep the 2019 site's dark, blue-highlight look, or start fresh? Any sites you like the look of?
3. **Light and dark mode:** support both, or one only?
4. **Email:** show your email address on the site, or only LinkedIn and GitHub?
5. **Resume:** show it as a page on the site, offer the PDF to download, or both?
6. **Pizza Order Drill:** keep it under Earlier work, or drop it?
7. **Third case study:** add a placeholder for the spec-driven development write-up (this rebuild), or add it once it's written?

---

## Decisions

*Choices the requirements don't spell out on their own, and why they were made. Keep each one short. If a decision is reversed, update or remove it; git keeps the history.*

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
