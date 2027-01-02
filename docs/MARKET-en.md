# Ethics Application Checklist (dsh-irb)

`dsh-irb` provides a pre-submission self-check for research ethics (IRB/IACUC) packages inside DeepSeek Harness: an 18-item starter keyword checklist with character locators, a 13-flag structured advisory risk and safeguard mapper, optional REP v1 evidence persistence, and Markdown/SARIF 2.1.0 exports.

## Highlights

- **18-Item Ethics Checklist (`irb_check`)**: Locates protocol title, PI/contact, purpose, design, recruitment, informed consent, minor assent, risks, benefits, confidentiality, vulnerable groups, compensation, conflicts of interest, data retention, dissemination, animal ethics (3Rs), and biosafety/human samples.
- **Advisory Risk & Safeguard Mapping (`irb_risk`)**: Maps 13 structured boolean risk flags to an advisory risk level and concrete safeguards.
- **Honest Audit Export (`irb_export`)**: Exports combined Markdown, SARIF 2.1.0, and optional REP v1 records; absent optional items are recorded as `skipped` (`not_applicable`), never `pass`.

## Quick Install

```bash
dsh plugin --profile <name> add dsh-research-core dsh-irb
```

## Boundaries & Privacy

- Offline and read-only with zero network calls; set `persist: false` when screening drafts with sensitive personal data that must not be stored under `root`.
- Starter checklist only — not an IRB/IACUC approval or legal advice; convert DOCX/PDF to `.md`/`.txt` first or extract via `dsh-doc-anchor`.
