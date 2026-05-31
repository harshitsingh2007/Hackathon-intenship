function escapeRegex(text) {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function buildJobFilter(query = {}) {
  const filter = { expired: false };

  if (typeof query.category === 'string' && query.category.trim()) {
    filter.category = query.category.trim();
  }

  if (typeof query.country === 'string' && query.country.trim()) {
    filter.country = query.country.trim();
  }

  if (typeof query.city === 'string' && query.city.trim()) {
    filter.city = query.city.trim();
  }

  if (typeof query.q === 'string' && query.q.trim()) {
    const pattern = new RegExp(escapeRegex(query.q.trim()), 'i');
    filter.$or = [{ title: pattern }, { description: pattern }];
  }

  return filter;
}

export function buildJobPagination(query = {}) {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, Number.parseInt(query.limit, 10) || 10));
  return {
    page,
    limit,
    skip: (page - 1) * limit,
  };
}

export function buildJobSort(sortBy = 'newest') {
  if (sortBy === 'oldest') return { jobPostedOn: 1 };
  if (sortBy === 'title') return { title: 1 };
  return { jobPostedOn: -1 };
}
