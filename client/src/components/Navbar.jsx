import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, unreadCount, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <img
            src="/mahitam-logo.jpg"
            alt="MahiTam Car Consulting"
            style={{
              height: 44,
              width: 'auto',
              borderRadius: 8,
              objectFit: 'contain',
              background: '#050811',
            }}
          />
          <span>MahiTam</span>
        </Link>

        <nav className="nav-links">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            Home
          </Link>

          <Link to="/buy" className={`nav-link ${location.pathname === '/buy' ? 'active' : ''}`}>
            Buy a Car
          </Link>

          <Link to="/sell" className={`nav-link ${location.pathname === '/sell' ? 'active' : ''}`}>
            Sell Your Car
          </Link>

          <Link to="/contact" className={`nav-link ${location.pathname === '/contact' ? 'active' : ''}`}>
            Contact
          </Link>

          {user?.role === 'admin' && (
            <>
              <Link
                to="/admin"
                className={`nav-link ${location.pathname === '/admin' ? 'active' : ''}`}
              >
                <ShieldCheck size={14} style={{ marginRight: 4, verticalAlign: 'middle' }} />
                Admin
              </Link>

              <Link to="/admin?tab=notifications" className="bell-btn" title="Notifications">
                <Bell size={16} />
                {unreadCount > 0 && <span className="bell-count">{unreadCount}</span>}
              </Link>

              <button onClick={handleLogout} className="btn btn-gold-outline btn-sm">
                <LogOut size={14} />
                Logout
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
