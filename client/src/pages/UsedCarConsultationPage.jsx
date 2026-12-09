import { Link } from 'react-router-dom';
import { ShieldCheck, Wrench, FileCheck2, Search, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

export default function UsedCarConsultationPage() {
  return (
    <div className="mt-page" style={{ minHeight: 'calc(100vh - 74px)' }}>
      <section className="mt-subhero">
        <div className="container mt-anim-up">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Used Car Consultation' },
            ]}
          />
          <div className="mt-eyebrow">Pre-Owned Advisory</div>
          <h1>Used Car Buying Consultant &amp; Inspection Coordination</h1>
          <p>
            Independent used car guidance across Tamil Nadu—including Coimbatore and Chennai—and
            across India. Make confident pre-owned buying decisions with structured evaluation
            and document verification.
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
            <img
              src="/inspection-banner.jpg"
              alt="Automotive consultant inspecting an engine bay before recommending a used car"
              className="mt-about-img"
              loading="lazy"
            />
          </div>

          <div className="mt-dark-surface" style={{ padding: 28 }}>
            <h2 style={{ fontSize: '1.45rem', marginBottom: 12 }}>
              Why Work with an Independent Used Car Consultant?
            </h2>
            <p style={{ color: '#cbd5e1', lineHeight: 1.75, marginBottom: 16 }}>
              Buying a pre-owned car in Coimbatore, Chennai, or anywhere in India involves more
              than checking the paintwork. Hidden accident history, rolled-back odometers, lapsed
              insurance, pending hypothecation, or upcoming mechanical wear can quickly erase
              upfront savings.
            </p>
            <p style={{ color: '#94a3b8', lineHeight: 1.75, marginBottom: 22 }}>
              MahiTam provides unbiased consultation focused solely on protecting your purchase—never
              pushing inventory you don&apos;t need.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-gold">
                Book Used Car Consultation <ArrowRight size={16} />
              </Link>
              <Link to="/guides/complete-used-car-buying-checklist" className="btn btn-gold-outline">
                Read Buying Checklist
              </Link>
            </div>
          </div>
        </div>

        <h2 style={{ fontSize: '1.45rem', marginBottom: 18 }}>
          What Our Used Car Guidance Covers
        </h2>
        <div className="mt-grid-3" style={{ marginBottom: 36 }}>
          <div className="mt-card">
            <div className="mt-icon-box"><Search size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>Shortlisting &amp; Valuation</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Identify reliable models for your budget and compare asking prices against owner
              count, kilometers driven, and local market demand.
            </p>
          </div>

          <div className="mt-card">
            <div className="mt-icon-box"><Wrench size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>Vehicle Inspection Coordination</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Coordinate mechanical, chassis, diagnostic, and road-test reviews before you commit
              to an advance payment.
            </p>
          </div>

          <div className="mt-card">
            <div className="mt-icon-box"><FileCheck2 size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>RC, Insurance, FC &amp; PUC Check</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Guidance on verifying RC ownership count, insurance validity, fitness certificate (FC),
              and pollution validity before finalizing.
            </p>
          </div>
        </div>

        <div className="mt-cta-band">
          <div className="mt-eyebrow"><ShieldCheck size={14} /> Ready to Inspect a Car?</div>
          <h2 style={{ fontSize: '1.6rem', marginBottom: 12 }}>
            Get Independent Used Car Guidance Before You Pay
          </h2>
          <p style={{ color: '#cbd5e1', maxWidth: 560, margin: '0 auto 24px' }}>
            Explore available listings or connect with MahiTam for one-on-one used car consulting
            in Tamil Nadu and across India.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/buy" className="btn btn-gold">Browse Cars</Link>
            <Link to="/contact" className="btn btn-gold-outline">Talk to a Consultant</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
