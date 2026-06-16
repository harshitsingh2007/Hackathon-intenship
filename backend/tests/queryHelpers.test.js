import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildJobFilter, buildJobPagination, buildJobSort } from '../utils/queryHelpers.js';

describe('queryHelpers', () => {
  it('builds safe regex search and location filters', () => {
    const filter = buildJobFilter({
      category: ' Engineering ',
      country: 'India',
      q: 'Node.js (C++)',
    });

    assert.equal(filter.expired, false);
    assert.equal(filter.category, 'Engineering');
    assert.equal(filter.country, 'India');
    assert.equal(filter.$or.length, 2);
    assert.equal(filter.$or[0].title.test('Senior Node.js (C++) Dev'), true);
  });

  it('clamps pagination bounds and falls back cleanly on missing query params', () => {
    assert.deepEqual(buildJobPagination({}), { page: 1, limit: 10, skip: 0 });
    assert.deepEqual(buildJobPagination({ page: '3', limit: '200' }), {
      page: 3,
      limit: 50,
      skip: 100,
    });
    assert.deepEqual(buildJobSort('oldest'), { jobPostedOn: 1 });
    assert.deepEqual(buildJobSort('unknown'), { jobPostedOn: -1 });
  });
});
