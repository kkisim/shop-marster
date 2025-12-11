import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getReservation, cancelReservation, ReservationDetail as DetailType } from '../../api/reservations';
import StatusBadge from '../../components/StatusBadge';
import { useAuth } from '../../context/AuthContext';

export default function ReservationDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { requireLogin } = useAuth();
  const [detail, setDetail] = useState<DetailType | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) getReservation(Number(id))
      .then(setDetail)
      .catch((err) => {
        if (err.response?.status === 401) {
          requireLogin({ message: '로그인 후 예약 상세를 볼 수 있습니다.' });
        } else {
          setError('예약을 불러오는 중 오류가 발생했습니다.');
        }
      });
  }, [id, requireLogin]);

  const onCancel = async () => {
    if (!id) return;
    try {
      await cancelReservation(Number(id));
      navigate('/reservations');
    } catch (err: any) {
      if (err.response?.status === 401) {
        requireLogin({ message: '로그인 후 예약을 취소할 수 있습니다.' });
      } else {
        setError('취소 중 오류가 발생했습니다.');
      }
    }
  };

  if (error) return <div className="card">{error}</div>;
  if (!detail) return <div>Loading...</div>;

  return (
    <div className="card">
      <div className="page-header">
        <h3>예약 상세 #{detail.id}</h3>
        <div><Link to={`/reservations/${detail.id}/edit`}>수정</Link></div>
      </div>
      <p><strong>상품</strong> {detail.itemNm}</p>
      <p><strong>픽업</strong> {detail.pickupAt}</p>
      <p><strong>상태</strong> <StatusBadge status={detail.status} /></p>
      <p><strong>메모</strong> {detail.memo || '없음'}</p>
      <button className="btn danger" onClick={onCancel}>취소</button>
    </div>
  );
}
