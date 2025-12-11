import { useAuth } from '../context/AuthContext';
import { Modal } from './Modal';

export default function LoginModal() {
  const { showLogin, message, close, goLogin } = useAuth();
  return (
    <Modal open={showLogin} onClose={close} title="로그인이 필요합니다">
      <p style={{ marginBottom: 16 }}>{message || '로그인 후 이용해주세요.'}</p>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <button className="btn" onClick={close}>닫기</button>
        <button className="btn primary" onClick={goLogin}>로그인하기</button>
      </div>
    </Modal>
  );
}
