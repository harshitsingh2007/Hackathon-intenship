export function normalizeSalaryPayload(input = {}) {
  const hasFixed = input.fixedSalary !== undefined && input.fixedSalary !== null && input.fixedSalary !== '';
  const hasRange =
    input.salaryFrom !== undefined &&
    input.salaryFrom !== null &&
    input.salaryFrom !== '' &&
    input.salaryTo !== undefined &&
    input.salaryTo !== null &&
    input.salaryTo !== '';

  if (hasFixed && hasRange) {
    return { valid: false, error: 'Provide either fixedSalary or a salaryFrom/salaryTo range, not both.' };
  }

  if (!hasFixed && !hasRange) {
    return { valid: false, error: 'Provide either fixedSalary or both salaryFrom and salaryTo.' };
  }

  if (hasFixed) {
    const fixedSalary = Number(input.fixedSalary);
    if (!Number.isFinite(fixedSalary) || fixedSalary <= 0) {
      return { valid: false, error: 'fixedSalary must be a positive number.' };
    }
    return { valid: true, mode: 'fixed', fixedSalary };
  }

  const salaryFrom = Number(input.salaryFrom);
  const salaryTo = Number(input.salaryTo);
  if (!Number.isFinite(salaryFrom) || !Number.isFinite(salaryTo) || salaryFrom <= 0 || salaryTo < salaryFrom) {
    return { valid: false, error: 'salaryTo must be greater than or equal to positive salaryFrom.' };
  }

  return { valid: true, mode: 'range', salaryFrom, salaryTo };
}
