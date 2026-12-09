import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, ArrowRight } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import { getGuideBySlug, GUIDES } from '../data/guides';
import NotFoundPage from './NotFoundPage';

export default function GuideDetailPage() {
  const { slug } = useParams();
  const guide = getGuideBySlug(slug);

  if (!guide) {
    return <NotFoundPage />;
  }

  const related = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <div className="mt-page" style={{ minHeight: 'calc(100vh - 74px)' }}>
      <section className="mt-subhero">
        <div className="container mt-anim-up" style={{ maxWidth: 880 }}>
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Car Guides', to: '/guides' },
              { label: guide.title },
            ]}
          />
          <div className="mt-eyebrow">{guide.category}</div>
          <h1>{guide.title}</h1>
          <p style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Clock size={15} /> {guide.readTime} · MahiTam Editorial Guide
          </p>
        </div>
      </section>

      <div className="container page-section" style={{ maxWidth: 880 }}>
        <Link to="/guides" className="btn btn-gold-outline btn-sm" style={{ marginBottom: 20 }}>
          <ArrowLeft size={15} /> All Car Guides
        </Link>

        <article className="mt-dark-surface" style={{ padding: 30, marginBottom: 32 }}>
          <p style={{ color: '#e2e8f0', fontSize: '1.05rem', lineHeight: 1.75, marginBottom: 24 }}>
            {guide.intro}
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {guide.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 style={{ fontSize: '1.25rem', color: 'var(--gold-light)', marginBottom: 8 }}>
                  {sec.heading}
                </h2>
                <p style={{ color: '#cbd5e1', lineHeight: 1.75, fontSize: '0.97rem' }}>
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          <div
            style={{
              marginTop: 28,
              paddingTop: 22,
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >
            <Link to="/buy" className="btn btn-gold">
              Browse Cars <ArrowRight size={16} />
            </Link>
            <Link to="/used-car-consultation" className="btn btn-gold-outline">
              Used Car Consultation
            </Link>
            <Link to="/contact" className="btn btn-gold-outline">
              Talk to an Expert
            </Link>
          </div>
        </article>

        <h2 style={{ fontSize: '1.3rem', marginBottom: 16 }}>More Car Guides</h2>
        <div className="mt-grid-3">
          {related.map((item) => (
            <div key={item.slug} className="mt-card" style={{ padding: 20 }}>
              <h3 style={{ fontSize: '1rem', marginBottom: 8, color: '#fff' }}>
                <Link to={`/guides/${item.slug}`}>{item.title}</Link>
              </h3>
              <p style={{ color: '#94a3b8', fontSize: '0.86rem', marginBottom: 12 }}>
                {item.description}
              </p>
              <Link to={`/guides/${item.slug}`} style={{ color: 'var(--gold-light)', fontSize: '0.86rem', fontWeight: 600 }}>
                Read Guide →
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
