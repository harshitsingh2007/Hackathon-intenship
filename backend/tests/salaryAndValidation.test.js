import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  findMissingFields,
  isValidEmail,
  validateReviewPayload,
} from '../middlewares/validateRequest.js';
import { normalizeSalaryPayload } from '../utils/salaryParser.js';

describe('salaryParser', () => {
  it('accepts valid fixed or ranged salary and rejects conflicting fields', () => {
    assert.deepEqual(normalizeSalaryPayload({ fixedSalary: '85000' }), {
      valid: true,
      mode: 'fixed',
      fixedSalary: 85000,
    });
    assert.deepEqual(normalizeSalaryPayload({ salaryFrom: 60000, salaryTo: 90000 }), {
      valid: true,
      mode: 'range',
      salaryFrom: 60000,
      salaryTo: 90000,
    });
    assert.equal(
      normalizeSalaryPayload({ fixedSalary: 50000, salaryFrom: 40000, salaryTo: 60000 }).valid,
      false,
    );
    assert.equal(normalizeSalaryPayload({ salaryFrom: 90000, salaryTo: 50000 }).valid, false);
  });
});

describe('validateRequest', () => {
  it('validates email strings, required fields, and review ratings', () => {
    assert.equal(isValidEmail('candidate@example.com'), true);
    assert.equal(isValidEmail('bad-email'), false);
    assert.deepEqual(findMissingFields({ title: 'SDE', city: '  ' }, ['title', 'city']), ['city']);

    assert.equal(validateReviewPayload({ rating: 5, comment: ' Great process ' }).valid, true);
    assert.equal(validateReviewPayload({ rating: 7, comment: 'Too high' }).valid, false);
  });
});
