import ReservationCTA from '../ReservationCTA';

export default function ReservationCTAExample() {
  return (
    <ReservationCTA
      onSubmit={(data) => console.log('Reservation submitted:', data)}
    />
  );
}
