/**
 * Generates a unique ID using the Web Crypto API (if available) or falls back to a combination of
 * random values and the current timestamp.
 * @returns A pseudo-unique string ID (can be used as a key in React components)
 */
export function getUniqueId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}
