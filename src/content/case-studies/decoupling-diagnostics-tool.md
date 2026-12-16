*Microsoft Teams Data Platform · C#, React, Microsoft Entra ID, Managed Identities, Azure Blob Storage, ADLS, Cosmos DB, Azure Data Explorer (Kusto)*

**NOTE:** This write-up describes my work at a high level to showcase it in my portfolio. The diagrams were created from scratch, from memory, and are simplified views of the architecture, not internal documents.

## Summary

Engineers diagnosing Microsoft Teams call issues relied on a tool owned by a partner team to look up diagnostics that our own service provided. Over two phases, I moved that experience into a front end built for our engineers and then removed the partner team's service from the path entirely. Partner-caused breaking issues dropped from **about 10 in a year to zero** the year after, and keeping the service compliant became much simpler.

---

## Phase 0: The original setup

Engineers looked up a call ID in the partner team's front end. The partner team's server handled authentication and auditing, then called our **data service**, which read diagnostics from Azure storage and returned them for display in the partner team's UI.

```mermaid
flowchart LR
  PUI[Partner team's front end] --> PS[Partner team's server<br/>auth + auditing]
  PS --> DATA[Data service · C#]
  DATA --> BLOB[(Blob Storage)]
  DATA --> ADLS[(ADLS)]
```

> *Phase 0: our data, but a partner team's UI and server in front of it.*

**The problem:** the partner team's UI wasn't designed around how our engineers troubleshoot, and we had no control over the path to our own data.

---

## Phase 1: Our own front end (about a year)

We built a **React web app** backed by a **C# web API**, with menus and views designed for troubleshooting. To ship quickly, the new web API still went through the partner team's server, which kept handling authentication and auditing for us.

```mermaid
flowchart LR
  PUI[Partner team's front end] --> PS[Partner team's server<br/>auth + auditing]
  UI[React web app] --> WEB[Web API · C#]
  WEB -->|authenticates to partner| PS
  PS --> DATA[Data service · C#]
  DATA --> BLOB[(Blob Storage)]
  DATA --> ADLS[(ADLS)]
```

> *Phase 1: engineers used our React app, but every request still went through the partner team's server.*

This setup ran in production for about a year. It worked, but:

* **Two paths to maintain.** Changes had to be kept in sync between our code and the partner team's service.
* **Their changes became our outages.** Whenever the partner team updated or broke their system, ours broke too. We dealt with about **10 partner-caused breaking issues** that year.
* **Compliance got harder.** As security guidelines tightened, a request path crossing another team's service made our service harder to keep compliant.

---

## Phase 2: Decoupling

I redesigned the path so our web API calls our data service **directly**, removing the partner team's server. That meant taking over everything it had been doing for us:

* **Authentication:** moved to **Microsoft Entra ID**. The web API passes the signed-in user's token to the data service, so every request is tied to a real user. The data service uses **managed identities** to reach every data store, with no stored secrets.
* **Auditing:** built our own audit logging. Both the web API and the data service write audit records to **Kusto**, so every request can be traced from the user's action to the data it accessed.
* **More data sources:** extended the data service beyond Blob Storage and ADLS to also query **Cosmos DB** and **Kusto**.
* **Retiring the old path:** removed the partner tool's option to call our API and pointed engineers to our app.

```mermaid
flowchart LR
  UI[React web app] -->|Entra ID sign-in| WEB[Web API · C#]
  WEB -->|user token| DATA[Data service · C#]
  WEB -->|audit records| AUDIT[(Kusto · audit logs)]
  DATA -->|audit records| AUDIT
  DATA -->|managed identity| BLOB[(Blob Storage)]
  DATA -->|managed identity| ADLS[(ADLS)]
  DATA -->|managed identity| COSMOS[(Cosmos DB)]
  DATA -->|managed identity| KUSTO[(Kusto · diagnostics)]
```

> *Phase 2: the partner team's server is gone. Our web API and data service handle authentication and auditing directly, and the data service gathers diagnostics from each store and returns them through the web API to the React app.*

---

## Results

* **No more partner-caused breakages:** from about 10 in a year to **zero** the year after decoupling.
* **Easier compliance:** owning the full path, with fewer trust boundaries, made it much simpler to keep the service compliant as security guidelines tightened.
* **Less maintenance:** one codebase instead of keeping two systems in sync.
* **A better tool:** a front end built for Teams troubleshooting, used by about 100 engineers diagnosing issues affecting Teams' 320 million active users.

## My role

I owned both phases end to end: the architecture decisions (consulting other engineers along the way), the move to Entra ID and managed identities, the audit logging, and the Cosmos DB and Kusto integrations.
