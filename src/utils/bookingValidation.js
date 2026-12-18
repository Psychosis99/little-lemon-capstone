/**
 * Validation rules for the reservation form.
 * Kept separate from the component so they can be unit tested directly.
 */

export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;
export const OCCASIONS = ['Birthday', 'Anniversary', 'Engagement', 'Other'];

/** Today's date as YYYY-MM-DD in the visitor's local time zone. */
export const todayISO = (now = new Date()) => {
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
};

/** Parses "YYYY-MM-DD" as a local date (new Date("YYYY-MM-DD") would use UTC). */
export const parseLocalDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return null;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  // Reject impossible dates such as 2026-02-31.
  return date.getMonth() === m - 1 ? date : null;
};

/**
 * Validates every field and returns an object of error messages.
 * An empty object means the form is valid.
 */
export const validateBooking = (values, availableTimes = [], now = new Date()) => {
  const errors = {};

  // Name
  const name = (values.name || '').trim();
  if (!name) errors.name = 'Please enter your name.';
  else if (name.length < 2) errors.name = 'Name must be at least 2 characters.';

  // Email
  const email = (values.email || '').trim();
  if (!email) errors.email = 'Please enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = 'Please enter a valid email address.';

  // Date
  const date = parseLocalDate(values.date);
  if (!values.date) errors.date = 'Please choose a date.';
  else if (!date) errors.date = 'Please enter a valid date.';
  else if (values.date < todayISO(now)) errors.date = 'The date cannot be in the past.';

  // Time
  if (!values.time) errors.time = 'Please choose a time.';
  else if (!availableTimes.includes(values.time)) errors.time = 'That time is no longer available. Please pick another.';

  // Guests
  const guests = Number(values.guests);
  if (values.guests === '' || values.guests === undefined) errors.guests = 'Please enter the number of guests.';
  else if (!Number.isInteger(guests)) errors.guests = 'Number of guests must be a whole number.';
  else if (guests < MIN_GUESTS || guests > MAX_GUESTS)
    errors.guests = `We can seat between ${MIN_GUESTS} and ${MAX_GUESTS} guests per booking.`;

  // Occasion
  if (!OCCASIONS.includes(values.occasion)) errors.occasion = 'Please choose an occasion.';

  return errors;
};
