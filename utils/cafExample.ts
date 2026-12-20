// Illustrative paraphrases of CAF 4.0 B4.d. Other outcomes can have different indicators.
export const cafExample = {
  title: 'B4.d · Vulnerability Management',
  question: 'Can we show how we protect an essential service when a supplier announces a vulnerability?',
  notAchieved: 'The team cannot tell which systems are exposed, or leaves an internet-facing vulnerability unmitigated while waiting for a release window.',
  partiallyAchieved: 'The team tracks advisories, tests regularly and acts promptly on external exposure. Some internal systems still rely on long-running workarounds. Temporary controls protect unsupported software during migration.',
  achieved: 'The team prioritises and addresses known vulnerabilities promptly across the service. Regular checks and independent testing verify coverage. The team uses supported software wherever possible and manages remaining exceptions.',
  evidence: 'Trace one advisory from the asset inventory to a verified fix. Check test reports, temporary controls and replacement plans for unsupported software.',
}
