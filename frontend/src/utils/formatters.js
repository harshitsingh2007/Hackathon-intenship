export function formatSalaryDisplay({ fixedSalary, salaryFrom, salaryTo, currency = 'INR' }) {
  const formatter = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  });

  if (Number.isFinite(Number(fixedSalary)) && Number(fixedSalary) > 0) {
    return formatter.format(Number(fixedSalary));
  }

  if (
    Number.isFinite(Number(salaryFrom)) &&
    Number.isFinite(Number(salaryTo)) &&
    Number(salaryFrom) > 0
  ) {
    return `${formatter.format(Number(salaryFrom))} – ${formatter.format(Number(salaryTo))}`;
  }

  return 'Compensation undisclosed';
}

export function truncateText(text, maxLength = 140) {
  const clean = String(text ?? '').trim();
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, Math.max(0, maxLength - 1)).trimEnd()}…`;
}

export function formatPostedDate(isoDate, referenceDate = new Date()) {
  const posted = new Date(isoDate);
  if (Number.isNaN(posted.getTime())) return 'Recently posted';

  const diffDays = Math.max(
    0,
    Math.floor((referenceDate.getTime() - posted.getTime()) / (1000 * 60 * 60 * 24)),
  );
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return '1 day ago';
  if (diffDays < 30) return `${diffDays} days ago`;
  return posted.toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' });
}
