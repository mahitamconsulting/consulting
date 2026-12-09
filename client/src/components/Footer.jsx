import { Link } from 'react-router-dom';
import { Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-footer">
      <div className="container">
        <div className="mt-footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <img
                src="/mahitam-logo.jpg"
                alt="MahiTam Car Consulting Logo"
                loading="lazy"
                style={{ height: 42, width: 'auto', borderRadius: 8, background: '#050811' }}
              />
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>MahiTam</span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
              Independent online car consulting platform founded in 2026 in India, helping
              customers across Tamil Nadu and India make smarter car-buying and selling decisions.
            </p>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '0.95rem', marginBottom: 14 }}>Page Index</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.9rem' }}>
              <Link to="/" className="mt-footer-link">Home</Link>
              <Link to="/buy" className="mt-footer-link">Buy a Car</Link>
              <Link to="/sell" className="mt-footer-link">Sell Your Car</Link>
              <Link to="/used-car-consultation" className="mt-footer-link">Used Car Consultation</Link>
              <Link to="/car-comparison" className="mt-footer-link">Car Comparison</Link>
            </div>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '0.95rem', marginBottom: 14 }}>Resources &amp; Info</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.9rem' }}>
              <Link to="/about" className="mt-footer-link">About Us</Link>
              <Link to="/guides" className="mt-footer-link">Car Buying Guides</Link>
              <Link to="/guides/complete-used-car-buying-checklist" className="mt-footer-link">Used Car Checklist</Link>
              <Link to="/contact" className="mt-footer-link">Contact Us</Link>
            </div>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '0.95rem', marginBottom: 14 }}>Contact Details</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.9rem' }}>
              <a href="tel:+918428863860" className="mt-footer-link" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={15} color="#d4a843" /> +91 8428863860
              </a>
              <a href="tel:+919787715732" className="mt-footer-link" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Phone size={15} color="#d4a843" /> +91 9787715732
              </a>
              <a href="mailto:mahitamconsulting@gmail.com" className="mt-footer-link" style={{ display: 'flex', alignItems: 'center', gap: 8, wordBreak: 'break-word' }}>
                <Mail size={15} color="#d4a843" /> mahitamconsulting@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
            paddingTop: 22,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: '0.86rem',
          }}
        >
          <span>Copyright &copy; 2026 MahiTam. All rights reserved.</span>
          <span style={{ color: '#64748b' }}>MahiTam Car Consulting · Tamil Nadu &amp; India</span>
        </div>
      </div>
    </footer>
  );
}
