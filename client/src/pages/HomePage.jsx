import { Link } from 'react-router-dom';
import {
  Compass,
  Car,
  GitCompare,
  Handshake,
  Wrench,
  Sparkles,
  ShieldCheck,
  Eye,
  UserCheck,
  Clock,
  Scale,
  ArrowRight,
  BookOpen,
  MapPin,
  MessageCircle,
  ChevronDown,
} from 'lucide-react';
import { SERVICE_AREAS, HOME_FAQS, buildWhatsAppUrl } from '../utils/seo';

const SERVICES = [
  {
    icon: Compass,
    title: 'Used Car Buying Consultation',
    desc: 'One-on-one online guidance to help you shortlist models that fit your driving needs, family size, and budget in Tiruppur.',
    to: '/used-car-consultation',
    cta: 'Explore Online Consultation',
  },
  {
    icon: Car,
    title: 'Budget-Based Recommendations',
    desc: 'Practical evaluation of second hand car options, ownership count considerations, and fair market value context.',
    to: '/buy',
    cta: 'Browse Buy Options',
  },
  {
    icon: GitCompare,
    title: 'Used Car Comparison',
    desc: 'Clear side-by-side comparisons across petrol, diesel, CNG, hybrid, and EV options plus maintenance expectations.',
    to: '/car-comparison',
    cta: 'Compare Used Cars',
  },
  {
    icon: Handshake,
    title: 'Used Car Selling Assistance',
    desc: 'Structured support to understand resale value, organize RC and insurance paperwork, and connect with genuine buyers.',
    to: '/sell',
    cta: 'Get Selling Guidance',
  },
  {
    icon: Wrench,
    title: 'Vehicle Inspection Coordination',
    desc: 'Coordinated pre-purchase inspection scheduling and guidance so you can review mechanical and physical condition before paying.',
    to: '/vehicle-inspection',
    cta: 'Inspection Assistance',
  },
  {
    icon: Sparkles,
    title: 'Document Verification Guidance',
    desc: 'Support in understanding RC details, insurance validity, PUC, fitness certificate (FC), and hypothecation checks.',
    to: '/guides/how-to-verify-used-car-documents-in-india',
    cta: 'Read Document Guide',
  },
];

const WHY_MAHITAM = [
  {
    icon: UserCheck,
    title: 'Independent Consulting Platform',
    desc: 'MahiTam is an online used car consulting platform—not a car dealership—so our advice puts your requirements first.',
  },
  {
    icon: Eye,
    title: 'Transparent Guidance',
    desc: 'Honest pros, cons, and ownership trade-offs explained in plain language before you commit to a purchase.',
  },
  {
    icon: Sparkles,
    title: 'Personalized Shortlisting',
    desc: 'Recommendations shaped around your daily commute, family travel, fuel preference, and total budget.',
  },
  {
    icon: Clock,
    title: 'Focused Online Process',
    desc: 'Skip scattered listings and guesswork with structured step-by-step guidance from shortlist to document check.',
  },
  {
    icon: Scale,
    title: 'Local Tamil Nadu Context',
    desc: 'Practical awareness of used car demand, RTO paperwork, and road conditions across Tiruppur and nearby towns.',
  },
];

const STEPS = [
  {
    num: 'Step 01',
    title: 'Share Your Requirements',
    desc: 'Tell us your budget, fuel preference, daily usage, or share details of the car you plan to sell.',
  },
  {
    num: 'Step 02',
    title: 'Get Tailored Guidance',
    desc: 'Receive practical model shortlists and budget-based options aligned with your priorities.',
  },
  {
    num: 'Step 03',
    title: 'Compare Your Options',
    desc: 'Review side-by-side strengths, expected running costs, and maintenance factors.',
  },
  {
    num: 'Step 04',
    title: 'Inspect & Verify Documents',
    desc: 'Coordinate pre-purchase checks and review RC, insurance, FC, PUC, and ownership records.',
  },
  {
    num: 'Step 05',
    title: 'Decide Confidently',
    desc: 'Move forward with your purchase or sale with clarity and peace of mind.',
  },
];

