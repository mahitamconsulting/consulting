import { Link } from 'react-router-dom';
import { Home, Car, PlusCircle, BookOpen, PhoneCall } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="mt-page" style={{ minHeight: 'calc(100vh - 74px)', display: 'flex', alignItems: 'center' }}>
      <div className="container page-section" style={{ maxWidth: 680 }}>
        <div className="mt-dark-surface" style={{ padding: 36, textAlign: 'center' }}>
          <div className="mt-eyebrow">404 · Page Not Found</div>
          <h1 style={{ fontSize: '2rem', marginBottom: 12 }}>
            We Couldn&apos;t Find That Page
          </h1>
          <p style={{ color: '#94a3b8', marginBottom: 26, lineHeight: 1.7 }}>
            The link you followed may have moved or no longer exists. Use the options below to
            continue exploring MahiTam Car Consulting.
          </p>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn-gold">
              <Home size={16} /> Home
            </Link>
            <Link to="/buy" className="btn btn-gold-outline">
              <Car size={16} /> Buy a Car
            </Link>
            <Link to="/sell" className="btn btn-gold-outline">
              <PlusCircle size={16} /> Sell Your Car
            </Link>
            <Link to="/guides" className="btn btn-gold-outline">
              <BookOpen size={16} /> Car Guides
            </Link>
            <Link to="/contact" className="btn btn-gold-outline">
              <PhoneCall size={16} /> Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
