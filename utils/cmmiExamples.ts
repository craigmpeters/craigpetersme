// Illustrations for the blog, not appraisal criteria. Keep the two scopes separate.
export const cmmiExamples = {
  'cmmi-maturity': {
    heading: 'CMMI · Organisational maturity',
    title: 'Urgent security updates',
    question: 'How consistently can the organisation respond to a confirmed exposure?',
    levels: [
      'Some services have no reliable way to identify an affected version or arrange a fix.',
      'Individuals respond when they spot an advisory. The outcome depends on who is available.',
      'Each team plans and tracks the response, assigns an owner and checks whether the fix worked.',
      'Teams follow a shared process for triage, mitigation, release and verification. They adapt it to the service using agreed rules.',
      'The organisation analyses variation in time to verified mitigation across comparable services. It uses that evidence to predict whether it can meet its objectives and investigate unusual delays.',
      'Teams investigate recurring delays, trial improvements and use statistical evidence to confirm sustained gains without increasing service disruption.',
    ],
    evidence: 'Compare recent updates across services. What explains the variation, and how did the organisation verify that a change improved the results?',
  },
  'cmmi-capability': {
    heading: 'CMMI · Practice area capability',
    title: 'Risk and Opportunity Management',
    question: 'How does a team decide whether a supplier advisory warrants interrupting a sprint?',
    levels: [
      'The team sometimes misses an exposure or leaves the decision unassigned.',
      'An engineer identifies the immediate risk and suggests a response. Follow-up varies.',
      'The team records risks and opportunities, assigns owners, plans responses and monitors the results against agreed objectives.',
      'Teams tailor the organisation’s standard risk process to each service, document exceptions and feed lessons back into shared guidance.',
    ],
    evidence: 'Trace one decision to defer an update. Who accepted the risk, what prompted reassessment and what did other teams learn?',
  },
}

export const cmmiLabels = ['Incomplete', 'Initial', 'Managed', 'Defined', 'Quantitatively Managed', 'Optimizing']
