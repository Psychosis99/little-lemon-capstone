import { useReducer } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import HomePage from './HomePage';
import BookingPage from './BookingPage';
import ConfirmedBooking from './ConfirmedBooking';
import PlaceholderPage from './PlaceholderPage';
import NotFound from './NotFound';
import { fetchAPI, submitAPI } from '../utils/api';
import { parseLocalDate } from '../utils/bookingValidation';

/** Initial state for the available times: today's slots from the API. */
export const initializeTimes = () => fetchAPI(new Date());

/**
 * Reducer for available times.
 * action: { type: 'UPDATE_TIMES', date: 'YYYY-MM-DD' }
 */
export const updateTimes = (state, action) => {
  switch (action.type) {
    case 'UPDATE_TIMES': {
      const date = parseLocalDate(action.date);
      // An invalid or cleared date has no bookable slots.
      return date ? fetchAPI(date) : [];
    }
    default:
      return state;
  }
};

const Main = () => {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
  const navigate = useNavigate();

  /**
   * Sends the booking to the API. On success the visitor is taken to the
   * confirmation page with their booking details.
   * @returns {boolean} whether the booking was accepted
   */
  const submitForm = (formData) => {
    let accepted = false;
    try {
      accepted = submitAPI(formData);
    } catch {
      accepted = false;
    }
    if (accepted) {
      navigate('/confirmed', { state: { booking: formData } });
    }
    return accepted;
  };

  return (
    <main id="main-content">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/booking"
          element={<BookingPage availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />}
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
        <Route path="/menu" element={<PlaceholderPage title="Menu" />} />
        <Route path="/order-online" element={<PlaceholderPage title="Order Online" />} />
        <Route path="/login" element={<PlaceholderPage title="Login" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  );
};

export default Main;
