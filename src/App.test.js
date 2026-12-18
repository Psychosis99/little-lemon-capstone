import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { fetchAPI } from './utils/api';
import { todayISO } from './utils/bookingValidation';

const renderAt = (path) =>
  render(
    <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <App />
    </MemoryRouter>
  );

test('renders the home page with header, main and footer landmarks', () => {
  renderAt('/');
  expect(screen.getByRole('heading', { level: 1, name: 'Little Lemon' })).toBeInTheDocument();
  expect(screen.getByRole('banner')).toBeInTheDocument();
  expect(screen.getByRole('main')).toBeInTheDocument();
  expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  expect(screen.getByText("This week's specials!")).toBeInTheDocument();
});

test('completing a booking navigates to the confirmation page', async () => {
  const user = userEvent.setup();
  renderAt('/booking');

  // Find a date in the next two weeks that has free slots.
  let date;
  let times = [];
  for (let i = 1; i <= 14 && times.length === 0; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    date = todayISO(d);
    times = fetchAPI(d);
  }

  await user.type(screen.getByLabelText(/full name/i), 'Srinjoy');
  await user.type(screen.getByLabelText(/email/i), 'srinjoy@example.com');
  await user.type(screen.getByLabelText(/choose date/i), date);
  await user.selectOptions(screen.getByLabelText(/choose time/i), times[0]);
  await user.click(screen.getByRole('button', { name: /make your reservation/i }));

  expect(await screen.findByRole('heading', { name: /booking confirmed/i })).toBeInTheDocument();
  expect(screen.getByText(times[0])).toBeInTheDocument();
});

test('shows a not-found page for unknown routes', () => {
  renderAt('/does-not-exist');
  expect(screen.getByRole('heading', { name: /page not found/i })).toBeInTheDocument();
});
