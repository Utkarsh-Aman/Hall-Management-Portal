/**
 * Hall branding and identity configuration.
 *
 * Reads NEXT_PUBLIC_* environment variables statically so Next.js inlines them
 * into the client bundle at build time while server code and scripts share the
 * exact same defaults (Hall 12 - Marathas).
 */

function readOptionalEnv(raw: string | undefined, fallback: string): string {
  return raw === undefined ? fallback : raw.trim();
}

function toRoman(value: string): string {
  const n = Number.parseInt(value, 10);
  if (!Number.isInteger(n) || n <= 0 || n >= 4000 || String(n) !== value) {
    return value;
  }
  const numerals: [number, string][] = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let remaining = n;
  let result = "";
  for (const [arabic, roman] of numerals) {
    while (remaining >= arabic) {
      result += roman;
      remaining -= arabic;
    }
  }
  return result;
}

export const HALL_NUMBER = process.env.NEXT_PUBLIC_HALL_NUMBER?.trim() || "12";
export const HALL_ROMAN = toRoman(HALL_NUMBER);
export const HALL_NAME = readOptionalEnv(process.env.NEXT_PUBLIC_HALL_NAME, "Marathas");

export const HALL_LABEL = `Hall ${HALL_NUMBER}`;
export const HALL_TITLE = HALL_NAME ? `${HALL_LABEL} - ${HALL_NAME}` : HALL_LABEL;
export const HALL_ALT = HALL_NAME ? `${HALL_LABEL} ${HALL_NAME}` : HALL_LABEL;
export const HALL_PORTAL_TITLE = HALL_NAME ? `${HALL_LABEL} - ${HALL_NAME} Portal` : `${HALL_LABEL} Portal`;
export const HALL_SERVICE_NAME = HALL_NAME ? `${HALL_LABEL} ${HALL_NAME} Portal` : `${HALL_LABEL} Portal`;
export const HALL_EMAIL = process.env.NEXT_PUBLIC_HALL_EMAIL?.trim() || `hall${HALL_NUMBER}@iitk.ac.in`;
export const HALL_ADMIN_IDENTIFIER = `admin@hall${HALL_NUMBER}`;
