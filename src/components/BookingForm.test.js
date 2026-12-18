import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import BookingForm from './BookingForm';
import { todayISO } from '../utils/bookingValidation';

const TIMES = ['17:00', '18:30', '20:00'];

/** Returns a YYYY-MM-DD string `days` from today. */
const dayFromToday = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return todayISO(d);
};

const renderForm = (props = {}) => {
  const dispatch = jest.fn();
  const submitForm = jest.fn(() => true);
  render(<BookingForm availableTimes={TIMES} dispatch={dispatch} submitForm={submitForm} {...props} />);
  return { dispatch, submitForm, user: userEvent.setup() };
};

const fillValidForm = async (user) => {
  await user.type(screen.getByLabelText(/full name/i), 'Srinjoy');
  await user.type(screen.getByLabelText(/email/i), 'srinjoy@example.com');
  await user.type(screen.getByLabelText(/choose date/i), dayFromToday(3));
  await user.selectOptions(screen.getByLabelText(/choose time/i), '18:30');
  await user.clear(screen.getByLabelText(/number of guests/i));
  await user.type(screen.getByLabelText(/number of guests/i), '4');
  await user.selectOptions(screen.getByLabelText(/occasion/i), 'Anniversary');
};

describe('BookingForm', () => {
  test('renders the static heading', () => {
    renderForm();
    expect(screen.getByText('Book Now')).toBeInTheDocument();
  });

  test('applies HTML5 validation attributes', () => {
    renderForm();
    const date = screen.getByLabelText(/choose date/i);
    const guests = screen.getByLabelText(/number of guests/i);

    expect(screen.getByLabelText(/full name/i)).toBeRequired();
    expect(screen.getByLabelText(/email/i)).toHaveAttribute('type', 'email');
    expect(date).toBeRequired();
    expect(date).toHaveAttribute('min', todayISO());
    expect(screen.getByLabelText(/choose time/i)).toBeRequired();
    expect(guests).toHaveAttribute('min', '1');
    expect(guests).toHaveAttribute('max', '10');
    expect(screen.getByLabelText(/occasion/i)).toBeRequired();
  });

  test('shows the available times as options once a date is chosen', async () => {
    const { user, dispatch } = renderForm();
    const date = dayFromToday(1);
    await user.type(screen.getByLabelText(/choose date/i), date);

    expect(dispatch).toHaveBeenCalledWith({ type: 'UPDATE_TIMES', date });
    TIMES.forEach((time) => expect(screen.getByRole('option', { name: time })).toBeInTheDocument());
  });

  test('keeps the submit button disabled until the form is valid', async () => {
    const { user } = renderForm();
    const button = screen.getByRole('button', { name: /make your reservation/i });
    expect(button).toBeDisabled();

    await fillValidForm(user);
    expect(button).toBeEnabled();
  });

  test('submits the booking data when the form is valid', async () => {
    const { user, submitForm } = renderForm();
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: /make your reservation/i }));

    expect(submitForm).toHaveBeenCalledWith(
      expect.objectContaining({ name: 'Srinjoy', time: '18:30', guests: 4, occasion: 'Anniversary' })
    );
  });

  test('shows an error message for an invalid email after leaving the field', async () => {
    const { user } = renderForm();
    const email = screen.getByLabelText(/email/i);
    await user.type(email, 'not-an-email');
    await user.tab();

    expect(screen.getByText('Please enter a valid email address.')).toBeInTheDocument();
    expect(email).toHaveAttribute('aria-invalid', 'true');
  });

  test('shows an error message when the number of guests is out of range', async () => {
    const { user } = renderForm();
    const guests = screen.getByLabelText(/number of guests/i);
    await user.clear(guests);
    await user.type(guests, '12');
    await user.tab();

    expect(screen.getByText(/between 1 and 10 guests/i)).toBeInTheDocument();
  });

  test('tells the visitor when a date is fully booked', async () => {
    const { user } = renderForm({ availableTimes: [] });
    await user.type(screen.getByLabelText(/choose date/i), dayFromToday(2));

    expect(screen.getByText(/fully booked on this date/i)).toBeInTheDocument();
  });

  test('shows a meaningful error if the booking is rejected', async () => {
    const { user } = renderForm({ submitForm: jest.fn(() => false) });
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: /make your reservation/i }));

    expect(screen.getByText(/could not complete your booking/i)).toBeInTheDocument();
  });
});
