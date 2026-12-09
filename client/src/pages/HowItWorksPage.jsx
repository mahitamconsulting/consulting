import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShieldCheck, MessageCircle } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { buildWhatsAppUrl } from '../utils/seo';

const CONSULTING_STEPS = [
  {
    num: 'Step 01',
    title: 'Share Your Budget & Driving Needs',
    desc: 'Tell us your budget range, monthly kilometers, city or highway usage, and whether you are buying or selling a car in Tiruppur or nearby towns.',
  },
  {
    num: 'Step 02',
    title: 'Receive Curated Options & Comparisons',
    desc: 'We help narrow down practical models and compare fuel types (petrol, diesel, CNG, hybrid) plus expected maintenance and resale factors.',
  },
  {
    num: 'Step 03',
    title: 'Evaluate Shortlisted Vehicles',
    desc: 'Review asking prices realistically against year, ownership count, kilometers driven, and mechanical condition before making an offer.',
  },
  {
    num: 'Step 04',
    title: 'Coordinate Inspection & Paperwork Checks',
    desc: 'Coordinate pre-purchase vehicle inspection and verify RC details, insurance validity, PUC, FC, and loan hypothecation status.',
  },
  {
    num: 'Step 05',
    title: 'Complete Your Decision with Confidence',
    desc: 'Move forward with clear pricing context and organized documentation—whether buying your next car or selling your current one.',
  },
];

export default function HowItWorksPage() {
  return (
    <div className="mt-page" style={{ minHeight: 'calc(100vh - 74px)' }}>
      <section className="mt-subhero">
        <div className="container mt-anim-up">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'How It Works' },
            ]}
          />
          <div className="mt-eyebrow">Consulting Process · Step by Step</div>
          <h1>How MahiTam Helps You Buy a Used Car</h1>
          <p>
            A transparent, online-first consulting process designed to help car buyers and sellers
            across Tiruppur and Tamil Nadu make confident decisions without showroom pressure.
          </p>
        </div>
      </section>

      <div className="container page-section">
        <div className="mt-grid-3" style={{ marginBottom: 36 }}>
          {CONSULTING_STEPS.map((step) => (
            <div key={step.num} className="mt-card">
              <div className="mt-step-num">{step.num}</div>
              <h2 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: 10, color: '#fff' }}>
                {step.title}
              </h2>
              <p style={{ color: '#94a3b8', fontSize: '0.92rem', lineHeight: 1.65 }}>
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-split-grid" style={{ marginBottom: 36 }}>
          <div className="mt-dark-surface" style={{ padding: 28 }}>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 14, color: 'var(--gold-light)' }}>
              For Used Car Buyers
            </h2>
            <ul className="mt-checklist" style={{ marginBottom: 18 }}>
              <li>
                <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Clarify total on-road &amp; post-purchase maintenance budget.</span>
              </li>
              <li>
                <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Compare suitable models and fuel types objectively.</span>
              </li>
              <li>
                <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Avoid hidden mechanical or paperwork surprises via inspection and document checks.</span>
              </li>
            </ul>
            <Link to="/buy" className="btn btn-gold btn-sm">
              Explore Buy Options <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-dark-surface" style={{ padding: 28 }}>
            <h2 style={{ fontSize: '1.3rem', marginBottom: 14, color: 'var(--gold-light)' }}>
              For Used Car Sellers
            </h2>
            <ul className="mt-checklist" style={{ marginBottom: 18 }}>
              <li>
                <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Submit vehicle details, photos, and RC/validity records cleanly online.</span>
              </li>
              <li>
                <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Understand realistic resale pricing for your variant and city.</span>
              </li>
              <li>
                <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                <span>Connect with genuine, informed buyers through structured coordination.</span>
              </li>
            </ul>
            <Link to="/sell" className="btn btn-gold-outline btn-sm">
              Sell Your Car <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="mt-cta-band">
          <div className="mt-eyebrow"><ShieldCheck size={14} /> Get Started Today</div>
          <h2 style={{ fontSize: '1.6rem', marginBottom: 12 }}>
            Ready to Begin Your Used Car Consultation?
          </h2>
          <p style={{ color: '#cbd5e1', maxWidth: 580, margin: '0 auto 24px' }}>
            Send your requirements via our online form or start a conversation on WhatsApp.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-gold">
              Contact MahiTam <ArrowRight size={16} />
            </Link>
            <a
              href={buildWhatsAppUrl('Hello MahiTam, I want to learn how your used car consultation works.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp"
            >
              <MessageCircle size={16} /> WhatsApp Consultation
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
