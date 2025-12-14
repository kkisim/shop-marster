import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Login() {
  const navigate = useNavigate();
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  const redirect = params.get('redirect') || '/reservations';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setError(null);
  }, [email, password]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post(
        '/members/login',
        new URLSearchParams({ email, password }),
        {
          withCredentials: true,
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
        }
      );
      navigate(redirect, { replace: true });
    } catch (err: any) {
      setError('로그인에 실패했습니다. 아이디/비밀번호를 확인하세요.');
      console.error(err);
    }
  };

  const goSignup = () => {
    navigate(`/signup${redirect ? `?redirect=${encodeURIComponent(redirect)}` : ''}`);
  };

  return (
    <div className="card" style={{ maxWidth: 420, margin: '80px auto 40px' }}>
      <h2 style={{ marginBottom: 16 }}>로그인</h2>
      <form onSubmit={onSubmit}>
        <label style={{ display: 'block', marginBottom: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>이메일</div>
          <input
            className="form-control"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="이메일을 입력하세요"
          />
        </label>
        <label style={{ display: 'block', marginBottom: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>비밀번호</div>
          <input
            className="form-control"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            placeholder="비밀번호"
          />
        </label>
        {error && <div style={{ color: '#dc2626', marginBottom: 12 }}>{error}</div>}
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn btn-primary" type="submit" style={{ flex: 1 }}>로그인</button>
          <button className="btn" type="button" onClick={goSignup}>회원가입</button>
        </div>
      </form>
    </div>
  );
}
