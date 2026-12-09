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
} from 'lucide-react';

const SERVICES = [
  {
    icon: Compass,
    title: 'Car Buying Consultation',
    desc: 'One-on-one advisory to help you shortlist models that fit your driving needs, preferences, and budget.',
  },
  {
    icon: Car,
    title: 'Used Car Guidance',
    desc: 'Practical evaluation of pre-owned options, ownership history considerations, and fair market value context.',
  },
  {
    icon: GitCompare,
    title: 'Car Comparison',
    desc: 'Clear side-by-side comparisons across fuel types, features, maintenance expectations, and long-term usability.',
  },
  {
    icon: Handshake,
    title: 'Car Selling Assistance',
    desc: 'Structured support to present your vehicle clearly, connect with genuine buyers, and navigate the sale smoothly.',
  },
  {
    icon: Wrench,
    title: 'Vehicle Inspection Coordination',
    desc: 'Coordinated pre-purchase inspection scheduling so you can review a vehicle’s physical and mechanical condition before committing.',
  },
  {
    icon: Sparkles,
    title: 'Personalized Car Recommendations',
    desc: 'Tailored shortlists built around your commute, family requirements, fuel preference, and budget range.',
  },
];

const WHY_MAHITAM = [
  {
    icon: UserCheck,
    title: 'Customer-First Approach',
    desc: 'Every recommendation starts with your real needs and comfort, never a pushy sales pitch.',
  },
  {
    icon: Eye,
    title: 'Transparent Guidance',
    desc: 'Honest pros, cons, and trade-offs explained in plain language so there are no surprises.',
  },
  {
    icon: Sparkles,
    title: 'Personalized Recommendations',
    desc: 'Advice shaped around your lifestyle, usage pattern, and budget rather than generic lists.',
  },
  {
    icon: Clock,
    title: 'Time-Saving Assistance',
    desc: 'Skip endless guesswork and scattered listings with focused guidance from start to finish.',
  },
  {
    icon: Scale,
    title: 'Independent Consultation',
    desc: 'Unbiased consulting focused solely on helping you arrive at the right automotive decision.',
  },
];

const STEPS = [
  {
    num: 'Step 01',
    title: 'Share Your Requirements',
    desc: 'Tell us your preferred budget, fuel type, usage, or the car you wish to sell.',
  },
  {
    num: 'Step 02',
    title: 'Get Personalized Recommendations',
    desc: 'Receive curated guidance and vehicle options aligned with your priorities.',
  },
  {
    num: 'Step 03',
    title: 'Compare Your Options',
    desc: 'Review side-by-side strengths, running costs, and condition considerations.',
  },
  {
    num: 'Step 04',
    title: 'Connect with Buyers or Sellers',
    desc: 'Move forward with structured, transparent buyer-seller coordination.',
  },
  {
    num: 'Step 05',
    title: 'Make an Informed Decision',
    desc: 'Finalize your purchase or sale with clarity and confidence.',
  },
];

