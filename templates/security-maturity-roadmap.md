## A roadmap for event-driven security updates

It's 4pm on Friday. A supplier has released an urgent patch and the sprint finishes next Thursday. What happens between now and then?

I'd ask two questions. Can the organisation respond consistently across its services? And how does an individual team decide whether this particular update should interrupt the sprint?

I'm borrowing the [CMMI level names](https://cmmiinstitute.com/learning/appraisals/levels) to explore both questions. These examples illustrate the distinction. They don't give an organisation a rating.

::maturity-assessment{framework="cmmi-maturity"}
::

### What changes at each step?

| Step | What to put in place | How to test it |
| --- | --- | --- |
| 0 → 1 | Give someone responsibility for receiving an advisory and finding the affected service. | Can they trace a real advisory to a deployed version? |
| 1 → 2 | Record decisions, deadlines and owners for each update. | Can the deputy take over and verify closure? |
| 2 → 3 | Agree a common urgent release process, including when teams can adapt it. | Can two teams explain why the same advisory led to different actions? |
| 3 → 4 | Set objectives for time to verified mitigation and service reliability. Analyse variation across comparable changes. | Can we predict how often we will meet those objectives and identify unusual delays? |
| 4 → 5 | Investigate a recurring delay and trial a change to the process. | Did the improvement persist beyond normal variation without an increase in failed releases? |

I'd try triggering an assessment as soon as an advisory matches a version we run. That could save hours of waiting for someone to pick up an email. Whether the patch can go straight into production is a separate decision.

::maturity-assessment{framework="cmmi-capability"}
::

## Did we actually reduce the risk?

For a UK perspective, I'd use the NCSC's [Cyber Assessment Framework](https://www.ncsc.gov.uk/collection/cyber-assessment-framework). Outcome **B4.d, Vulnerability Management**, asks us to focus on the impact of known vulnerabilities on essential functions.

Run the Friday exercise again, this time without a patch. Can we show which services are exposed, what temporary protection is in place and how we checked that it works? Who will revisit the decision when the supplier releases a fix?

That's the evidence I'd want alongside the delivery figures. A fast deployment means very little if we missed the affected system.
