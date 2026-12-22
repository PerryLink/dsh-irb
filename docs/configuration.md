# `dsh-irb` Configuration & Tool Reference

## Plugin Configuration

| Key | Default | Meaning |
| --- | --- | --- |
| `enabled` | `true` | Set to `false` to disable tool registration |
| `root` | `.irb` | Local store and record root |
| `workspaceRoot` | `process.cwd()` | Security boundary; application file paths must resolve inside it |
| `maxChars` | `1000000` | Hard character cap; exceeding fails with `TOO_LARGE` (never truncates) |
| `persist` | `true` | Store checked application text as REP v1 evidence; set to `false` if personal data must not be persisted |

## Tool Parameters

### `irb_check`
`{ text? | path?, persist? }` -> `{ ok, analysis, evidenceId?, recordPath? }`
Checks 18 items: title, PI/contact, purpose, design, participants/eligibility, recruitment, informed consent, assent for minors, risks, benefits, confidentiality/data protection, vulnerable groups, compensation, conflicts, retention, dissemination, animal ethics (3Rs), and biosafety/human samples.

### `irb_risk`
`{ vulnerableGroups?, minors?, prisoners?, pregnantWomen?, cognitiveImpairment?, deception?, sensitiveTopics?, invasiveProcedure?, biologicalSamples?, geneticData?, humanChallenge?, geneTherapy?, aiDecisionMaking? }` -> `{ ok, risk }`

### `irb_export`
`{ analysis, risk?, title? }` -> `{ ok, markdown, sarif }`

## Risk Factors & Advised Safeguards

| Flag | Advised Safeguard |
| --- | --- |
| `vulnerableGroups` | Extra consent/assent procedures and independent oversight |
| `minors` | Age-appropriate assent plus parental consent |
| `prisoners` | Independent advocate and protections against coercion |
| `pregnantWomen` | Specific fetal and maternal risk assessment |
| `cognitiveImpairment` | Capacity assessment and authorized-representative consent |
| `deception` | Debriefing and justified waiver of full disclosure |
| `sensitiveTopics` | Referral pathways and interviewer training |
| `invasiveProcedure` | Clinical oversight, adverse-event reporting, stopping rules |
| `biologicalSamples` | Sample handling, biosafety, secondary-use consent |
| `geneticData` | Specific consent and incidental-finding policy |
| `humanChallenge` | Safety monitoring board and dose-escalation rules |
| `geneTherapy` | Long-term follow-up and regulatory approval |
| `aiDecisionMaking` | Human review and an appeal route |

## Error Codes

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `UNSUPPORTED_FILE` · `STORE_ERROR`
