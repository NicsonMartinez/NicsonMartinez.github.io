// Resume content (R-018). Source: the resume gist
// https://gist.github.com/NicsonMartinez/a76dc6f4da6b8e482bfa1ad5abed717b,
// which matches Nicson_Martinez_Resume_12_2_26.pdf. The summary leaves out the
// "Targeting…" sentence (D-017). Keep this in sync with the gist and the PDF.

export type Link = { label: string; href: string };

export type Role = {
  title: string;
  organization: string;
  location: string;
  dates: string;
  // Each bullet is plain text; `links` are shown after the bullet they belong to.
  bullets: { text: string; links?: Link[] }[];
};

export const resume = {
  location: 'New York, NY',
  email: 'martineznicson@gmail.com',
  summary:
    'Software engineer with 6+ years at Microsoft building production software, cloud infrastructure, and data platforms for Microsoft Teams. Maintained Synapse pipelines processing 2 billion rows (1 TB) a day, led tooling that helps diagnose issues for 320 million active users, and cut delivery time for a representative project 90% (20 days to 2) with a spec-driven agentic workflow.',
  skills: [
    'C#/.NET',
    'Python',
    'TypeScript',
    'React',
    'Azure (Synapse, ADLS, Cosmos DB, Data Explorer/Kusto)',
    'Distributed Data Pipelines',
    'Infrastructure as Code (C# IaC, ARM)',
    'Azure DevOps and CI/CD',
    'LLM Agents and Spec-Driven Workflows',
    'GitHub Copilot CLI',
    'Claude Code',
    'Privacy and Compliance (EU Data Boundary)',
    'Technical Documentation',
    'Customer-Facing Communication (English, Spanish)',
  ],
  experience: [
    {
      title: 'Software Engineer, Microsoft Teams Data Platform (IC3)',
      organization: 'Microsoft Corporation',
      location: 'New York, NY',
      dates: '07/2020 – 09/2026',
      bullets: [
        {
          text: 'Built a spec-driven agentic workflow that gives coding agents implementation context from Markdown and keeps a readable spec in sync with the code; with Copilot CLI it cut delivery time on a representative project 90% (20 days to 2).',
        },
        {
          text: 'Maintained Azure Synapse pipelines that process 2 billion rows (1 TB) every day into ADLS files for policy and user metrics.',
        },
        {
          text: "Led development of C# and TypeScript/React troubleshooting tools used by about 100 employees to diagnose issues affecting Teams' 320 million active users.",
        },
        {
          text: 'Led provisioning and Azure DevOps CI/CD for 5 sovereign cloud projects and moved deployment definitions into a reusable C# IaC framework.',
        },
        {
          text: 'Kept a production service compliant by continuously updating permissions and data access controls for EU Data Boundary requirements.',
        },
      ],
    },
    {
      title: 'Software Engineer, LEAP Apprenticeship Program',
      organization: 'Microsoft',
      location: 'Redmond, WA',
      dates: '02/2020 – 06/2020',
      bullets: [
        {
          text: 'Helped diagnose Teams and Skype for Business calls during COVID-19, wrote unit tests in React and C#, deployed an app on Azure App Service with Azure AD auth, and contributed to a C# data obfuscation API.',
        },
      ],
    },
    {
      title: 'Release Management Engineer, Sirius XM',
      organization: 'IntegraTouch',
      location: 'Rochester, NY',
      dates: '01/2020 – 02/2020',
      bullets: [
        {
          text: 'Managed testing, performance, and production releases for SiriusXM-Pandora applications in a Linux and Docker environment and developed a Python GUI which automated deployment configurations.',
        },
      ],
    },
    {
      title: 'Software Developer, Internship',
      organization: 'Prosper IT Consulting',
      location: 'Portland, OR',
      dates: '08/2019 – 10/2019',
      bullets: [
        {
          text: 'Contributed to multiple Agile software development projects, building features for a C# ASP.NET MVC application using Entity Framework and SQL, and developing a Python/Django flight-search application integrated with the Amadeus API for real-time flight data.',
          links: [
            { label: 'Management Portal write-up', href: 'https://gist.github.com/NicsonMartinez/7e713a191247dbd63a5552a18b3dd356' },
            { label: 'TravelScrape write-up', href: 'https://gist.github.com/NicsonMartinez/a2622d0747668e8ce25fb5206263e2e1' },
          ],
        },
      ],
    },
  ] satisfies Role[],
  education: [
    { degree: 'B.S. Computer Information Systems', school: 'SUNY Brockport', date: 'December 2015' },
    { degree: 'Software Developer Bootcamp', school: 'The Tech Academy, 1,000+ hours', date: 'August 2019' },
  ],
  // Published without a date in the name (D-018).
  pdfFileName: 'Nicson_Martinez_Resume.pdf',
} as const;
