# Little Lemon · Table booking

A React restaurant website with a table reservation flow, built as part of Meta's Front-End Developer course on Coursera.

![Little Lemon booking interface](src/images/github-cover.png)

## Booking flow

1. Open **Reserve Table** from the home page.
2. Choose a date and one of the available times.
3. Enter the number of guests and the occasion.
4. Submit the form to reach the confirmation page.

Availability is generated locally from the selected date. Submission is simulated: this project has no restaurant backend, persistent reservations or real availability service.

## Implementation

- React Router handles home, booking and confirmation routes.
- `Main.js` uses a reducer to update available times when the date changes.
- `BookingForm.js` manages form values and passes a completed reservation to its parent.
- Labelled inputs and native required fields provide the basic form interaction.

## Run locally

Use Node.js 22 and npm.

```bash
npm ci
npm start
```

```bash
npm test -- --watchAll=false
npm run build
```

GitHub Actions checks tests and compilation. Tests exercise navigation to the booking form, date changes and form submission.

## Structure

| Path | Purpose |
| --- | --- |
| `src/components/Main.js` | Routes, availability and submission |
| `src/components/BookingForm.js` | Reservation form |
| `src/components/ConfirmedBooking.js` | Confirmation screen |
| `src/App.test.js` | Booking interaction tests |

## En español

Proyecto formativo de reservas para Little Lemon. La parte funcional es el recorrido de reserva; las demás secciones presentan el restaurante. Los horarios y el envío se simulan en el navegador.
