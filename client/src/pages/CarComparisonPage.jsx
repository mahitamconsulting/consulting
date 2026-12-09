import { useState } from 'react';
import { Link } from 'react-router-dom';
import { GitCompare, ArrowRight, CheckCircle2 } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';

const FUEL_DATA = {
  Petrol: {
    idealFor: 'City commutes under 1,000 km/month',
    upfrontCost: 'Lower upfront price',
    maintenance: 'Simple & predictable servicing',
    highlight: 'Smooth, quiet refinement with wide automatic choices',
  },
  Diesel: {
    idealFor: 'Highway & high-usage travel (1,500+ km/month)',
    upfrontCost: 'Higher upfront price',
    maintenance: 'Periodic DPF & injector care',
    highlight: 'Strong mid-range torque and highway fuel efficiency',
  },
  CNG: {
    idealFor: 'High daily city running',
    upfrontCost: 'Moderate upfront cost',
    maintenance: 'Routine cylinder & filter checks',
    highlight: 'Very low per-km fuel cost',
  },
  Hybrid: {
    idealFor: 'Mixed heavy city traffic & highway use',
    upfrontCost: 'Premium upfront price',
    maintenance: 'Low brake wear via regeneration',
    highlight: 'High urban efficiency without range anxiety',
  },
  Electric: {
    idealFor: 'Daily predictable commutes with home charging',
    upfrontCost: 'Higher upfront price',
    maintenance: 'Fewer moving mechanical parts',
    highlight: 'Silent drive and lowest running cost per km',
  },
};

export default function CarComparisonPage() {
  const [leftFuel, setLeftFuel] = useState('Petrol');
  const [rightFuel, setRightFuel] = useState('Diesel');

  return (
    <div className="mt-page" style={{ minHeight: 'calc(100vh - 74px)' }}>
      <section className="mt-subhero">
        <div className="container mt-anim-up">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Car Comparison' },
            ]}
          />
          <div className="mt-eyebrow">Side-by-Side Advisory</div>
          <h1>Compare Used Cars and Choose Confidently</h1>
          <p>
            Compare second hand cars across fuel types, ownership costs, body styles, and new vs
            used trade-offs before buying in Tiruppur or Tamil Nadu.
          </p>
        </div>
      </section>

      <div className="container page-section">
        <div className="mt-dark-surface" style={{ padding: 28, marginBottom: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <GitCompare size={22} color="var(--gold-light)" />
            <h2 style={{ fontSize: '1.35rem' }}>Interactive Fuel Type Comparison</h2>
          </div>

          <div className="mt-form-grid" style={{ marginBottom: 22 }}>
            <div className="form-group">
              <label>Option A (Fuel Type)</label>
              <select
                className="select"
                value={leftFuel}
                onChange={(e) => setLeftFuel(e.target.value)}
              >
                {Object.keys(FUEL_DATA).map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Option B (Fuel Type)</label>
              <select
                className="select"
                value={rightFuel}
                onChange={(e) => setRightFuel(e.target.value)}
              >
                {Object.keys(FUEL_DATA).map((f) => (
                  <option key={f} value={f}>{f}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Comparison Factor</th>
                  <th>{leftFuel}</th>
                  <th>{rightFuel}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Ideal Driving Profile</strong></td>
                  <td>{FUEL_DATA[leftFuel].idealFor}</td>
                  <td>{FUEL_DATA[rightFuel].idealFor}</td>
                </tr>
                <tr>
                  <td><strong>Purchase Price</strong></td>
                  <td>{FUEL_DATA[leftFuel].upfrontCost}</td>
                  <td>{FUEL_DATA[rightFuel].upfrontCost}</td>
                </tr>
                <tr>
                  <td><strong>Maintenance Profile</strong></td>
                  <td>{FUEL_DATA[leftFuel].maintenance}</td>
                  <td>{FUEL_DATA[rightFuel].maintenance}</td>
                </tr>
                <tr>
                  <td><strong>Key Strength</strong></td>
                  <td>{FUEL_DATA[leftFuel].highlight}</td>
                  <td>{FUEL_DATA[rightFuel].highlight}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <h2 style={{ fontSize: '1.4rem', marginBottom: 18 }}>
          New Car vs Used Car Comparison
        </h2>
        <div className="mt-split-grid" style={{ marginBottom: 32 }}>
          <div className="mt-card">
            <h3 style={{ fontSize: '1.15rem', marginBottom: 10, color: 'var(--gold-light)' }}>
              Choosing a New Car
            </h3>
            <p style={{ color: '#cbd5e1', fontSize: '0.94rem', lineHeight: 1.7 }}>
              Best when you want full manufacturer warranty, latest safety packages, zero prior
              ownership history, and plan to hold the vehicle for 7+ years.
            </p>
          </div>
          <div className="mt-card">
            <h3 style={{ fontSize: '1.15rem', marginBottom: 10, color: 'var(--gold-light)' }}>
              Choosing a Used Car
            </h3>
            <p style={{ color: '#cbd5e1', fontSize: '0.94rem', lineHeight: 1.7 }}>
              Best when you want higher segment comfort or an automatic transmission for a tighter
              budget—provided mechanical condition and RC/insurance documents are verified.
            </p>
          </div>
        </div>

        <div className="mt-dark-surface" style={{ padding: 28, marginBottom: 36 }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>
            Practical Factors When Comparing Two Used Cars
          </h2>
          <ul className="mt-checklist">
            <li>
              <CheckCircle2 size={18} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
              <span><strong>Age vs. Odometer Balance:</strong> A well-maintained 4-year-old car with authorized service history often beats a neglected newer listing.</span>
            </li>
            <li>
              <CheckCircle2 size={18} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
              <span><strong>Service &amp; Parts Availability:</strong> Check authorized and independent service support around Tiruppur, Coimbatore, or Erode before picking rare models.</span>
            </li>
            <li>
              <CheckCircle2 size={18} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
              <span><strong>Upcoming Wear Items:</strong> Compare tyre tread life, battery age, brake pads, and insurance renewal due dates—not just sticker price.</span>
            </li>
            <li>
              <CheckCircle2 size={18} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
              <span><strong>Transmission &amp; Traffic Comfort:</strong> For stop-and-go city commuting, compare torque-converter, CVT, and AMT smoothness rather than fuel economy alone.</span>
            </li>
          </ul>
        </div>

        <div className="mt-cta-band">
          <h2 style={{ fontSize: '1.55rem', marginBottom: 12 }}>
            Still Deciding Between Two Models?
          </h2>
          <p style={{ color: '#cbd5e1', maxWidth: 580, margin: '0 auto 24px' }}>
            Share your shortlist and driving requirements with a MahiTam consultant for an unbiased
            recommendation.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/contact" className="btn btn-gold">
              Get Personalized Comparison <ArrowRight size={16} />
            </Link>
            <Link to="/vehicle-inspection" className="btn btn-gold-outline">
              Vehicle Inspection Guide
            </Link>
            <Link to="/guides/petrol-vs-diesel-vs-cng-which-is-better" className="btn btn-gold-outline">
              Read Fuel Guide
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
