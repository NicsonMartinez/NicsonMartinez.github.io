// Site content that more than one component uses. Facts come from the resume
// (Nicson_Martinez_Resume_12_17_26.pdf); don't add facts that aren't there.
// The intro summary is written for the site and set word for word in SPEC.md (R-010).

export const profile = {
  name: 'Nicson Martinez',
  title: 'Software Engineer',
  summary:
    'Software engineer with 7+ years of experience, 6+ of them at Microsoft building production software, cloud infrastructure and data platforms for Microsoft Teams. Lately, I design spec-driven agentic workflows that make AI coding agents reliable teammates.',
  links: {
    linkedIn: 'https://www.linkedin.com/in/nicsonm/',
    gitHub: 'https://github.com/NicsonMartinez',
    email: 'mailto:martineznicson@gmail.com',
    siteRepo: 'https://github.com/NicsonMartinez/NicsonMartinez.github.io',
  },
  // The footer on every page (R-022).
  footerLine: 'This site was built with a spec-driven agentic workflow and Claude Code.',
  // The Get in touch section (R-015).
  contactLine: "Interested in working together? I'd love to hear from you.",
} as const;
