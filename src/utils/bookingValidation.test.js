import { validateBooking, parseLocalDate, todayISO } from './bookingValidation';

const NOW = new Date(2030, 0, 10, 12, 0);
const valid = {
  name: 'Ada',
  email: 'ada@example.com',
  date: '2030-01-12',
  time: '19:00',
  guests: '2',
  occasion: 'Birthday',
};

describe('validateBooking', () => {
  test('returns no errors for a valid booking', () => {
    expect(validateBooking(valid, ['19:00'], NOW)).toEqual({});
  });

  test('rejects a date in the past', () => {
    expect(validateBooking({ ...valid, date: '2030-01-09' }, ['19:00'], NOW).date).toMatch(/past/);
  });

  test('accepts today as a valid date', () => {
    expect(validateBooking({ ...valid, date: todayISO(NOW) }, ['19:00'], NOW).date).toBeUndefined();
  });

  test('rejects a time that is not available', () => {
    expect(validateBooking(valid, ['17:00'], NOW).time).toMatch(/no longer available/);
  });

  test.each(['0', '11', '2.5', ''])('rejects %p guests', (guests) => {
    expect(validateBooking({ ...valid, guests }, ['19:00'], NOW).guests).toBeDefined();
  });

  test('requires a known occasion', () => {
    expect(validateBooking({ ...valid, occasion: 'Party' }, ['19:00'], NOW).occasion).toBeDefined();
  });
});

describe('parseLocalDate', () => {
  test('rejects impossible dates', () => {
    expect(parseLocalDate('2030-02-31')).toBeNull();
  });
});
