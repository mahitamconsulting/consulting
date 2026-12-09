import { Link } from 'react-router-dom';
import {
  Wrench,
  FileCheck2,
  Car,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { buildWhatsAppUrl } from '../utils/seo';

export default function VehicleInspectionPage() {
  return (
    <div className="mt-page" style={{ minHeight: 'calc(100vh - 74px)' }}>
      <section className="mt-subhero">
        <div className="container mt-anim-up">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Vehicle Inspection' },
            ]}
          />
          <div className="mt-eyebrow">Pre-Purchase Evaluation · Tiruppur &amp; Tamil Nadu</div>
          <h1>Check Before You Buy a Used Car</h1>
          <p>
            Shortlisted a second hand car? MahiTam helps coordinate pre-purchase vehicle
            inspection and guides you on what mechanical, structural, and document checks matter
            before paying an advance.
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
                alt="Pre-purchase used car engine bay and mechanical inspection check"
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
              Why Pre-Purchase Inspection Matters
            </h2>
            <p style={{ color: '#cbd5e1', lineHeight: 1.75, marginBottom: 14 }}>
              A clean exterior polish can hide repainted panels, flood exposure, worn suspension, or
              deferred engine maintenance. Checking a vehicle systematically before finalizing the
              price helps you avoid expensive post-purchase repairs.
            </p>
            <p style={{ color: '#94a3b8', lineHeight: 1.75, marginBottom: 22 }}>
              Through MahiTam&apos;s online consulting workflow, we help coordinate inspection steps
              and walk you through evaluating shortlisted cars across Tiruppur and surrounding towns.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-gold">
                Request Inspection Assistance <ArrowRight size={16} />
              </Link>
              <a
                href={buildWhatsAppUrl('Hello MahiTam, I need assistance checking a shortlisted used car.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={16} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>

        <h2 style={{ fontSize: '1.4rem', marginBottom: 18 }}>
          Core Areas Covered During Used Car Evaluation
        </h2>
        <div className="mt-grid-3" style={{ marginBottom: 34 }}>
          <div className="mt-card">
            <div className="mt-icon-box"><Car size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>Body, Chassis &amp; Paint</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Review panel alignment, apron and pillar weld marks, glass date codes, and signs of
              prior accident repairs or rust.
            </p>
          </div>

          <div className="mt-card">
            <div className="mt-icon-box"><Wrench size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>Engine, Gearbox &amp; Road Test</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Cold-start check, coolant and oil inspection, clutch or automatic shift smoothness,
              steering alignment, AC cooling, and suspension noise check.
            </p>
          </div>

          <div className="mt-card">
            <div className="mt-icon-box"><FileCheck2 size={22} /></div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: 8, color: '#fff' }}>Documents &amp; Service History</h3>
            <p style={{ color: '#94a3b8', fontSize: '0.92rem' }}>
              Guidance on matching chassis/engine numbers with RC, checking insurance claims, PUC,
              FC validity, and bank hypothecation status.
            </p>
          </div>
        </div>

        <div className="mt-dark-surface" style={{ padding: 28, marginBottom: 34 }}>
          <h2 style={{ fontSize: '1.3rem', marginBottom: 14 }}>
            Quick Pre-Inspection Preparation Checklist
          </h2>
          <ul className="mt-checklist">
            <li>
              <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>Inspect the vehicle in bright daylight rather than covered parking or late evening.</span>
            </li>
            <li>
              <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>Ask the seller to keep the engine cold before you arrive so cold-start behaviour can be observed.</span>
            </li>
            <li>
              <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>Keep the registration number and service record photos handy to compare odometer consistency.</span>
            </li>
          </ul>
        </div>

        <div className="mt-cta-band">
          <div className="mt-eyebrow"><ShieldCheck size={14} /> Check Before Paying</div>
          <h2 style={{ fontSize: '1.55rem', marginBottom: 12 }}>
            Evaluating a Shortlisted Used Car in Tiruppur?
          </h2>
          <p style={{ color: '#cbd5e1', maxWidth: 580, margin: '0 auto 24px' }}>
            Talk to MahiTam before finalizing your purchase, or explore our detailed inspection
            guides.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-gold">Book Consultation</Link>
            <Link to="/guides/10-things-to-check-before-buying-used-car" className="btn btn-gold-outline">
              10 Things to Check Guide
            </Link>
            <Link to="/used-car-consultation" className="btn btn-gold-outline">
              Online Consultation
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
