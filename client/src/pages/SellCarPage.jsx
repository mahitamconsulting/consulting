import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Send, ArrowLeft, Upload, X } from 'lucide-react';
import { apiFetch } from '../api/client';
import Breadcrumbs from '../components/Breadcrumbs';
import PhoneInput from '../components/PhoneInput';

const MONTHS = [
  { value: '01', label: 'Jan (01)' },
  { value: '02', label: 'Feb (02)' },
  { value: '03', label: 'Mar (03)' },
  { value: '04', label: 'Apr (04)' },
  { value: '05', label: 'May (05)' },
  { value: '06', label: 'Jun (06)' },
  { value: '07', label: 'Jul (07)' },
  { value: '08', label: 'Aug (08)' },
  { value: '09', label: 'Sep (09)' },
  { value: '10', label: 'Oct (10)' },
  { value: '11', label: 'Nov (11)' },
  { value: '12', label: 'Dec (12)' },
];

const YEARS = Array.from({ length: 21 }, (_, i) => String(2025 + i));

function MonthYearSelect({ label, value, onChange }) {
  const [year = '', month = ''] = value ? value.split('-') : ['', ''];

  const handleMonth = (nextMonth) => {
    if (!nextMonth && !year) onChange('');
    else onChange(`${year}-${nextMonth}`);
  };

  const handleYear = (nextYear) => {
    if (!nextYear && !month) onChange('');
    else onChange(`${nextYear}-${month}`);
  };

  return (
    <div className="form-group">
      <label>{label}</label>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <select
          className="select"
          required
          value={month}
          onChange={(e) => handleMonth(e.target.value)}
        >
          <option value="">Month</option>
          {MONTHS.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
        <select
          className="select"
          required
          value={year}
          onChange={(e) => handleYear(e.target.value)}
        >
          <option value="">Year</option>
          {YEARS.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

const INITIAL_FORM = {
  sellerName: '',
  sellerPhone: '',
  sellerEmail: '',
  carName: '',
  brand: '',
  model: '',
  fuelType: 'Petrol',
  transmission: 'Automatic',
  price: '',
  kilometersDriven: '',
  ownerCount: '1st Owner',
  vehicleNumber: '',
  insuranceValidDate: '',
  fcValidMonthYear: '',
  pollutionValidDate: '',
  rcBookPhoto: '',
  color: '',
  location: '',
  description: '',
  images: [],
};

export default function SellCarPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [rcFileName, setRcFileName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleRcUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('RC book photo must be smaller than 5 MB.');
      return;
    }
    setError('');
    setRcFileName(file.name);
    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, rcBookPhoto: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleCarPhotosUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const oversized = files.find((f) => f.size > 5 * 1024 * 1024);
    if (oversized) {
      setError(`"${oversized.name}" is larger than 5 MB. Please choose smaller images.`);
      return;
    }

    setError('');
    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.readAsDataURL(file);
          })
      )
    ).then((results) => {
      setForm((prev) => ({
        ...prev,
        images: [...prev.images, ...results],
      }));
    });
    e.target.value = '';
  };

  const removeCarPhoto = (idx) => {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.rcBookPhoto) {
      setError('Please upload the RC Book photo from your device.');
      return;
    }
    if (form.images.length === 0) {
      setError('Please upload at least one Car photo from your device.');
      return;
    }

    setSubmitting(true);
    try {
      const data = await apiFetch('/sell-requests', {
        method: 'POST',
        body: JSON.stringify({
          ...form,
          sellerPhone: `+91 ${form.sellerPhone}`,
        }),
      });
      setSuccess(data.message);
      setForm(INITIAL_FORM);
      setRcFileName('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mt-page mt-page-sell" style={{ minHeight: 'calc(100vh - 74px)' }}>
      <section className="mt-subhero mt-subhero-sell">
        <div className="container mt-anim-up">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Sell Your Car' }]} />
          <div className="mt-eyebrow">Used Car Selling Assistance · Tiruppur</div>
          <h1>Get Guidance to Sell Your Used Car</h1>
          <p>
            Submit your vehicle details, RC book photo, and validity dates below for transparent
            selling guidance and buyer coordination across Tiruppur and Tamil Nadu.
          </p>
        </div>
      </section>

      <div className="container page-section" style={{ maxWidth: 880 }}>
        <Link to="/" className="btn btn-gold-outline btn-sm" style={{ marginBottom: 18 }}>
          <ArrowLeft size={15} /> Back to Home
        </Link>

        <div className="mt-dark-surface mt-anim-up mt-anim-delay-1" style={{ padding: 28 }}>
          <h2 style={{ fontSize: '1.4rem', marginBottom: 6 }}>Vehicle Sale Submission Form</h2>
          <p style={{ color: '#94a3b8', marginBottom: 22, fontSize: '0.92rem' }}>
            All fields are required. Your submission is reviewed by the MahiTam consulting team.
          </p>

          {error && <div className="alert alert-error">{error}</div>}
          {success && (
            <div className="alert alert-success">
              <CheckCircle2 size={18} />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: 12, color: 'var(--gold-light)' }}>
                1. Your Contact Details
              </h3>
              <div className="mt-form-grid">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    className="input"
                    required
                    placeholder="Your full name"
                    value={form.sellerName}
                    onChange={(e) => setForm({ ...form, sellerName: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Contact Phone *</label>
                  <PhoneInput
                    name="sellerPhone"
                    value={form.sellerPhone}
                    onChange={(sellerPhone) => setForm({ ...form, sellerPhone })}
                  />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    className="input"
                    required
                    placeholder="you@example.com"
                    value={form.sellerEmail}
                    onChange={(e) => setForm({ ...form, sellerEmail: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: '1rem', marginBottom: 12, color: 'var(--gold-light)' }}>
                2. Vehicle &amp; Document Details
              </h3>
              <div className="mt-form-grid">
                <div className="form-group">
                  <label>Car Display Name *</label>
                  <input
                    className="input"
                    required
                    placeholder="e.g. Hyundai Creta SX"
                    value={form.carName}
                    onChange={(e) => setForm({ ...form, carName: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Brand *</label>
                  <input
                    className="input"
                    required
                    placeholder="Hyundai"
                    value={form.brand}
                    onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Model *</label>
                  <input
                    className="input"
                    required
                    placeholder="Creta"
                    value={form.model}
                    onChange={(e) => setForm({ ...form, model: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Vehicle Number *</label>
                  <input
                    className="input"
                    required
                    placeholder="e.g. TN 39 AB 1234"
                    value={form.vehicleNumber}
                    onChange={(e) => setForm({ ...form, vehicleNumber: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Owner Count *</label>
                  <select
                    className="select"
                    required
                    value={form.ownerCount}
                    onChange={(e) => setForm({ ...form, ownerCount: e.target.value })}
                  >
                    <option value="1st Owner">1st Owner</option>
                    <option value="2nd Owner">2nd Owner</option>
                    <option value="3rd Owner">3rd Owner</option>
                    <option value="4th+ Owner">4th+ Owner</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Fuel Type *</label>
                  <select
                    className="select"
                    required
                    value={form.fuelType}
                    onChange={(e) => setForm({ ...form, fuelType: e.target.value })}
                  >
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="CNG">CNG</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Transmission *</label>
                  <select
                    className="select"
                    required
                    value={form.transmission}
                    onChange={(e) => setForm({ ...form, transmission: e.target.value })}
                  >
                    <option value="Automatic">Automatic</option>
                    <option value="Manual">Manual</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Expected Price (₹) *</label>
                  <input
                    type="number"
                    className="input"
                    required
                    placeholder="750000"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>Kilometer Driven *</label>
                  <input
                    type="number"
                    className="input"
                    required
                    placeholder="e.g. 42000"
                    value={form.kilometersDriven}
                    onChange={(e) => setForm({ ...form, kilometersDriven: e.target.value })}
                  />
                </div>
                <MonthYearSelect
                  label="Insurance Valid (Month & Year) *"
                  value={form.insuranceValidDate}
                  onChange={(val) => setForm({ ...form, insuranceValidDate: val })}
                />
                <MonthYearSelect
                  label="FC Valid (Month & Year) *"
                  value={form.fcValidMonthYear}
                  onChange={(val) => setForm({ ...form, fcValidMonthYear: val })}
                />
                <MonthYearSelect
                  label="Pollution Valid (Month & Year) *"
                  value={form.pollutionValidDate}
                  onChange={(val) => setForm({ ...form, pollutionValidDate: val })}
                />
                <div className="form-group">
                  <label>Color *</label>
                  <input
                    className="input"
                    required
                    placeholder="e.g. White"
                    value={form.color}
                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>City / Location *</label>
                  <input
                    className="input"
                    required
                    placeholder="e.g. Tiruppur"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                  />
                </div>

                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label>RC Book Photo * (Upload from Device)</label>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                    <label
                      className="btn btn-gold-outline btn-sm"
                      style={{ cursor: 'pointer', margin: 0 }}
                    >
                      <Upload size={15} /> Choose RC Book Image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleRcUpload}
                        style={{ display: 'none' }}
                      />
                    </label>
                    <span style={{ fontSize: '0.86rem', color: rcFileName ? 'var(--gold-light)' : '#94a3b8' }}>
                      {rcFileName || 'No file chosen'}
                    </span>
                  </div>
                  {form.rcBookPhoto && (
                    <div style={{ marginTop: 10 }}>
                      <img
                        src={form.rcBookPhoto}
                        alt="Uploaded RC book preview"
                        style={{
                          maxHeight: 140,
                          borderRadius: 8,
                          border: '1px solid rgba(212, 168, 67, 0.35)',
                        }}
                      />
                    </div>
                  )}
                </div>

                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label>Car Photos * (Upload Multiple Photos from Device)</label>
                  <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
                    <label
                      className="btn btn-gold-outline btn-sm"
                      style={{ cursor: 'pointer', margin: 0 }}
                    >
                      <Upload size={15} /> Choose Car Photos
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleCarPhotosUpload}
                        style={{ display: 'none' }}
                      />
                    </label>
                    <span style={{ fontSize: '0.86rem', color: form.images.length ? 'var(--gold-light)' : '#94a3b8' }}>
                      {form.images.length > 0
                        ? `${form.images.length} photo${form.images.length > 1 ? 's' : ''} selected`
                        : 'No photos chosen (you can select multiple)'}
                    </span>
                  </div>
                  {form.images.length > 0 && (
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
                      {form.images.map((src, idx) => (
                        <div key={idx} style={{ position: 'relative' }}>
                          <img
                            src={src}
                            alt={`Uploaded car angle ${idx + 1}`}
                            style={{
                              width: 110,
                              height: 78,
                              objectFit: 'cover',
                              borderRadius: 8,
                              border: '1px solid rgba(212, 168, 67, 0.35)',
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => removeCarPhoto(idx)}
                            title="Remove photo"
                            style={{
                              position: 'absolute',
                              top: -6,
                              right: -6,
                              width: 22,
                              height: 22,
                              borderRadius: '50%',
                              border: 'none',
                              background: '#dc2626',
                              color: '#fff',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              cursor: 'pointer',
                            }}
                          >
                            <X size={13} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label>Vehicle Description &amp; Condition *</label>
                  <textarea
                    className="textarea"
                    rows={3}
                    required
                    placeholder="Service history, accessories, condition notes..."
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <button type="submit" className="btn btn-gold" disabled={submitting}>
              <Send size={16} />
              {submitting ? 'Submitting to Admin...' : 'Submit Car Sale Request to Admin'}
            </button>
          </form>
        </div>

        {/* Selling Guidance Section */}
        <section className="mt-dark-surface" style={{ padding: 28, marginTop: 32 }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: 14 }}>
            Practical Guidance Before Selling Your Used Car
          </h2>
          <div className="mt-split-grid" style={{ marginBottom: 18 }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', color: 'var(--gold-light)', marginBottom: 10 }}>
                Documents to Keep Ready
              </h3>
              <ul className="mt-checklist">
                <li>
                  <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Original Registration Certificate (RC) and valid comprehensive or third-party insurance.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Valid PUC certificate, Fitness Certificate (FC) if applicable, and service records.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Bank NOC &amp; Form 35 if the car was previously under a loan, plus signed Form 29 &amp; Form 30 at transfer.</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '1.05rem', color: 'var(--gold-light)', marginBottom: 10 }}>
                Resale Value &amp; Common Mistakes
              </h3>
              <ul className="mt-checklist">
                <li>
                  <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Price realistically:</strong> Compare exact variant, year, fuel type, and owner count in Tiruppur and Tamil Nadu.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Clean presentation:</strong> Clear personal items, wash the car, and photograph all angles in daylight.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Never skip RC transfer follow-up:</strong> Always complete RTO ownership transfer paperwork properly.</span>
                </li>
              </ul>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/guides/how-to-calculate-resale-value-of-your-car" className="btn btn-gold-outline btn-sm">
              Resale Value Guide
            </Link>
            <Link to="/guides/how-to-sell-your-car-at-a-better-price" className="btn btn-gold-outline btn-sm">
              Selling Tips Guide
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
