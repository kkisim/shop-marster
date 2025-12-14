import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Signup() {
  const navigate = useNavigate();
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const redirect = params.get('redirect') || '/reservations';

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    address: ''
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
    setSuccess(null);
  }, [form]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    try {
      await axios.post(
        '/members/new',
        new URLSearchParams(form),
        {
          withCredentials: true,
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        }
      );
      setSuccess('회원가입이 완료되었습니다. 로그인 해주세요.');
      navigate(`/login?redirect=${encodeURIComponent(redirect)}`, { replace: true });
    } catch (err: any) {
      setError(err?.response?.data || '회원가입에 실패했습니다. 입력값을 확인해주세요.');
      console.error(err);
    }
  };

  return (
    <div className="card" style={{ maxWidth: 480, margin: '80px auto 40px' }}>
      <h2 style={{ marginBottom: 16 }}>회원가입</h2>
      <form onSubmit={onSubmit}>
        <label style={{ display: 'block', marginBottom: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>이름</div>
          <input
            className="form-control"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
            placeholder="이름"
          />
        </label>
        <label style={{ display: 'block', marginBottom: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>이메일</div>
          <input
            className="form-control"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
            placeholder="이메일"
          />
        </label>
        <label style={{ display: 'block', marginBottom: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>비밀번호</div>
          <input
            className="form-control"
            type="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            minLength={8}
            maxLength={16}
            placeholder="8~16자 비밀번호"
          />
        </label>
        <label style={{ display: 'block', marginBottom: 16 }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>주소</div>
          <input
            className="form-control"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            required
            placeholder="주소를 입력하세요"
          />
        </label>
        {error && <div style={{ color: '#dc2626', marginBottom: 12 }}>{error}</div>}
        {success && <div style={{ color: '#16a34a', marginBottom: 12 }}>{success}</div>}
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-primary" type="submit" style={{ flex: 1 }}>회원가입</button>
          <button
            className="btn"
            type="button"
            onClick={() => navigate(`/login?redirect=${encodeURIComponent(redirect)}`)}
          >
            로그인으로
          </button>
        </div>
      </form>
    </div>
  );
}
