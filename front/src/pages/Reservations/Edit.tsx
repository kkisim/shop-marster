import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getReservation, updateReservation, ReservationFormPayload, ReservationDetail } from '../../api/reservations';
import { useAuth } from '../../context/AuthContext';

export default function ReservationEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { requireLogin } = useAuth();
  const [form, setForm] = useState<ReservationFormPayload | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) getReservation(Number(id))
      .then((data: ReservationDetail & { itemId: number }) => {
        setForm({
          itemId: data.itemId,
          pickupDateTime: data.pickupAt.replace(' ', 'T'),
          memo: data.memo,
          status: data.status
        });
      })
      .catch((err) => {
        if (err.response?.status === 401) {
          requireLogin({ message: '로그인 후 예약을 수정할 수 있습니다.' });
        } else {
          setError('예약을 불러오는 중 오류가 발생했습니다.');
        }
      });
  }, [id, requireLogin]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !form) return;
    try {
      await updateReservation(Number(id), form);
      navigate(`/reservations/${id}`);
    } catch (err: any) {
      if (err.response?.status === 401) {
        requireLogin({ message: '로그인 후 예약을 수정할 수 있습니다.' });
      } else {
        setError('수정 중 오류가 발생했습니다.');
      }
    }
  };

  if (error) return <div className="card">{error}</div>;
  if (!form) return <div>Loading...</div>;

  return (
    <form className="card" onSubmit={onSubmit}>
      <h3>예약 수정</h3>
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
      <button className="btn primary" type="submit">수정 저장</button>
    </form>
  );
}
