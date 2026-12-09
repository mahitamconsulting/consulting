import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { GUIDES } from '../data/guides';

const CATEGORIES = [
  'All',
  'Used Car Guidance',
  'Budget Buying',
  'Car Comparison',
  'Car Selling Assistance',
  'Car Buying Guide',
  'Fuel Comparison',
  'Family Car Guide',
];

export default function GuidesPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredGuides =
    activeCategory === 'All'
      ? GUIDES
      : GUIDES.filter((g) => g.category === activeCategory);

  return (
    <div className="mt-page" style={{ minHeight: 'calc(100vh - 74px)' }}>
      <section className="mt-subhero">
        <div className="container mt-anim-up">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Car Guides' },
            ]}
          />
          <div className="mt-eyebrow">MahiTam Knowledge Hub</div>
          <h1>Used Car Buying Guides and Expert Tips</h1>
          <p>
            Practical, unbiased articles covering used car checklists, document verification, budget
            cars under ₹5 lakh and ₹10 lakh, fuel comparisons, and selling tips for Tiruppur and
            India.
          </p>
        </div>
      </section>

      <div className="container page-section">
        <div className="tabs" style={{ marginBottom: 24 }}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`mt-dark-tab ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-grid-3">
          {filteredGuides.map((guide) => (
            <article key={guide.slug} className="mt-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, fontSize: '0.8rem' }}>
                <span className="badge badge-info">{guide.category}</span>
                <span style={{ color: '#94a3b8', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <Clock size={13} /> {guide.readTime}
                </span>
              </div>

              <h2 style={{ fontSize: '1.15rem', fontWeight: 700, color: '#fff', lineHeight: 1.35 }}>
                <Link to={`/guides/${guide.slug}`}>{guide.title}</Link>
              </h2>

              <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.65 }}>
                {guide.description}
              </p>

              <div style={{ marginTop: 'auto', paddingTop: 8 }}>
                <Link to={`/guides/${guide.slug}`} className="btn btn-gold-outline btn-sm">
                  <BookOpen size={14} /> Read Guide <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
