/**
 * Date boundary helpers used by task queries and dashboard stats.
 */
export function getTodayBounds(now = new Date()) {
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);

  const endOfToday = new Date(now);
  endOfToday.setHours(23, 59, 59, 999);

  return { startOfToday, endOfToday };
}

/**
 * Parses an incoming YYYY-MM-DD or ISO date string into a local Date
 * anchored at midday (12:00) for date-only strings so timezone offsets do not shift the calendar day.
 */
export function parseDueDate(value) {
  if (value === null || value === undefined || value === '') {
    return null;
  }

  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())) {
    const [year, month, day] = value.trim().split('-').map(Number);
    return new Date(year, month - 1, day, 12, 0, 0, 0);
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return undefined;
  }
  return parsed;
}
