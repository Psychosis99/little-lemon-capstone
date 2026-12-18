import { initializeTimes, updateTimes } from './Main';
import { fetchAPI } from '../utils/api';

describe('available times reducer', () => {
  test('initializeTimes returns the non-empty list of times for today', () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
    expect(times).toEqual(fetchAPI(new Date()));
  });

  test('updateTimes returns the times for the selected date', () => {
    const times = updateTimes([], { type: 'UPDATE_TIMES', date: '2030-05-15' });
    expect(times).toEqual(fetchAPI(new Date(2030, 4, 15)));
  });

  test('updateTimes returns no times for an invalid date', () => {
    expect(updateTimes(['17:00'], { type: 'UPDATE_TIMES', date: 'not-a-date' })).toEqual([]);
  });

  test('updateTimes returns the same state for unknown actions', () => {
    const state = ['17:00'];
    expect(updateTimes(state, { type: 'UNKNOWN' })).toBe(state);
  });
});
