import { ReservationStatus } from '../api/reservations';

export default function StatusBadge({ status }: { status: ReservationStatus }) {
  const tone = {
    REQUESTED: 'info',
    CONFIRMED: 'success',
    CANCELED: 'muted'
  }[status];
  return <span className={`badge ${tone}`}>{status}</span>;
}
