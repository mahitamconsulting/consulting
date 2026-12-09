import { Link } from 'react-router-dom';
import { ShieldCheck, Eye, Scale, ArrowRight, MapPin } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { SERVICE_AREAS } from '../utils/seo';

export default function AboutPage() {
  return (
    <div className="mt-page" style={{ minHeight: 'calc(100vh - 74px)' }}>
      <section className="mt-subhero">
        <div className="container mt-anim-up">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'About Us' },
            ]}
          />
          <div className="mt-eyebrow">Founded in 2026 · Online Consulting Platform</div>
          <h1>About MahiTam</h1>
          <p>
            An independent online used car consulting platform helping buyers and sellers across
            Tiruppur, Tamil Nadu, and India make clear, informed decisions.
          </p>
        </div>
      </section>

      <div className="container page-section">
        <div className="mt-split-grid" style={{ marginBottom: 38, alignItems: 'center' }}>
          <div
            style={{
              borderRadius: 16,
              overflow: 'hidden',
              border: '1px solid rgba(212, 168, 67, 0.28)',
            }}
          >
            <picture>
              <source srcSet="/mahitam-logo.webp" type="image/webp" />
              <img
                src="/mahitam-logo.jpg"
                alt="MahiTam Car Consulting emblem"
                className="mt-about-img"
                width="800"
                height="532"
                style={{ objectFit: 'contain', background: '#050811' }}
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>

          <div className="mt-dark-surface" style={{ padding: 28 }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: 14 }}>
              Independent Car Consulting—Not a Dealership
            </h2>
            <p style={{ color: '#cbd5e1', lineHeight: 1.75, marginBottom: 14 }}>
              <strong>MahiTam Car Consulting</strong> was founded in 2026 to make second hand car
              buying and selling easier to understand. We operate as an online used car consulting
              platform rather than a traditional dealership or used-car yard.
            </p>
            <p style={{ color: '#94a3b8', lineHeight: 1.75, marginBottom: 22 }}>
              Instead of pushing inventory to meet sales quotas, our role is to guide buyers and
              sellers through budget shortlisting, side-by-side vehicle comparisons, inspection
              coordination, and document clarity—serving Tiruppur and surrounding Tamil Nadu towns
              including Avinashi, Palladam, Dharapuram, Udumalpet, Kangeyam, Pongalur, Coimbatore,
              and Erode.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/used-car-consultation" className="btn btn-gold">
                Start Consultation <ArrowRight size={16} />
              </Link>
              <Link to="/how-it-works" className="btn btn-gold-outline">
                How It Works
              </Link>
              <Link to="/contact" className="btn btn-gold-outline">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>

        <h2 style={{ fontSize: '1.45rem', marginBottom: 18 }}>Our Core Values &amp; Approach</h2>
        <div className="mt-grid-3" style={{ marginBottom: 36 }}>
          <div className="mt-card">
            <div className="mt-icon-box"><Scale size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>Independent Advice</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Recommendations shaped around your daily commute, family requirements, fuel budget,
              and long-term comfort.
            </p>
          </div>
          <div className="mt-card">
            <div className="mt-icon-box"><Eye size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>Transparency First</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Honest explanations of vehicle pros, cons, resale considerations, and document checks
              covering RC, insurance, FC, and PUC validity.
            </p>
          </div>
          <div className="mt-card">
            <div className="mt-icon-box"><ShieldCheck size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>Structured Guidance</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Step-by-step online consulting and coordinated buyer-seller enquiries designed to save
              your time and reduce guesswork.
            </p>
          </div>
        </div>

        <div className="mt-dark-surface" style={{ padding: 26 }}>
          <h2 style={{ fontSize: '1.25rem', marginBottom: 10 }}>Where We Serve</h2>
          <p style={{ color: '#94a3b8', fontSize: '0.94rem', marginBottom: 16 }}>
            Our primary focus is online used car consultation for Tiruppur and neighbouring towns
            across western Tamil Nadu:
          </p>
          <div className="mt-area-chips">
            {SERVICE_AREAS.map((area) => (
              <span key={area} className="mt-area-chip">
                <MapPin size={13} color="#d4a843" /> {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
