import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import BookingForm from './components/BookingForm';

test('opens the booking form from the home page', () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: /reserve table/i }));
  expect(screen.getByLabelText(/choose date/i)).toBeRequired();
  expect(screen.getByLabelText(/choose time/i)).toBeRequired();
});

test('requests availability for a changed date', () => {
  const dispatch = jest.fn();
  render(<BookingForm availableTimes={['18:00']} dispatch={dispatch} submitForm={jest.fn()} />);
  fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: '2026-12-15' } });
  expect(dispatch).toHaveBeenCalledWith({ date: new Date('2026-12-15') });
});

test('submits the completed reservation', () => {
  const submitForm = jest.fn();
  render(<BookingForm availableTimes={['18:00']} dispatch={jest.fn()} submitForm={submitForm} />);
  fireEvent.change(screen.getByLabelText(/choose date/i), { target: { value: '2026-12-15' } });
  fireEvent.change(screen.getByLabelText(/choose time/i), { target: { value: '18:00' } });
  fireEvent.change(screen.getByLabelText(/number of guests/i), { target: { value: '2' } });
  fireEvent.change(screen.getByLabelText(/occasion/i), { target: { value: 'Birthday' } });
  fireEvent.click(screen.getByRole('button', { name: /submit/i }));
  expect(submitForm).toHaveBeenCalledWith({ date: '2026-12-15', times: '18:00', guests: '2', occ: 'Birthday' });
});

test('shows when no times are available', () => {
  render(<BookingForm availableTimes={[]} dispatch={jest.fn()} submitForm={jest.fn()} />);
  expect(screen.getByRole('option', { name: 'No available times' })).toBeDisabled();
});
