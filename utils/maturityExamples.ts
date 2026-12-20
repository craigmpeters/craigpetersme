// Each example assesses one observable practice within a delivery domain.
export const maturityExamples = {
  intelligence: {
    title: 'Threat and event intelligence',
    question: 'How does a new supplier advisory reach the team that can act on it?',
    levels: [
      'Someone spots the advisory and forwards it to a colleague.',
      'A named team checks supplier notices on a schedule and records each alert.',
      'Feeds create tickets automatically. An analyst checks for duplicates and assigns an owner.',
      'A relevant advisory triggers a notification to the service owner. Unacknowledged alerts escalate.',
      'Teams use missed and misrouted alerts to test routing changes before applying them across services.',
    ],
    evidence: 'Trace a recent advisory from publication to acknowledgement. Who received it, and what happened if they were unavailable?',
  },
  visibility: {
    title: 'Technology visibility',
    question: 'Can we find every running service that uses an affected component?',
    levels: [
      'Engineers search repositories and ask colleagues where the component runs.',
      'Teams maintain version lists and service ownership records on a schedule.',
      'Builds generate software bills of materials. Engineers match them to deployments.',
      'An advisory automatically identifies affected deployments, owners and gaps in inventory coverage.',
      'The inventory reconciles running versions against build records and flags drift. Teams test coverage using known examples.',
    ],
    evidence: 'Pick a component version and trace it to a running instance, its business service and its owner.',
  },
  risk: {
    title: 'Risk and impact assessment',
    question: 'What moves an update out of the sprint backlog and into urgent work?',
    levels: [
      'Urgency depends on who raises the issue and who is available.',
      'A team reviews severity against agreed criteria during backlog planning.',
      'Analysts can interrupt the sprint using evidence of exposure, exploitation and service impact.',
      'A change in exposure or exploitation evidence triggers reassessment and routes urgent cases immediately.',
      'The service continually reassesses open cases and time-limited exceptions. Owners review decisions against actual outcomes.',
    ],
    evidence: 'Compare two advisories of similar severity. Which evidence justified treating them differently?',
  },
  remediation: {
    title: 'Security remediation',
    question: 'How does an affected service get a safe fix or temporary mitigation?',
    levels: [
      'An engineer investigates from scratch when someone reports a problem.',
      'The team schedules a fix in a sprint and assigns responsibility.',
      'Tools propose updates and engineers can use a documented urgent route between sprints.',
      'A confirmed exposure starts a remediation workflow. If a fix is unavailable, the owner receives mitigation options.',
      'Approved, reversible fixes proceed within policy. The workflow escalates exceptions and tracks temporary measures until a permanent fix is verified.',
    ],
    evidence: 'Follow one advisory for which no patch was initially available. Check who owned the mitigation and when it was retired.',
  },
  assurance: {
    title: 'Continuous assurance',
    question: 'How do we know an urgent fix works without breaking a critical service?',
    levels: [
      'The author checks the change manually and decides whether it looks safe.',
      'Testers follow a repeatable checklist during the release cycle.',
      'Every proposed fix runs automated security and regression checks. Reviewers investigate failures.',
      'The affected service determines which checks run immediately. Missing or failed evidence blocks automatic release.',
      'Independent checks verify the fix in operation. Escaped defects lead to new tests and reviewed changes to release rules.',
    ],
    evidence: 'Find a change that failed a check. Show how the release stopped and what evidence allowed it to resume.',
  },
  deployment: {
    title: 'Change and deployment',
    question: 'An urgent patch is ready halfway through a sprint. What happens next?',
    levels: [
      'An engineer finds someone to approve the change and deploys it manually.',
      'The team records the change and waits for the next scheduled approval and release window.',
      'A documented emergency route lets an approver release a tested patch through the pipeline between sprints.',
      'A verified patch triggers policy checks. Eligible changes roll out in stages while exceptions go to a named approver.',
      'Live service health determines whether the rollout continues, pauses or reverses within agreed limits. Teams review the outcomes to refine those limits.',
    ],
    evidence: 'Trace the last urgent patch from approval to production. Where did it wait, and what could have stopped the rollout?',
  },
  resilience: {
    title: 'Operational resilience',
    question: 'What happens if the update disrupts a critical service?',
    levels: [
      'Users report the disruption and engineers work out how to restore service.',
      'The team follows a documented recovery plan and checks that the service returns.',
      'Monitoring alerts the on-call team, who can initiate a tested recovery script.',
      'A breached health threshold pauses the rollout and starts a predefined recovery workflow.',
      'The workflow selects a tested recovery option within policy, verifies service health and reassesses exposure before closure.',
    ],
    evidence: 'Review a recovery exercise. If rollback restored a vulnerable version, how did the team manage the renewed exposure?',
  },
  governance: {
    title: 'Governance and accountability',
    question: 'Can we explain who or what authorised an urgent change and why?',
    levels: [
      'The decision has to be reconstructed from messages and personal recollection.',
      'A change record names the approver and records the rationale.',
      'The pipeline attaches the change, test results and release evidence to the decision.',
      'Each decision records the policy version, evidence and accountable owner. Exceptions have an expiry date.',
      'Independent checks identify expired exceptions or gaps in the evidence and suspend affected automation until reviewed.',
    ],
    evidence: 'Choose an automated release. Locate the authority for that decision, its evidence and the person responsible for exceptions.',
  },
}
