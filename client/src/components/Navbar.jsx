import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Bell, LogOut, ShieldCheck, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, unreadCount, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.search]);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand">
          <picture>
            <source srcSet="/mahitam-logo.webp" type="image/webp" />
            <img
              src="/mahitam-logo.jpg"
              alt="MahiTam Car Consulting logo"
              width="66"
              height="44"
              decoding="async"
              style={{
                height: 44,
                width: 'auto',
                borderRadius: 8,
                objectFit: 'contain',
                background: '#050811',
              }}
            />
          </picture>
          <span>MahiTam</span>
        </Link>

        <button
          type="button"
          className="mt-mobile-toggle"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Main navigation">
          <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>
            Home
          </Link>

          <Link to="/buy" className={`nav-link ${location.pathname === '/buy' ? 'active' : ''}`}>
            Buy a Car
          </Link>

          <Link to="/sell" className={`nav-link ${location.pathname === '/sell' ? 'active' : ''}`}>
            Sell Your Car
          </Link>

          <Link to="/guides" className={`nav-link ${location.pathname.startsWith('/guides') ? 'active' : ''}`}>
            Guides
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
