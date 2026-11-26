const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

const DATE_ONLY_REGEX = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Parses an ISO string. Date-only values ("2026-11-26") are read as local
 * midnight rather than UTC so they never shift by a day across timezones.
 */
export const parseIsoDate = (dateInput: string): Date => {
  const normalized = DATE_ONLY_REGEX.test(dateInput)
    ? `${dateInput}T00:00:00`
    : dateInput;
  const parsed = new Date(normalized);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed;
  }
  return new Date();
};

export const toIsoDateOnly = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const formatDisplayDate = (dateInput?: string): string => {
  if (!dateInput) {
    return '—';
  }
  const date = parseIsoDate(dateInput);
  const day = String(date.getDate()).padStart(2, '0');
  const month = MONTHS_SHORT[date.getMonth()] ?? '';
  const year = date.getFullYear();
  return `${day} ${month} ${year}`;
};

export const formatDisplayDateTime = (dateInput?: string): string => {
  if (!dateInput) {
    return 'Pending';
  }
  const date = parseIsoDate(dateInput);
  const dateStr = formatDisplayDate(dateInput);
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  return `${dateStr}, ${hours}:${minutes}`;
};

export const getDaysBetween = (
  startInput: string,
  endInput: string,
): number => {
  const start = parseIsoDate(startInput).getTime();
  const end = parseIsoDate(endInput).getTime();
  return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
};

export const getDaysUntilExpiry = (expiryInput: string): number => {
  const todayStr = toIsoDateOnly(new Date());
  return getDaysBetween(todayStr, expiryInput);
};

export const getPolicyTermProgress = (
  startInput: string,
  expiryInput: string,
): number => {
  const start = parseIsoDate(startInput).getTime();
  const end = parseIsoDate(expiryInput).getTime();
  const now = Date.now();
  if (end <= start) {
    return 1;
  }
  const ratio = (now - start) / (end - start);
  return Math.max(0, Math.min(1, ratio));
};
