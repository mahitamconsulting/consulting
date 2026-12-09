import { Link } from 'react-router-dom';
import { ShieldCheck, Eye, Scale, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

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
          <div className="mt-eyebrow">Founded in 2026 · India</div>
          <h1>About MahiTam Car Consulting</h1>
          <p>
            An independent automotive consulting platform serving car buyers and sellers across
            India, with an initial focus on Tamil Nadu.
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
            <img
              src="/mahitam-logo.jpg"
              alt="MahiTam Car Consulting brand emblem"
              className="mt-about-img"
              style={{ objectFit: 'contain', background: '#050811' }}
              loading="lazy"
            />
          </div>

          <div className="mt-dark-surface" style={{ padding: 28 }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: 14 }}>
              Independent Car Buying &amp; Selling Guidance
            </h2>
            <p style={{ color: '#cbd5e1', lineHeight: 1.75, marginBottom: 14 }}>
              <strong>MahiTam Car Consulting</strong> was founded in 2026 in India to simplify one
              of the biggest financial decisions households make: choosing, evaluating, or selling
              a car.
            </p>
            <p style={{ color: '#94a3b8', lineHeight: 1.75, marginBottom: 22 }}>
              Rather than pushing high-pressure dealer inventory, our consulting approach centers
              on clear vehicle comparisons, honest new vs used guidance, inspection coordination,
              and structured buyer-seller connections across Tamil Nadu (including Coimbatore and
              Chennai) and India.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/buy" className="btn btn-gold">
                Explore Cars <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="btn btn-gold-outline">
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>

        <h2 style={{ fontSize: '1.45rem', marginBottom: 18 }}>Our Guiding Principles</h2>
        <div className="mt-grid-3">
          <div className="mt-card">
            <div className="mt-icon-box"><Scale size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>Independent Advice</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Guidance shaped around your daily usage, budget range, and long-term comfort.
            </p>
          </div>
          <div className="mt-card">
            <div className="mt-icon-box"><Eye size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>Transparency First</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Clear documentation reviews covering owner count, RC, insurance, FC, and pollution
              validity.
            </p>
          </div>
          <div className="mt-card">
            <div className="mt-icon-box"><ShieldCheck size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>Structured Connections</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Coordinated enquiries between genuine buyers and sellers with admin oversight.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
