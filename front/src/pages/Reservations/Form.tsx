import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createReservation, ReservationFormPayload } from '../../api/reservations';
import { useAuth } from '../../context/AuthContext';

export default function ReservationForm() {
  const navigate = useNavigate();
  const { requireLogin } = useAuth();
  const [form, setForm] = useState<ReservationFormPayload>({
    itemId: 0,
    pickupDateTime: '',
    memo: ''
  });
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      await createReservation(form);
      navigate('/reservations');
    } catch (err: any) {
      if (err.response?.status === 401) {
        requireLogin({ message: '로그인 후 예약을 생성할 수 있습니다.' });
      } else {
        setError('예약 생성 중 문제가 발생했습니다.');
        console.error(err);
      }
    }
  };

  return (
    <form className="card" onSubmit={onSubmit}>
      <h3>새 예약</h3>
      {error && <div style={{ marginBottom: 12, color: '#f87171' }}>{error}</div>}
      <label>상품 ID
        <input type="number" value={form.itemId}
          onChange={e => setForm({ ...form, itemId: Number(e.target.value) })} required />
      </label>
      <label>픽업 일시
        <input type="datetime-local" value={form.pickupDateTime}
          onChange={e => setForm({ ...form, pickupDateTime: e.target.value })} required />
      </label>
      <label>메모
        <textarea value={form.memo || ''} onChange={e => setForm({ ...form, memo: e.target.value })} />
      </label>
      <button className="btn primary" type="submit">저장</button>
    </form>
  );
}
