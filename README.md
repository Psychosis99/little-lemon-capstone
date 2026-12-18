# Little Lemon – Table Booking Web App

Capstone project for the **Meta Front-End Developer Professional Certificate** (Coursera).
A responsive React web app for Little Lemon, a family-owned Mediterranean restaurant in Chicago,
whose main feature is an accessible, validated table reservation form.

## Features

- **Home page** following the Little Lemon wireframe: hero with call to action, this week's specials,
  testimonials, About section and footer.
- **Reservation form** (`/booking`)
  - Controlled form: name, email, date, time, number of guests (1–10), occasion and special requests.
  - Available times come from the booking API and refresh whenever the date changes (`useReducer`).
  - HTML5 validation attributes plus JavaScript validation with clear error messages.
  - The submit button stays disabled until every field is valid.
  - Edge cases handled: past dates, impossible dates, a time that is no longer available,
    fully booked days, guest counts outside 1–10, decimals, and a rejected booking.
- **Confirmation page** (`/confirmed`) with a summary of the booking.
- **Accessibility:** semantic landmarks (`header`, `nav`, `main`, `section`, `article`, `footer`),
  a skip link, labelled form controls, `aria-invalid` / `aria-describedby` on fields with errors,
  `role="alert"` messages, an `aria-expanded` mobile menu button, visible focus styles and
  support for reduced motion.
- **Responsive** layout for mobile, tablet and desktop, with a collapsible menu on small screens.
- Open Graph and description meta tags for SEO and link previews.
- **Unit tests** (Jest + React Testing Library) for the form, reducer, validation rules and routing.

## Tech stack

React 18 · React Router 6 · Create React App · Jest · React Testing Library

## Getting started

Requirements: [Node.js](https://nodejs.org/) 18 or newer and npm.

```bash
git clone https://github.com/Psychosis99/little-lemon-capstone.git
cd little-lemon-capstone
npm install
npm start
```

The app opens at http://localhost:3000.

| Command          | What it does                                  |
| ---------------- | --------------------------------------------- |
| `npm start`      | Runs the app in development mode              |
| `npm test`       | Runs the unit tests in watch mode             |
| `npm run test:ci`| Runs all unit tests once (no watch)           |
| `npm run build`  | Builds an optimised production bundle         |

## How to try the booking form

1. Click **Reserve a Table** on the home page, or **Reservations** in the menu.
2. Enter a name and email, pick a date, then choose one of the available times.
3. Set the number of guests and the occasion, then click **Make Your Reservation**.
4. You are taken to the confirmation page with your booking details.

Try leaving fields empty, typing an invalid email or entering 12 guests to see the validation messages.

## Project structure

```
src/
├── App.js                    # Page shell: skip link, header, routes, footer
├── components/
│   ├── Main.js               # Routes, available-times reducer, submitForm
│   ├── BookingPage.js        # Reservation page layout
│   ├── BookingForm.js        # Controlled, validated booking form
│   ├── ConfirmedBooking.js   # Confirmation page
│   ├── Header.js / Nav.js    # Site header and responsive navigation
│   ├── Hero.js, Specials.js, Testimonials.js, About.js, Footer.js
│   └── *.test.js             # Component and reducer tests
├── utils/
│   ├── api.js                # Mock booking API (fetchAPI / submitAPI)
│   └── bookingValidation.js  # Validation rules (unit tested)
├── assets/                   # Logo and dish illustrations (SVG)
└── index.css                 # Global styles and responsive breakpoints
```

## Notes

- The booking API is the mock `fetchAPI` / `submitAPI` provided in the course. It is bundled
  locally in `src/utils/api.js`, so the app needs no back end or internet connection.
- Menu, Order Online and Login are placeholder pages, as they are outside the scope of this capstone.
