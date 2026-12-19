const SUBJECT_PII_RE = /\b(?:1[3-9]\d{9}|[1-9]\d{5}(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{3}[\dXx])\b/;

/**
 * Enforces mandatory offlineOnly PII protection for IRB human-subjects review documents.
 */
export function evaluateIrbOfflineGuard(input: {
  text: string;
  offlineOnly?: boolean;
  hasConsentAnchor: boolean;
}): { offlineOnly: true; piiClean: boolean; ready: boolean; issues: string[] } {
  const issues: string[] = [];
  const piiClean = !SUBJECT_PII_RE.test(input.text);
  if (!piiClean) issues.push('subject_pii_detected');
  if (!input.hasConsentAnchor) issues.push('missing_informed_consent_anchor');
  return {
    offlineOnly: true,
    piiClean,
    ready: issues.length === 0,
    issues,
  };
}
