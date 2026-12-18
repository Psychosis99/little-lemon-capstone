import BookingForm from './BookingForm';

/** Reservations page: introduction plus the booking form. */
const BookingPage = ({ availableTimes, dispatch, submitForm }) => (
  <section className="booking-page" aria-labelledby="booking-title">
    <div className="booking-page__banner">
      <div className="container">
        <h1 id="booking-title">Reserve a Table</h1>
        <p>Tables can be booked for up to 10 guests. For larger groups, please call us.</p>
      </div>
    </div>
    <div className="container">
      <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />
    </div>
  </section>
);

export default BookingPage;
