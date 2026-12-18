import { useState } from 'react';
import { MIN_GUESTS, MAX_GUESTS, OCCASIONS, todayISO, validateBooking } from '../utils/bookingValidation';

const initialValues = {
  name: '',
  email: '',
  date: '',
  time: '',
  guests: '2',
  occasion: 'Birthday',
  requests: '',
};

/**
 * Controlled reservation form.
 *
 * Props:
 *  - availableTimes: string[]  times for the selected date
 *  - dispatch: fn              reducer dispatch used to refresh times on date change
 *  - submitForm: fn(data) => boolean
 */
const BookingForm = ({ availableTimes = [], dispatch = () => {}, submitForm = () => true }) => {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitError, setSubmitError] = useState('');

  const errors = validateBooking(values, availableTimes);
  const isValid = Object.keys(errors).length === 0;

  // Only show an error once the visitor has interacted with that field.
  const errorFor = (field) => (touched[field] ? errors[field] : undefined);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({
      ...prev,
      [name]: value,
      // A new date has different slots, so the previous time is cleared.
      ...(name === 'date' ? { time: '' } : {}),
    }));
    if (name === 'date') dispatch({ type: 'UPDATE_TIMES', date: value });
    setSubmitError('');
  };

  const handleBlur = (event) => setTouched((prev) => ({ ...prev, [event.target.name]: true }));

  const handleSubmit = (event) => {
    event.preventDefault();
    // Mark every field as touched so all outstanding errors become visible.
    setTouched(Object.fromEntries(Object.keys(initialValues).map((key) => [key, true])));
    if (!isValid) return;

    const accepted = submitForm({ ...values, guests: Number(values.guests) });
    if (!accepted) {
      setSubmitError('Sorry, we could not complete your booking. Please try again or call us on (312) 555-0198.');
    }
  };

  /** Shared props that connect an input to its error message for screen readers. */
  const a11y = (field) => ({
    'aria-invalid': Boolean(errorFor(field)),
    'aria-describedby': errorFor(field) ? `${field}-error` : undefined,
  });

  const renderError = (field) =>
    errorFor(field) ? (
      <p id={`${field}-error`} className="field-error" role="alert">
        {errorFor(field)}
      </p>
    ) : null;

  const noTimes = values.date && !errors.date && availableTimes.length === 0;

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-labelledby="booking-form-title">
      <h2 id="booking-form-title">Book Now</h2>
      <p className="form-hint">Fields marked * are required.</p>

      <div className="form-grid">
        <div className="form-field">
          <label htmlFor="name">Full name *</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            value={values.name}
            onChange={handleChange}
            onBlur={handleBlur}
            {...a11y('name')}
          />
          {renderError('name')}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            {...a11y('email')}
          />
          {renderError('email')}
        </div>

        <div className="form-field">
          <label htmlFor="res-date">Choose date *</label>
          <input
            id="res-date"
            name="date"
            type="date"
            required
            min={todayISO()}
            value={values.date}
            onChange={handleChange}
            onBlur={handleBlur}
            {...a11y('date')}
          />
          {renderError('date')}
        </div>

        <div className="form-field">
          <label htmlFor="res-time">Choose time *</label>
          <select
            id="res-time"
            name="time"
            required
            disabled={!values.date || Boolean(errors.date)}
            value={values.time}
            onChange={handleChange}
            onBlur={handleBlur}
            {...a11y('time')}
          >
            <option value="">{values.date ? 'Select a time' : 'Choose a date first'}</option>
            {availableTimes.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {noTimes ? (
            <p className="field-error" role="status">
              We are fully booked on this date. Please choose another day.
            </p>
          ) : (
            renderError('time')
          )}
        </div>

        <div className="form-field">
          <label htmlFor="guests">Number of guests *</label>
          <input
            id="guests"
            name="guests"
            type="number"
            inputMode="numeric"
            required
            min={MIN_GUESTS}
            max={MAX_GUESTS}
            step="1"
            placeholder="2"
            value={values.guests}
            onChange={handleChange}
            onBlur={handleBlur}
            {...a11y('guests')}
          />
          {renderError('guests')}
        </div>

        <div className="form-field">
          <label htmlFor="occasion">Occasion *</label>
          <select
            id="occasion"
            name="occasion"
            required
            value={values.occasion}
            onChange={handleChange}
            onBlur={handleBlur}
            {...a11y('occasion')}
          >
            {OCCASIONS.map((occasion) => (
              <option key={occasion} value={occasion}>
                {occasion}
              </option>
            ))}
          </select>
          {renderError('occasion')}
        </div>

        <div className="form-field form-field--full">
          <label htmlFor="requests">Special requests (optional)</label>
          <textarea
            id="requests"
            name="requests"
            rows="3"
            maxLength={300}
            value={values.requests}
            onChange={handleChange}
          />
        </div>
      </div>

      {submitError && (
        <p className="submit-error" role="alert">
          {submitError}
        </p>
      )}

      <button type="submit" className="button-primary" disabled={!isValid}>
        Make Your Reservation
      </button>
    </form>
  );
};

export default BookingForm;
