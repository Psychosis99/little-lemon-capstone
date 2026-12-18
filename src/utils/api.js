/**
 * Mock booking API.
 *
 * Mirrors the API script supplied with the Meta Front-End Developer Capstone
 * (fetchAPI / submitAPI). It is bundled locally so the app works offline and
 * the tests do not depend on a network request.
 */

// Deterministic pseudo-random generator: the same date always returns the
// same available times, which keeps the UI and tests predictable.
const seededRandom = (seed) => {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return () => (s = (s * a) % m) / m;
};

/**
 * Returns the available booking times for a given date.
 * @param {Date} date
 * @returns {string[]} times formatted as "HH:00" or "HH:30"
 */
export const fetchAPI = (date) => {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return [];
  }

  const result = [];
  const random = seededRandom(date.getDate());

  for (let hour = 17; hour <= 23; hour++) {
    if (random() < 0.5) result.push(`${hour}:00`);
    if (random() < 0.5) result.push(`${hour}:30`);
  }
  return result;
};

/**
 * Submits a booking. Returns true when the booking is accepted.
 * @param {object} formData
 * @returns {boolean}
 */
export const submitAPI = (formData) => Boolean(formData);
