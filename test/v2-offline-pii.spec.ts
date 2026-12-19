import { describe, expect, it } from 'vitest';
import { evaluateIrbOfflineGuard } from '../src/v2-offline-pii.js';

describe('dsh-irb v2 mandatory offlineOnly PII guard', () => {
  it('forces offlineOnly=true and detects subject phone/ID leakage', () => {
    const res = evaluateIrbOfflineGuard({
      text: '受试者手机号 13800138000',
      offlineOnly: false,
      hasConsentAnchor: true,
    });
    expect(res.offlineOnly).toBe(true);
    expect(res.piiClean).toBe(false);
    expect(res.ready).toBe(false);
  });
});
