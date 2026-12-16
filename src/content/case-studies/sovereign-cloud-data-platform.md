*Microsoft Teams Data Platform · Azure Synapse, ADLS, Azure Data Explorer (Kusto), C# Infrastructure as Code, Azure DevOps CI/CD*

**NOTE:** This write-up describes my work at a high level to showcase it in my portfolio. The diagrams were created from scratch, from memory, and are simplified views of the architecture, not internal documents.

## The system (a team effort)

Our team ran Azure Synapse pipelines that process about **2 billion rows (1 TB) a day**. Jobs in several layers take data from upstream partner teams, organize it, split it by region, and write it into structured datasets. Downstream teams depend on those datasets, and we also load them into **Kusto** to build charts and metrics for our partners. A partner team provided the framework that schedules and runs the jobs (the orchestration), so other teams could easily **add their own jobs for their services**.

```mermaid
flowchart LR
  UP[Upstream partner data] --> JOBS[Synapse jobs<br/>layered processing]
  ORCH[Partner team's<br/>orchestration framework] -.runs.-> JOBS
  JOBS --> DS[(Regional structured datasets · ADLS)]
  DS --> DOWN[Downstream teams]
  DS --> K[(Kusto)]
  K --> M[Charts and metrics<br/>for partners]
```

> *Data flow: the team's system that I extended to new clouds.*

## My part: the infrastructure

The platform already ran in public-cloud dev and prod environments, plus some government environments. My job was to bring it to new **sovereign clouds**, including **China and air-gapped clouds**, and make future expansions easy.

## The problem

* **Not everything was automated.** Some resources, such as a brand-new Synapse workspace, had clearly been set up by hand in the past. The code couldn't recreate them, and nobody could trace how the existing environments had been built.
* **Our team can't touch what it deploys.** In government and air-gapped clouds, we can only deploy and provision the resources. After that, only engineers with security clearance can access them. Every manual step becomes work for those cleared engineers, so the more we automated, the better: the goal was for them to do as little as possible to get things running.
* **Every cloud is different.** Clouds have different endpoints, separate access and approval processes, rules about where data must stay, and features that are missing in some of them. Much of what gets deployed isn't visible to us, so it has to be set up correctly and compliantly from the start.

## What I did

* **Automated Synapse workspace provisioning.** Parts of the workspace setup had likely been done by hand, so the code couldn't recreate it. I automated provisioning of the workspace and its resources, so standing one up in a new environment is simple and traceable.
* **Reorganized the infrastructure as code.** Each new cloud still needs some code changes, but the code is now structured in a consistent, predictable way that's easy for engineers and AI coding tools to understand and extend. That sets up the next phase: making new clouds purely configuration-based.
* **Added deployment stages for each new cloud.** Each environment has its own stage in the Azure DevOps pipelines. I added and configured stages for the new sovereign clouds, accounting for each cloud's own endpoints and approval process.

```mermaid
flowchart LR
  IAC[C# infrastructure as code] --> ADO[Azure DevOps<br/>deployment stages]
  ADO --> PUB[Public cloud<br/>dev / prod]
  ADO --> GOV[Government clouds]
  ADO --> CN[China cloud]
  ADO --> AG[Air-gapped clouds]
```

> *Deployment: my part. One codebase, with its own deployment stage for each cloud.*

## Results

* **The first new cloud took about 1–1.5 months. After my changes, each new cloud took about a week,** not counting outside delays such as approvals.
* **The platform launched in the new sovereign clouds on schedule.**
* **Cleared engineers had minimal manual work,** because environments are defined in code that can be traced and rebuilt.
