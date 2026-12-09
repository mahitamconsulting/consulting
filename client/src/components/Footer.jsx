import { Link } from 'react-router-dom';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/seo';

export default function Footer() {
  return (
    <footer className="mt-footer">
      <div className="container">
        <div className="mt-footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              <picture>
                <source srcSet="/mahitam-logo.webp" type="image/webp" />
                <img
                  src="/mahitam-logo.jpg"
                  alt="MahiTam Car Consulting emblem"
                  width="63"
                  height="42"
                  loading="lazy"
                  decoding="async"
                  style={{ height: 42, width: 'auto', borderRadius: 8, background: '#050811' }}
                />
              </picture>
              <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#fff' }}>MahiTam</span>
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>
              Independent online used car consulting platform founded in 2026, helping buyers and
              sellers in Tiruppur, Avinashi, Palladam, Dharapuram, Udumalpet, Kangeyam, Pongalur,
              Coimbatore, Erode, and across Tamil Nadu make informed decisions.
            </p>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '0.95rem', marginBottom: 14 }}>Consulting Services</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.9rem' }}>
              <Link to="/" className="mt-footer-link">Home</Link>
              <Link to="/buy" className="mt-footer-link">Buy a Car</Link>
              <Link to="/sell" className="mt-footer-link">Sell Your Car</Link>
              <Link to="/used-car-consultation" className="mt-footer-link">Online Consultation</Link>
              <Link to="/car-comparison" className="mt-footer-link">Car Comparison</Link>
              <Link to="/vehicle-inspection" className="mt-footer-link">Vehicle Inspection</Link>
            </div>
          </div>

          <div>
            <h4 style={{ color: '#fff', fontSize: '0.95rem', marginBottom: 14 }}>Resources &amp; Info</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: '0.9rem' }}>
              <Link to="/how-it-works" className="mt-footer-link">How It Works</Link>
              <Link to="/about" className="mt-footer-link">About Us</Link>
              <Link to="/guides" className="mt-footer-link">Used Car Buying Guides</Link>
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
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-footer-link"
                style={{ display: 'flex', alignItems: 'center', gap: 8 }}
              >
                <MessageCircle size={15} color="#22c55e" /> WhatsApp Consultation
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
          <span>Copyright &copy; 2026 MahiTam Car Consulting. All rights reserved.</span>
          <span style={{ color: '#64748b' }}>Online Used Car Consultant · Tiruppur &amp; Tamil Nadu</span>
        </div>
      </div>
    </footer>
  );
}
