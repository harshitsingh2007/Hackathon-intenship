import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { formatPostedDate, formatSalaryDisplay, truncateText } from '../src/utils/formatters.js';
import {
  validateEmailAddress,
  validatePasswordStrength,
  validateResumeFile,
} from '../src/utils/validators.js';

describe('frontend formatters', () => {
  it('formats fixed and ranged salaries cleanly', () => {
    const fixed = formatSalaryDisplay({ fixedSalary: 1200000 });
    assert.ok(fixed.includes('12,00,000'));

    const range = formatSalaryDisplay({ salaryFrom: 500000, salaryTo: 800000 });
    assert.ok(range.includes('–'));

    assert.equal(formatSalaryDisplay({}), 'Compensation undisclosed');
  });

  it('truncates long descriptions and formats relative posting dates', () => {
    assert.equal(truncateText('Short text', 50), 'Short text');
    assert.equal(truncateText('A'.repeat(20), 10).endsWith('…'), true);

    const ref = new Date('2026-07-10T12:00:00Z');
    assert.equal(formatPostedDate('2026-07-10T08:00:00Z', ref), 'Today');
    assert.equal(formatPostedDate('2026-07-09T08:00:00Z', ref), '1 day ago');
    assert.equal(formatPostedDate('2026-07-03T08:00:00Z', ref), '7 days ago');
  });
});

describe('frontend validators', () => {
  it('validates emails, password rules, and resume upload constraints', () => {
    assert.equal(validateEmailAddress('hr@company.io'), true);
    assert.equal(validateEmailAddress('invalid'), false);

    assert.equal(validatePasswordStrength('short').valid, false);
    assert.equal(validatePasswordStrength('nodigitsallowed').valid, false);
    assert.equal(validatePasswordStrength('SecurePass9').valid, true);

    assert.equal(validateResumeFile({ type: 'application/pdf', size: 1024 * 1024 }).valid, true);
    assert.equal(validateResumeFile({ type: 'application/exe', size: 1024 }).valid, false);
    assert.equal(validateResumeFile({ type: 'application/pdf', size: 9 * 1024 * 1024 }).valid, false);
  });
});
