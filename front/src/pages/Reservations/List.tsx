import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { listReservations, ReservationSummary } from '../../api/reservations';
import StatusBadge from '../../components/StatusBadge';
import { useAuth } from '../../context/AuthContext';

export default function ReservationList() {
  const { requireLogin } = useAuth();
  const [data, setData] = useState<{ content: ReservationSummary[] }>({ content: [] });

  useEffect(() => {
    listReservations()
      .then(setData)
      .catch((err) => {
        if (err.response?.status === 401) {
          requireLogin({ message: '로그인 후 예약 목록을 볼 수 있습니다.' });
        } else {
          console.error(err);
        }
      });
  }, [requireLogin]);

  return (
    <div>
      <div className="page-header">
        <h2>픽업 예약 목록</h2>
        <Link className="btn primary" to="/reservations/new">새 예약</Link>
      </div>
      <table className="table">
        <thead>
          <tr><th>ID</th><th>상품</th><th>픽업일시</th><th>상태</th><th></th></tr>
        </thead>
        <tbody>
          {data.content.map(r => (
            <tr key={r.id}>
              <td>{r.id}</td>
              <td>{r.itemNm}</td>
              <td>{r.pickupAt}</td>
              <td><StatusBadge status={r.status} /></td>
              <td>
                <Link to={`/reservations/${r.id}`}>보기</Link>
                <span> | </span>
                <Link to={`/reservations/${r.id}/edit`}>수정</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