export default function HomePage() {
  return (
    <div className="mt-page">
      {/* Hero Section */}
      <section className="mt-hero">
        <div className="container">
          <div style={{ maxWidth: 710 }}>
            <div className="mt-eyebrow mt-anim-up">
              <span>Online Used Car Consulting Platform · Tiruppur &amp; Tamil Nadu</span>
            </div>
            <h1 className="mt-hero-title mt-anim-up mt-anim-delay-1">
              Find the Right Second Hand Car in{' '}
              <span className="mt-gold-text">Tiruppur with MahiTam</span>
            </h1>
            <p className="mt-anim-up mt-anim-delay-2" style={{ color: '#cbd5e1', fontSize: '1.08rem', lineHeight: 1.7, marginBottom: 30 }}>
              Looking for an independent used car consultant in Tiruppur? MahiTam offers online used
              car buying guidance, budget-based vehicle comparisons, inspection coordination, document
              checks, and selling assistance across Tiruppur, Avinashi, Palladam, Coimbatore, Erode,
              and nearby Tamil Nadu regions.
            </p>
            <div className="mt-anim-up mt-anim-delay-3" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/used-car-consultation" className="btn btn-gold" style={{ padding: '13px 26px', fontSize: '0.98rem' }}>
                Start Online Consultation <ArrowRight size={17} />
              </Link>
              <Link to="/buy" className="btn btn-gold-outline" style={{ padding: '13px 24px', fontSize: '0.98rem' }}>
                Buy a Used Car
              </Link>
              <a
                href={buildWhatsAppUrl('Hello MahiTam, I am looking for used car consultation in Tiruppur.')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ padding: '13px 22px', fontSize: '0.98rem' }}
              >
                <MessageCircle size={17} /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About MahiTam */}
      <section id="about" className="mt-section mt-section-alt">
        <div className="container">
          <div className="mt-split-grid" style={{ alignItems: 'center' }}>
            <div
              style={{
                borderRadius: 18,
                overflow: 'hidden',
                border: '1px solid rgba(212, 168, 67, 0.28)',
                boxShadow: '0 20px 44px rgba(0,0,0,0.45)',
              }}
            >
              <picture>
                <source srcSet="/inspection-banner.webp" type="image/webp" />
                <img
                  src="/inspection-banner.jpg"
                  alt="Used car engine bay check coordinated during pre-purchase consulting guidance"
                  className="mt-about-img"
                  width="1200"
                  height="669"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>

            <div>
              <div className="mt-eyebrow">About MahiTam</div>
              <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.25rem)', fontWeight: 800, marginBottom: 16 }}>
                Independent Second Hand Car Guidance Built for Clarity
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '1rem', lineHeight: 1.75, marginBottom: 16 }}>
                Founded in 2026, <strong>MahiTam Car Consulting</strong> is an online used car
                consulting platform—not a car dealership—built for buyers and sellers who want
                honest, structured guidance before making a major vehicle decision.
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.96rem', lineHeight: 1.75, marginBottom: 24 }}>
                Whether you are a first-time buyer in Tiruppur choosing between petrol and diesel, a
                family comparing compact SUVs in Avinashi or Palladam, or a car owner preparing to
                sell in Coimbatore or Erode, our consultation helps you evaluate real value,
                condition, and paperwork calmly.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/used-car-consultation" className="btn btn-gold-outline">
                  Online Consultation
                </Link>
                <Link to="/car-comparison" className="btn btn-gold-outline">
                  Compare Used Cars
                </Link>
                <Link to="/about" className="btn btn-gold-outline">
                  About MahiTam
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services */}
      <section id="services" className="mt-section">
        <div className="container">
          <div className="mt-section-head">
            <div className="mt-eyebrow">Consulting Services</div>
            <h2>How Our Used Car Consulting Helps You</h2>
            <p>
              Practical, independent guidance designed for buyers and sellers across Tiruppur and
              Tamil Nadu.
            </p>
          </div>

          <div className="mt-grid-3">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <div key={svc.title} className="mt-card" style={{ display: 'flex', flexDirection: 'column' }}>
                  <div className="mt-icon-box">
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: 10, color: '#fff' }}>
                    {svc.title}
                  </h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.92rem', lineHeight: 1.65, marginBottom: 14 }}>
                    {svc.desc}
                  </p>
                  <div style={{ marginTop: 'auto' }}>
                    <Link to={svc.to} style={{ color: 'var(--gold-light)', fontSize: '0.88rem', fontWeight: 600 }}>
                      {svc.cta} →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose MahiTam? */}
      <section id="why-mahitam" className="mt-section mt-section-alt">
        <div className="container">
          <div className="mt-section-head">
            <div className="mt-eyebrow">Why Choose MahiTam?</div>
            <h2>Why Informed Used Car Decisions Matter</h2>
            <p>
              Buying or selling a used car involves technical, legal, and pricing checks where
              independent guidance saves costly mistakes.
            </p>
          </div>

          <div className="mt-grid-5">
            {WHY_MAHITAM.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="mt-card" style={{ padding: 22 }}>
                  <div className="mt-icon-box" style={{ width: 42, height: 42 }}>
                    <Icon size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: 8, color: '#fff' }}>
                    {item.title}
                  </h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mt-section">
        <div className="container">
          <div className="mt-section-head">
            <div className="mt-eyebrow">How It Works</div>
            <h2>Five Clear Steps in Your Consultation</h2>
            <p>
              A simple online consultation workflow from sharing your budget to verifying documents.{' '}
              <Link to="/how-it-works" style={{ color: 'var(--gold-light)', textDecoration: 'underline' }}>
                See full process
              </Link>
            </p>
          </div>

          <div className="mt-grid-5">
            {STEPS.map((step) => (
              <div key={step.num} className="mt-card" style={{ padding: 22 }}>
                <div className="mt-step-num">{step.num}</div>
                <h3 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: 8, color: '#fff' }}>
                  {step.title}
                </h3>
                <p style={{ color: '#94a3b8', fontSize: '0.88rem', lineHeight: 1.6 }}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiruppur & Surrounding Areas */}
      <section id="service-areas" className="mt-section mt-section-alt">
        <div className="container">
          <div className="mt-split-grid" style={{ alignItems: 'center' }}>
            <div>
              <div className="mt-eyebrow">
                <MapPin size={14} /> Local Coverage
              </div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.15rem)', fontWeight: 800, marginBottom: 14 }}>
                Online Used Car Consultation Across Tiruppur &amp; Nearby Areas
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '0.98rem', lineHeight: 1.75, marginBottom: 14 }}>
                Because MahiTam operates online, you can request a consultation from home without
                visiting multiple showrooms. We focus closely on buyers and sellers across Tiruppur
                district and neighbouring hubs in western Tamil Nadu.
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.94rem', lineHeight: 1.7, marginBottom: 20 }}>
                Whether you are evaluating highway-friendly diesel cars around Kangeyam and
                Dharapuram or compact city hatchbacks in Tiruppur and Avinashi, we tailor advice to
                your local driving conditions and budget.
              </p>
              <div className="mt-area-chips">
                {SERVICE_AREAS.map((area) => (
                  <span key={area} className="mt-area-chip">
                    <MapPin size={13} color="#d4a843" /> {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-dark-surface" style={{ padding: 28 }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: 10, color: 'var(--gold-light)' }}>
                Popular Used Car Guides for Buyers
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.92rem', marginBottom: 18 }}>
                Explore practical checklists and comparisons before shortlisting your next car:
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Link to="/guides/10-things-to-check-before-buying-used-car" className="mt-footer-link" style={{ color: '#e2e8f0', fontWeight: 600 }}>
                  → 10 Things to Check Before Buying a Used Car
                </Link>
                <Link to="/guides/how-to-verify-used-car-documents-in-india" className="mt-footer-link" style={{ color: '#e2e8f0', fontWeight: 600 }}>
                  → How to Verify Used Car Documents in India
                </Link>
                <Link to="/guides/petrol-vs-diesel-vs-cng-which-is-better" className="mt-footer-link" style={{ color: '#e2e8f0', fontWeight: 600 }}>
                  → Petrol vs Diesel: Which Used Car Should You Buy?
                </Link>
                <Link to="/guides/common-mistakes-buying-second-hand-car-tamil-nadu" className="mt-footer-link" style={{ color: '#e2e8f0', fontWeight: 600 }}>
                  → Common Mistakes When Buying a Second Hand Car in Tamil Nadu
                </Link>
              </div>
              <div style={{ marginTop: 20 }}>
                <Link to="/guides" className="btn btn-gold-outline btn-sm">
                  <BookOpen size={15} /> View All Guides
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="mt-section">
        <div className="container" style={{ maxWidth: 900 }}>
          <div className="mt-section-head">
            <div className="mt-eyebrow">Frequently Asked Questions</div>
            <h2>Used Car Consulting Questions Answered</h2>
            <p>
              Clear answers on how our online consulting platform supports Tiruppur and Tamil Nadu
              customers.
            </p>
          </div>

          <div className="mt-faq-list">
            {HOME_FAQS.map((faq, idx) => (
              <details key={faq.q} className="mt-faq-item" open={idx === 0}>
                <summary>
                  <span>{faq.q}</span>
                  <ChevronDown size={18} color="#d4a843" style={{ flexShrink: 0 }} />
                </summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="mt-section" style={{ paddingTop: 10 }}>
        <div className="container">
          <div className="mt-cta-band">
            <div className="mt-eyebrow" style={{ marginBottom: 14 }}>
              <ShieldCheck size={14} /> Start Your Consultation
            </div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.5rem)', fontWeight: 800, marginBottom: 14 }}>
              Don&apos;t Just Buy a Car. <span className="mt-gold-text">Make the Right Choice.</span>
            </h2>
            <p style={{ color: '#cbd5e1', maxWidth: 620, margin: '0 auto 28px', fontSize: '1rem' }}>
              Share your requirements with MahiTam for online used car buying guidance, vehicle
              comparisons, or selling assistance in Tiruppur and across Tamil Nadu.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/contact" className="btn btn-gold" style={{ padding: '13px 30px', fontSize: '1rem' }}>
                Talk to MahiTam <ArrowRight size={17} />
              </Link>
              <Link to="/buy" className="btn btn-gold-outline" style={{ padding: '13px 26px', fontSize: '1rem' }}>
                Buy a Used Car
              </Link>
              <Link to="/sell" className="btn btn-gold-outline" style={{ padding: '13px 26px', fontSize: '1rem' }}>
                Sell Your Car
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
