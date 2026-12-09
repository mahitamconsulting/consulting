import { Link } from 'react-router-dom';
import { BookOpen, ArrowRight, Clock } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { GUIDES } from '../data/guides';

export default function GuidesPage() {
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
          <h1>Car Buying &amp; Selling Guides for India</h1>
          <p>
            Practical, unbiased articles covering budget cars, used car checklists, fuel
            comparisons, and resale tips to help you make informed automotive decisions.
          </p>
        </div>
      </section>

      <div className="container page-section">
        <div className="mt-grid-3">
          {GUIDES.map((guide) => (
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
