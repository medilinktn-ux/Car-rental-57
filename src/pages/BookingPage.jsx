import { useContext } from 'react';
import { BookingContext } from '@/context/BookingContext';

export default function BookingPage() {
  const booking = useContext(BookingContext);
  return (
    <div>
      <h1>Booking</h1>
      <pre>{JSON.stringify(booking, null, 2)}</pre>
    </div>
  );
}