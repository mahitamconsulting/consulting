import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Send, Phone, Mail } from 'lucide-react';
import { apiFetch } from '../api/client';
import Breadcrumbs from '../components/Breadcrumbs';

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  inquiryType: 'Buy Consultation',
  preferredDetails: '',
  message: '',
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const data = await apiFetch('/contacts', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      setSuccess(data.message);
      setForm(INITIAL_FORM);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-page mt-page-contact" style={{ minHeight: 'calc(100vh - 74px)' }}>
      <section className="mt-subhero mt-subhero-contact">
        <div className="container mt-anim-up">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />
          <div className="mt-eyebrow">Contact &amp; Consultation</div>
          <h1>Talk to a MahiTam Car Buying &amp; Selling Expert</h1>
          <p>
            Looking for car buying consultation in Coimbatore, Chennai, Tamil Nadu, or anywhere in
            India? Send your requirements below and our consulting team will respond.
          </p>
        </div>
      </section>

      <div className="container page-section">
        <Link to="/" className="btn btn-gold-outline btn-sm" style={{ marginBottom: 22 }}>
          <ArrowLeft size={15} /> Back to Home
        </Link>

        <div className="mt-split-grid">
          <div className="mt-dark-surface mt-anim-up mt-anim-delay-1" style={{ padding: 28 }}>
            <h2 style={{ fontSize: '1.35rem', marginBottom: 6 }}>Request a Consultation</h2>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginBottom: 20 }}>
              Fill out the form and your inquiry will appear immediately in the MahiTam Admin panel.
            </p>

            {error && <div className="alert alert-error">{error}</div>}
            {success && (
              <div className="alert alert-success">
                <CheckCircle2 size={18} />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="form-group">
                <label>Full Name *</label>
                <input
                  className="input"
                  required
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Phone Number *</label>
                <input
                  className="input"
                  required
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Email Address *</label>
                <input
                  type="email"
                  className="input"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Consultation Type</label>
                <select
                  className="select"
                  value={form.inquiryType}
                  onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                >
                  <option value="Buy Consultation">Buy Consultation</option>
                  <option value="Sell Consultation">Sell Consultation</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div className="form-group">
                <label>Preferred Car / Fuel Type / Budget (Optional)</label>
                <input
                  className="input"
                  placeholder="e.g. Hybrid SUV under ₹20L"
                  value={form.preferredDetails}
                  onChange={(e) => setForm({ ...form, preferredDetails: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label>Message / Requirements *</label>
                <textarea
                  className="textarea"
                  rows={4}
                  required
                  placeholder="Tell us what kind of guidance you are looking for..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                />
              </div>

              <button type="submit" className="btn btn-gold" disabled={submitting}>
                <Send size={16} />
                {submitting ? 'Sending Request...' : 'Send Consultation Request'}
              </button>
            </form>
          </div>

          <div className="mt-dark-surface mt-anim-up mt-anim-delay-1" style={{ padding: 28 }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: 14, color: 'var(--gold-light)' }}>
              MahiTam Car Consulting
            </h3>
            <p style={{ color: '#94a3b8', fontSize: '0.94rem', lineHeight: 1.7, marginBottom: 22 }}>
              Founded in 2026 in India, MahiTam offers independent, transparent car-buying and
              selling guidance tailored to your requirements.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, color: '#cbd5e1', fontSize: '0.92rem' }}>
              <a href="tel:+918428863860" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Phone size={16} color="#d4a843" />
                <span>+91 8428863860</span>
              </a>
              <a href="tel:+919787715732" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Phone size={16} color="#d4a843" />
                <span>+91 9787715732</span>
              </a>
              <a href="mailto:mahitamconsulting@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Mail size={16} color="#d4a843" />
                <span>mahitamconsulting@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
