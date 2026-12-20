---
title: Agile Is No Longer Agile Enough
description: "If the last couple of months has taught us anything is that there is a security issue we might normally get once a year about once a week and honestly given the need to protect the mental health of IT Operations the standard model of identify\_→ confirm\_→ remediate is not something that can be maintained without people deciding that maybe this is not the job for them."
draft: true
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

::maturity-assessment
---
accelerated: An engineer can take a tested patch through an agreed emergency process without waiting for the sprint to end.
adaptive: Live service health determines whether a rollout continues, pauses or reverses. The team reviews the outcome and tests changes to the rules before using them again.
eventDriven: A confirmed exposure starts the response. The pipeline checks the fix and rolls it out in stages if it meets agreed rules. Exceptions go to a named decision-maker.
evidence: Find the last urgent patch. Who confirmed the service was affected? What triggered the release? How did the team verify the fix and check the service still worked?
example: custom
managed: A named team checks advisories, logs the work and schedules the patch for a release window.
question: What gets a patch from a supplier advisory into production?
reactive: Someone spots the advisory and starts asking who owns the service. Getting the fix out depends on who's available.
title: Urgent security updates
---
::

Urgent security updates
