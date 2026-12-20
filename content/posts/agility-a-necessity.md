---
title: Agile Is No Longer Agile Enough
description: "If the last couple of months has taught us anything is that there is a security issue we might normally get once a year about once a week and honestly given the need to protect the mental health of IT Operations the standard model of identify\_→ confirm\_→ remediate is not something that can be maintained without people deciding that maybe this is not the job for them."
draft: true
date: '2026-12-21'
---

If the last couple of months has taught us anything is that there is a security issue we might normally get once a year about once a week and honestly given the need to protect the mental health of IT Operations the standard model of identify → confirm → remediate is not something that can be maintained without people deciding that maybe this is not the job for them.

I think it is safe to say that most product managers over the next few months are going to not get much however we do need to improve systems and deliver value and because of this we need to automate security updates so that they are applied where required

::diagram
---
alt: Capability model based on planned delivery for features side by side with cyber ops
source: |-
  flowchart TD
      A[Enterprise Technology Demand]

      A --> B[Planned Change]
      A --> C[Urgent Security Change]

      subgraph Planned Delivery
          B --> D[Product Backlog]
          D --> E[Sprint Planning]
          E --> F[Development]
      end

      subgraph Security Response
          C --> G[Risk Assessment]
          G --> H[Immediate Remediation]
          H --> I[Expedited Assurance]
      end

      F --> J[Shared Delivery Platform]
      I --> J

      J --> K[Production]
      K --> L[Continuous Monitoring]
theme: auto
title: Delivery Capability
---
::

## One urgent patch, three assessment questions

It's 4pm on Friday. A supplier has released an urgent patch for a component we use which has an in the wild exploit for remote code execution and data exfiltration. What happens next?

I'd start with the last advisory we received and follow it all the way through to a verified fix. Then I'd compare it with similar cases across the organisation. One quick release can tell us what was possible on a good day. It takes a pattern of results to tell us what we can rely on.

### CMMI V3.0 — Organisational maturity

**How consistently can the organisation respond across its services?**

| Level                      | How the organisation handles urgent updates                                                                                             | Evidence to check                                                                           |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| 0 · Incomplete             | Some services have no reliable way to identify affected versions or arrange a fix.                                                      | Advisories with no owner or recorded decision.                                              |
| 1 · Initial                | An engineer spots the advisory and finds someone who can release the patch. Success depends on who's available.                         | Incident timelines showing where individuals stepped in.                                    |
| 2 · Managed                | Each team plans the response, assigns an owner, tracks deadlines and verifies the result.                                               | Team plans, change records and closure checks.                                              |
| 3 · Defined                | Teams follow a common urgent change process and tailor it to each service using agreed rules.                                           | Shared procedures and records explaining local variations.                                  |
| 4 · Quantitatively Managed | Teams analyse variation in time to verified mitigation across comparable services and predict how often they'll meet agreed objectives. | Performance baselines, statistical analysis and investigations of unusual delays.           |
| 5 · Optimizing             | Teams investigate recurring delays, trial changes and check whether improvements last without increasing failed releases.               | Results across multiple releases before and after the change, including service disruption. |

### CMMI V3.0 — Practice area capability

**How does the team apply Risk and Opportunity Management when deciding whether to urgently fix?**

| Level          | How the team makes the decision                                                                                                              | Evidence to check                                                               |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 0 · Incomplete | The advisory may go unassessed, leaving exposure unknown.                                                                                    | Missing assessments or decisions without an owner.                              |
| 1 · Initial    | An engineer checks the immediate risk and proposes a response. Follow-up varies.                                                             | A one-off investigation or escalation.                                          |
| 2 · Managed    | The team weighs exposure against disruption, assigns owners and monitors the response. It also tracks opportunities to reduce future delays. | A risk record with a decision, review date and verified outcome.                |
| 3 · Defined    | Teams adapt a shared risk process to their service, document exceptions and feed lessons back into the organisation's guidance.              | Agreed decision criteria, documented exceptions and updates to shared guidance. |

### NCSC CAF 4.0 — B4.d Vulnerability Management

**Can we demonstrate that the essential service was protected?**

| Judgement          | What the evidence might show                                                                                                                                                                | Evidence to check                                                                 |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Not Achieved       | The team cannot establish which systems are affected, or an exposed internet-facing service remains unprotected while it waits for a release window.                                        | Gaps in asset coverage, overdue action or missing tests.                          |
| Partially Achieved | The team tracks advisories, tests regularly and acts promptly on external exposure. Some internal workarounds persist. Temporary controls cover unsupported systems during migration.       | Exposure records, test results, ageing workarounds and replacement plans.         |
| Achieved           | The team addresses known vulnerabilities promptly across the service. Independent testing checks coverage alongside regular internal tests. The team maximises use of supported technology. | Verified fixes, third-party test findings and support records across the service. |

Now take the patch away. It's still Friday afternoon, the vulnerability is still there and the supplier has no fix. Who can authorise a temporary measure? How will we know it worked? Who will revisit it when a patch arrives?

That's where I'd start with event-driven delivery. A match between a supplier advisory and a deployed version can trigger an immediate assessment. The decision to change production still depends on the risk to the service.

*These examples illustrate the [CMMI maturity and capability levels](https://cmmiinstitute.com/learning/appraisals/levels) and [NCSC CAF 4.0 B4.d indicators](https://www.ncsc.gov.uk/files/NCSC-Cyber-Assessment-Framework-4.0.pdf#page=45). A formal assessment requires wider evidence. There is no direct conversion between the three tables.*
