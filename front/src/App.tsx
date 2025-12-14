import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom';
import ReservationList from './pages/Reservations/List';
import ReservationForm from './pages/Reservations/Form';
import ReservationDetail from './pages/Reservations/Detail';
import ReservationEdit from './pages/Reservations/Edit';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginModal from './components/LoginModal';
import Login from './pages/Login';
import Signup from './pages/Signup';

function NavBar() {
  const { requireLogin } = useAuth();
  const navigate = useNavigate();

  const handleProtectedNav = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    requireLogin({ message: '로그인이 필요합니다.', redirectUrl: href });
  };

  return (
    <header className="topbar">
      <div className="brand">Shop</div>
      <nav>
        <Link to="/reservations">픽업 예약</Link>
        <a href="/orders" onClick={handleProtectedNav('/orders')}>구매이력</a>
        <a href="/cart" onClick={handleProtectedNav('/cart')}>장바구니</a>
      </nav>
    </header>
  );
}

function AppShell() {
  return (
    <div className="app-shell">
      <NavBar />
      <main className="page">
        <Routes>
          <Route path="/" element={<Navigate to="/reservations" replace />} />
          <Route path="/reservations" element={<ReservationList />} />
          <Route path="/reservations/new" element={<ReservationForm />} />
          <Route path="/reservations/:id" element={<ReservationDetail />} />
          <Route path="/reservations/:id/edit" element={<ReservationEdit />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </main>
      <LoginModal />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