export default function HomePage() {
  return (
    <div className="mt-page">
      {/* 2. Hero Section */}
      <section className="mt-hero">
        <div className="container">
          <div style={{ maxWidth: 690 }}>
            <div className="mt-eyebrow mt-anim-up">
              <span>Independent Car Buying Consultant · India &amp; Tamil Nadu</span>
            </div>
            <h1 className="mt-hero-title mt-anim-up mt-anim-delay-1">
              Find the Right Car with{' '}
              <span className="mt-gold-text">Expert Car Buying Guidance</span>
            </h1>
            <p className="mt-anim-up mt-anim-delay-2" style={{ color: '#cbd5e1', fontSize: '1.1rem', lineHeight: 1.7, marginBottom: 30 }}>
              MahiTam provides personalized online car consultation, used car buying guidance, side-by-side
              car comparisons, vehicle inspection coordination, and car selling assistance across
              India—with focused support across Tamil Nadu, including Coimbatore and Chennai.
            </p>
            <div className="mt-anim-up mt-anim-delay-3" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/buy" className="btn btn-gold" style={{ padding: '13px 26px', fontSize: '0.98rem' }}>
                Explore Cars <ArrowRight size={17} />
              </Link>
              <Link to="/contact" className="btn btn-gold-outline" style={{ padding: '13px 26px', fontSize: '0.98rem' }}>
                Talk to an Expert
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About MahiTam */}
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
              <img
                src="/inspection-banner.jpg"
                alt="Independent MahiTam car consultant inspecting a vehicle engine bay before purchase"
                className="mt-about-img"
                loading="lazy"
              />
            </div>

            <div>
              <div className="mt-eyebrow">About MahiTam</div>
              <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.25rem)', fontWeight: 800, marginBottom: 16 }}>
                An Independent Car Consultant Built for Clarity
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '1rem', lineHeight: 1.75, marginBottom: 16 }}>
                Founded in 2026 in India, <strong>MahiTam Car Consulting</strong> helps car buyers
                and sellers make informed decisions through personalized car buying consultation,
                new and used car guidance, and transparent buyer-seller connections.
              </p>
              <p style={{ color: '#94a3b8', fontSize: '0.96rem', lineHeight: 1.75, marginBottom: 24 }}>
                Whether you are comparing fuel options in Chennai, evaluating a pre-owned SUV in
                Coimbatore, or seeking car selling assistance anywhere in India, our independent
                advisory focuses purely on what fits your needs.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/used-car-consultation" className="btn btn-gold-outline">
                  Used Car Consultation
                </Link>
                <Link to="/car-comparison" className="btn btn-gold-outline">
                  Compare Cars &amp; Fuels
                </Link>
                <Link to="/about" className="btn btn-gold-outline">
                  More About Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Services */}
      <section id="services" className="mt-section">
        <div className="container">
          <div className="mt-section-head">
            <div className="mt-eyebrow">Our Services</div>
            <h2>Comprehensive Car Consulting Services</h2>
            <p>
              Practical, tailored support designed for every stage of buying or selling your vehicle.
            </p>
          </div>

          <div className="mt-grid-3">
            {SERVICES.map((svc) => {
              const Icon = svc.icon;
              return (
                <div key={svc.title} className="mt-card">
                  <div className="mt-icon-box">
                    <Icon size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: 10, color: '#fff' }}>
                    {svc.title}
                  </h3>
                  <p style={{ color: '#94a3b8', fontSize: '0.92rem', lineHeight: 1.65 }}>
                    {svc.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Why Choose MahiTam? */}
      <section id="why-mahitam" className="mt-section mt-section-alt">
        <div className="container">
          <div className="mt-section-head">
            <div className="mt-eyebrow">Why Choose MahiTam?</div>
            <h2>Built Around Trust &amp; Clarity</h2>
            <p>
              Independent advice you can rely on when making one of your most important purchases.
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

      {/* 6. How It Works */}
      <section id="how-it-works" className="mt-section">
        <div className="container">
          <div className="mt-section-head">
            <div className="mt-eyebrow">How It Works</div>
            <h2>Five Simple Steps to the Right Decision</h2>
            <p>
              A clear, structured consulting process from your first requirement to final handover.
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

      {/* 7. Call-to-Action Section */}
      <section className="mt-section" style={{ paddingTop: 10 }}>
        <div className="container">
          <div className="mt-cta-band">
            <div className="mt-eyebrow" style={{ marginBottom: 14 }}>
              <ShieldCheck size={14} /> Start Your Consultation
            </div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.4vw, 2.5rem)', fontWeight: 800, marginBottom: 14 }}>
              Don&apos;t Just Buy a Car. <span className="mt-gold-text">Make the Right Choice.</span>
            </h2>
            <p style={{ color: '#cbd5e1', maxWidth: 600, margin: '0 auto 28px', fontSize: '1rem' }}>
              Explore our curated car listings or share your vehicle details to begin your
              personalized consultation with MahiTam.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
              <Link to="/buy" className="btn btn-gold" style={{ padding: '13px 30px', fontSize: '1rem' }}>
                Get Started <ArrowRight size={17} />
              </Link>
              <Link to="/sell" className="btn btn-gold-outline" style={{ padding: '13px 26px', fontSize: '1rem' }}>
                Sell Your Car
              </Link>
              <Link to="/guides" className="btn btn-gold-outline" style={{ padding: '13px 26px', fontSize: '1rem' }}>
                <BookOpen size={17} /> Car Guides
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
