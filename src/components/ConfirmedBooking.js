import { Link, useLocation } from 'react-router-dom';
import { parseLocalDate } from '../utils/bookingValidation';

/** Shown after a successful booking. Reads the booking from router state. */
const ConfirmedBooking = () => {
  const booking = useLocation().state?.booking;
  const date = booking ? parseLocalDate(booking.date) : null;

  return (
    <section className="confirmed container" aria-labelledby="confirmed-title">
      <h1 id="confirmed-title">Booking Confirmed!</h1>
      {booking ? (
        <>
          <p>Thank you, {booking.name}. Your table is reserved. A confirmation has been sent to {booking.email}.</p>
          <dl className="confirmed__details">
            <dt>Date</dt>
            <dd>{date ? date.toLocaleDateString(undefined, { dateStyle: 'full' }) : booking.date}</dd>
            <dt>Time</dt>
            <dd>{booking.time}</dd>
            <dt>Guests</dt>
            <dd>{booking.guests}</dd>
            <dt>Occasion</dt>
            <dd>{booking.occasion}</dd>
          </dl>
        </>
      ) : (
        <p>Your table is reserved. We look forward to seeing you at Little Lemon.</p>
      )}
      <Link to="/" className="button-primary">
        Back to Home
      </Link>
    </section>
  );
};

export default ConfirmedBooking;
