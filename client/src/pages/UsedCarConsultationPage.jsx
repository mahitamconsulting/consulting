import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Wrench,
  FileCheck2,
  Search,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { buildWhatsAppUrl } from '../utils/seo';

export default function UsedCarConsultationPage() {
  return (
    <div className="mt-page" style={{ minHeight: 'calc(100vh - 74px)' }}>
      <section className="mt-subhero">
        <div className="container mt-anim-up">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Online Consultation' },
            ]}
          />
          <div className="mt-eyebrow">Online Used Car Advisory · Tiruppur &amp; Tamil Nadu</div>
          <h1>Get Expert Guidance Before Buying a Used Car</h1>
          <p>
            Independent online used car consultation across Tiruppur, Avinashi, Palladam,
            Dharapuram, Udumalpet, Kangeyam, Pongalur, Coimbatore, Erode, and Tamil Nadu. Make
            confident pre-owned decisions with structured shortlisting, comparisons, and document
            review guidance.
          </p>
        </div>
      </section>

      <div className="container page-section">
        <div className="mt-split-grid" style={{ marginBottom: 36, alignItems: 'center' }}>
          <div
            style={{
              borderRadius: 16,
              overflow: 'hidden',
              border: '1px solid rgba(212, 168, 67, 0.28)',
            }}
          >
            <picture>
              <source srcSet="/inspection-banner.webp" type="image/webp" />
              <img
                src="/inspection-banner.jpg"
                alt="Pre-purchase used car engine bay check coordinated by MahiTam consulting"
                className="mt-about-img"
                width="1200"
                height="669"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </div>

          <div className="mt-dark-surface" style={{ padding: 28 }}>
            <h2 style={{ fontSize: '1.45rem', marginBottom: 12 }}>
              Why Work with an Online Used Car Consultant?
            </h2>
            <p style={{ color: '#cbd5e1', lineHeight: 1.75, marginBottom: 14 }}>
              Buying a second hand car in Tiruppur or nearby cities involves far more than checking
              paint shine or asking price. Unreported accident repairs, odometer tampering, pending
              loan hypothecation, lapsed insurance, or mismatched fuel choices can turn an apparent
              bargain into an expensive headache.
            </p>
            <p style={{ color: '#94a3b8', lineHeight: 1.75, marginBottom: 22 }}>
              Because MahiTam is an independent consulting platform—not a car dealership—our online
              consultation focuses purely on helping you choose the right vehicle for your real
              usage and budget.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-gold">
                Request Consultation <ArrowRight size={16} />
              </Link>
              <a
                href={buildWhatsAppUrl('Hello MahiTam, I would like an online used car consultation.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <h2 style={{ fontSize: '1.45rem', marginBottom: 18 }}>
          What Our Online Used Car Consultation Covers
        </h2>
        <div className="mt-grid-3" style={{ marginBottom: 36 }}>
          <div className="mt-card">
            <div className="mt-icon-box"><Search size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>Budget Shortlisting &amp; Valuation</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Narrow down dependable models for your budget and evaluate asking prices against owner
              count, kilometers driven, year, and regional demand.
            </p>
          </div>

          <div className="mt-card">
            <div className="mt-icon-box"><Wrench size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>Inspection Coordination</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Guidance on evaluating mechanical health, chassis condition, and road-test behaviour,
              plus inspection coordination before any advance payment.{' '}
              <Link to="/vehicle-inspection" style={{ color: 'var(--gold-light)' }}>Learn more →</Link>
            </p>
          </div>

          <div className="mt-card">
            <div className="mt-icon-box"><FileCheck2 size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>RC, Insurance, FC &amp; PUC Guidance</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Clear guidance on checking Registration Certificate (RC) particulars, insurance
              validity, fitness certificate (FC), pollution certificate, and loan NOC status.
            </p>
          </div>
        </div>

        <div className="mt-dark-surface" style={{ padding: 28, marginBottom: 36 }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>
            How the Online Consultation Process Works
          </h2>
          <ul className="mt-checklist">
            <li>
              <CheckCircle2 size={18} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
              <span><strong>1. Share your profile:</strong> Tell us your budget range, monthly kilometers, city vs highway split, and seating requirements.</span>
            </li>
            <li>
              <CheckCircle2 size={18} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
              <span><strong>2. Compare models &amp; fuel types:</strong> Review practical alternatives across petrol, diesel, CNG, and hybrid options with ownership cost context.</span>
            </li>
            <li>
              <CheckCircle2 size={18} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
              <span><strong>3. Evaluate shortlisted vehicles:</strong> Share vehicle details or listings you are considering so we can highlight inspection and paperwork points to check.</span>
            </li>
            <li>
              <CheckCircle2 size={18} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
              <span><strong>4. Proceed with clarity:</strong> Make your final decision only after physical condition, service records, and documents align.</span>
            </li>
          </ul>
        </div>

        <div className="mt-cta-band">
          <div className="mt-eyebrow"><ShieldCheck size={14} /> Ready to Shortlist?</div>
          <h2 style={{ fontSize: '1.6rem', marginBottom: 12 }}>
            Get Independent Used Car Guidance Before You Pay
          </h2>
          <p style={{ color: '#cbd5e1', maxWidth: 580, margin: '0 auto 24px' }}>
            Explore available options, compare fuel types, or send your consultation enquiry to
            MahiTam today.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-gold">Book Consultation</Link>
            <Link to="/car-comparison" className="btn btn-gold-outline">Compare Cars</Link>
            <Link to="/buy" className="btn btn-gold-outline">Browse Cars</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
