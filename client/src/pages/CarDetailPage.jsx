import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldAlert, Fuel, Gauge, MapPin, Calendar, Settings2, Send } from 'lucide-react';
import { apiFetch, getCachedCarSummary } from '../api/client';
import Breadcrumbs from '../components/Breadcrumbs';
import { SITE_URL } from '../utils/seo';

export default function CarDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [car, setCar] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [slowLoad, setSlowLoad] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [enquiryForm, setEnquiryForm] = useState({
    fullName: '',
    phone: '',
    address: '',
    buyerNote: '',
  });

  useEffect(() => {
    let active = true;
    const cachedCar = getCachedCarSummary(id);
    if (cachedCar) {
      setCar(cachedCar);
      setActiveImage(cachedCar?.images?.[0] || cachedCar?.image || '');
      setLoading(false);
    } else {
      setLoading(true);
    }

    const slowTimer = setTimeout(() => {
      if (active && !cachedCar) setSlowLoad(true);
    }, 2500);

    apiFetch(`/cars/${id}`)
      .then((data) => {
        if (!active) return;
        setCar(data.car);
        setActiveImage(data.car?.images?.[0] || data.car?.image || '');
        setError('');
        if (data.car?.slug && data.car.slug !== id) {
          navigate(`/cars/${data.car.slug}`, { replace: true });
        }
      })
      .catch((err) => {
        if (!active) return;
        if (!cachedCar) setError(err.message);
      })
      .finally(() => {
        clearTimeout(slowTimer);
        if (active) {
          setLoading(false);
          setSlowLoad(false);
        }
      });

    return () => {
      active = false;
      clearTimeout(slowTimer);
    };
  }, [id, navigate]);

  useEffect(() => {
    if (!car) return;

    const canonicalSlug = car.slug || car._id;
    const canonicalUrl = `${SITE_URL}/cars/${canonicalSlug}`;
    const pricePart =
      car.price > 0 ? ` · ₹${Number(car.price).toLocaleString('en-IN')}` : '';
    const locationPart = car.location ? ` in ${car.location}` : '';
    const title = `${car.name} (${car.fuelType}, ${car.transmission})${locationPart} | MahiTam`;
    const description = `Used ${car.name} (${car.brand} ${car.model}, ${car.fuelType}, ${car.transmission}${car.year ? `, ${car.year}` : ''})${locationPart}${pricePart}. Status: ${car.status}. Consult MahiTam for used car guidance and buyer enquiry.`;

    document.title = title;
    const setMeta = (selector, attr, val) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, val);
    };

    setMeta('meta[name="description"]', 'content', description);
    let canonEl = document.querySelector('link[rel="canonical"]');
    if (!canonEl) {
      canonEl = document.createElement('link');
      canonEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonEl);
    }
    canonEl.setAttribute('href', canonicalUrl);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);

    const safeImageUrl =
      car.image && !car.image.startsWith('data:')
        ? car.image.startsWith('http')
          ? car.image
          : `${SITE_URL}${car.image.startsWith('/') ? '' : '/'}${car.image}`
        : `${SITE_URL}/mahitam-logo.jpg`;

    setMeta('meta[property="og:image"]', 'content', safeImageUrl);
    setMeta('meta[name="twitter:image"]', 'content', safeImageUrl);

    const existingScript = document.getElementById('mt-dynamic-ldjson');
    if (existingScript) existingScript.remove();

    const vehicleSchema = {
      '@type': 'Car',
      name: car.name,
      brand: {
        '@type': 'Brand',
        name: car.brand,
      },
      model: car.model,
      fuelType: car.fuelType,
      vehicleTransmission: car.transmission,
      color: car.color || undefined,
      modelDate: car.year ? String(car.year) : undefined,
      mileageFromOdometer:
        car.kilometersDriven || car.mileage
          ? {
              '@type': 'QuantitativeValue',
              value: Number(car.kilometersDriven || car.mileage),
              unitCode: 'KMT',
            }
          : undefined,
      description: car.description || description,
      image: safeImageUrl,
      url: canonicalUrl,
    };

    if (car.price > 0) {
      vehicleSchema.offers = {
        '@type': 'Offer',
        price: Number(car.price),
        priceCurrency: 'INR',
        availability:
          car.status === 'Available'
            ? 'https://schema.org/InStock'
            : 'https://schema.org/OutOfStock',
        url: canonicalUrl,
      };
    }

    const script = document.createElement('script');
    script.id = 'mt-dynamic-ldjson';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Buy a Car', item: `${SITE_URL}/buy` },
            { '@type': 'ListItem', position: 3, name: car.name, item: canonicalUrl },
          ],
        },
        vehicleSchema,
      ],
    });
    document.head.appendChild(script);
  }, [car]);

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);

    try {
      const data = await apiFetch('/bookings', {
        method: 'POST',
        body: JSON.stringify({
          carId: car._id,
          ...enquiryForm,
        }),
      });

      setCar(data.car);
      setSuccess(
        'Your enquiry has been submitted and this car is now marked as "Booked". Admin has been notified and will contact the seller!'
      );
      setEnquiryForm({
        fullName: '',
        phone: '',
        address: '',
        buyerNote: '',
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="mt-page" style={{ minHeight: 'calc(100vh - 74px)' }}>
        <div className="container page-section">
          {slowLoad
            ? 'Waking up the vehicle server and loading car details (this can take 20–40 seconds after inactivity)...'
            : 'Loading car details...'}
        </div>
      </div>
    );
  }

  if (!car) {
    return (
      <div className="mt-page" style={{ minHeight: 'calc(100vh - 74px)' }}>
        <div className="container page-section">
          <div className="alert alert-error">{error || 'Car not found'}</div>
          <Link to="/buy" className="btn btn-gold-outline">Back to Buy Cars</Link>
        </div>
      </div>
    );
  }

  const statusClass =
    car.status === 'Available'
      ? 'badge-available'
      : car.status === 'Booked'
      ? 'badge-booked'
      : 'badge-sold';

  return (
    <div className="mt-page" style={{ minHeight: 'calc(100vh - 74px)' }}>
      <div className="container page-section">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Buy a Car', to: '/buy' },
            { label: car.name },
          ]}
        />
        <Link to="/buy" className="btn btn-gold-outline btn-sm" style={{ marginBottom: 20 }}>
          <ArrowLeft size={15} /> Back to Buy Cars
        </Link>

        <div className="mt-split-grid">
          <div className="mt-dark-surface" style={{ overflow: 'hidden' }}>
            <img
              src={activeImage || car.image}
              alt={car.name}
              className="mt-detail-img"
            />
            {car.images?.length > 1 && (
              <div style={{ display: 'flex', gap: 8, padding: '12px 24px 0', flexWrap: 'wrap' }}>
                {car.images.map((imgSrc, i) => (
                  <img
                    key={i}
                    src={imgSrc}
                    alt={`${car.name} ${i + 1}`}
                    onClick={() => setActiveImage(imgSrc)}
                    style={{
                      width: 68,
                      height: 48,
                      objectFit: 'cover',
                      borderRadius: 6,
                      cursor: 'pointer',
                      border:
                        (activeImage || car.image) === imgSrc
                          ? '2px solid var(--gold)'
                          : '1px solid rgba(255,255,255,0.16)',
                    }}
                  />
                ))}
              </div>
            )}
            <div style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '1.65rem' }}>{car.name}</h1>
                <span className={`badge ${statusClass}`} style={{ fontSize: '0.9rem', padding: '6px 14px' }}>
                  Status: {car.status}
                </span>
              </div>

              <div className="car-price" style={{ fontSize: '1.6rem', margin: '10px 0 16px', color: 'var(--gold-light)' }}>
                {car.price > 0
                  ? `₹${Number(car.price).toLocaleString('en-IN')}`
                  : car.status === 'Sold'
                  ? 'Sold via MahiTam'
                  : 'Price on Request'}
              </div>

              <div className="car-specs" style={{ marginBottom: 18 }}>
                {car.year && <span className="car-spec-chip" style={{ background: '#070b16', borderColor: 'rgba(255,255,255,0.12)', color: '#cbd5e1' }}><Calendar size={13} /> {car.year}</span>}
                <span className="car-spec-chip" style={{ background: '#070b16', borderColor: 'rgba(255,255,255,0.12)', color: '#cbd5e1' }}>{car.brand} {car.model}</span>
                <span className="car-spec-chip" style={{ background: '#070b16', borderColor: 'rgba(255,255,255,0.12)', color: '#cbd5e1' }}><Fuel size={13} /> {car.fuelType}</span>
                <span className="car-spec-chip" style={{ background: '#070b16', borderColor: 'rgba(255,255,255,0.12)', color: '#cbd5e1' }}><Settings2 size={13} /> {car.transmission}</span>
                {(car.kilometersDriven || car.mileage) ? (
                  <span className="car-spec-chip" style={{ background: '#070b16', borderColor: 'rgba(255,255,255,0.12)', color: '#cbd5e1' }}><Gauge size={13} /> {Number(car.kilometersDriven || car.mileage).toLocaleString('en-IN')} km</span>
                ) : null}
                <span className="car-spec-chip" style={{ background: '#070b16', borderColor: 'rgba(255,255,255,0.12)', color: '#cbd5e1' }}><MapPin size={13} /> {car.location}</span>
                {car.color && <span className="car-spec-chip" style={{ background: '#070b16', borderColor: 'rgba(255,255,255,0.12)', color: '#cbd5e1' }}>Color: {car.color}</span>}
                {car.ownerCount && <span className="car-spec-chip" style={{ background: '#070b16', borderColor: 'rgba(255,255,255,0.12)', color: '#cbd5e1' }}>{car.ownerCount}</span>}
                {car.vehicleNumber && <span className="car-spec-chip" style={{ background: '#070b16', borderColor: 'rgba(255,255,255,0.12)', color: '#cbd5e1' }}>Reg: {car.vehicleNumber}</span>}
              </div>

              {(car.insuranceValidDate || car.fcValidMonthYear || car.pollutionValidDate) && (
                <div style={{ padding: 14, background: '#070b16', borderRadius: 10, border: '1px solid rgba(255,255,255,0.1)', display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: '0.86rem', color: '#94a3b8', marginBottom: 16 }}>
                  {car.insuranceValidDate && <span>Insurance Valid: <strong style={{ color: '#e2e8f0' }}>{car.insuranceValidDate}</strong></span>}
                  {car.fcValidMonthYear && <span>FC Valid: <strong style={{ color: '#e2e8f0' }}>{car.fcValidMonthYear}</strong></span>}
                  {car.pollutionValidDate && <span>Pollution Valid: <strong style={{ color: '#e2e8f0' }}>{car.pollutionValidDate}</strong></span>}
                </div>
              )}

              <p style={{ color: '#cbd5e1' }}>
                {car.description || 'Vehicle reviewed through MahiTam Car Consulting.'}
              </p>
            </div>
          </div>

          <div className="mt-dark-surface" style={{ padding: 26 }}>
            <h2 style={{ marginBottom: 6 }}>Enquire &amp; Book This Car</h2>
            <p style={{ color: '#94a3b8', fontSize: '0.88rem', marginBottom: 16 }}>
              Fill in your details below to book this car and send an enquiry directly to MahiTam Admin.
            </p>

            {error && <div className="alert alert-error">{error}</div>}
            {success && (
              <div className="alert alert-success">
                <CheckCircle2 size={18} />
                <div>{success}</div>
              </div>
            )}

            {car.status !== 'Available' ? (
              <div className="alert alert-warning">
                <ShieldAlert size={18} />
                <div>
                  This car is currently <strong>{car.status}</strong>.{' '}
                  {car.status === 'Booked' &&
                    'Admin has been notified and is coordinating with the seller.'}
                </div>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                <div className="form-group">
                  <label>Name *</label>
                  <input
                    className="input"
                    required
                    placeholder="Your full name"
                    value={enquiryForm.fullName}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, fullName: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number *</label>
                  <input
                    className="input"
                    required
                    placeholder="+91 98765 43210"
                    value={enquiryForm.phone}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>City *</label>
                  <input
                    className="input"
                    required
                    placeholder="Your city"
                    value={enquiryForm.address}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, address: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    className="textarea"
                    rows={3}
                    placeholder="Preferred inspection date, test drive request, questions..."
                    value={enquiryForm.buyerNote}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, buyerNote: e.target.value })}
                  />
                </div>

                <button type="submit" className="btn btn-gold" disabled={submitting}>
                  <Send size={16} />
                  {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry & Book Car'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
