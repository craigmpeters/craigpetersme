---
title: Agile Is No Longer Agile Enough
draft: true
---

If the last couple of months has taught us anything is that there is a security issue we might normally get once a year about once a week and honestly given the need to protect the mental health of IT Operations the standard model of identify → confirm → remediate is not something that can be maintained without people deciding that maybe this is not the job for them.

I think it is safe to say that most product managers over the next few months are going to not get much however we do need to improve systems and deliver value and because of this we need to automate security updates so that they are applied where required

::diagram
---
title: Delivery Capability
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
---
::
