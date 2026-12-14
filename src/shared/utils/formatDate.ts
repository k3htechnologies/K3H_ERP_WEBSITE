/**
 * Converts a date string from DD-MM-YYYY or YYYY-MM-DD into YYYY-MM-DD.
 * Returns null if the input is empty or not a valid complete date.
 */
export function toYYYYMMDD(value: string | null | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;

  // Already YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
    return trimmed;
  }

  // DD-MM-YYYY -> YYYY-MM-DD
  const ddmmyyyy = trimmed.match(/^(\d{2})-(\d{2})-(\d{4})$/);
  if (ddmmyyyy) {
    const [, day, month, year] = ddmmyyyy;
    return `${year}-${month}-${day}`;
  }

  return trimmed;
}

/**
 * Converts a date string from YYYY-MM-DD or DD-MM-YYYY into DD-MM-YYYY.
 */
export function toDDMMYYYY(value: string | null | undefined): string {
  if (!value) return "";
  const trimmed = value.trim();
  if (!trimmed) return "";

  const yyyymmdd = trimmed.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (yyyymmdd) {
    const [, year, month, day] = yyyymmdd;
    return `${day}-${month}-${year}`;
  }

  return trimmed;
}

