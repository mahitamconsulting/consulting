import { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Search, RotateCcw, CheckCircle2, ArrowRight } from 'lucide-react';
import { apiFetch, getCachedApi } from '../api/client';
import CarCard from '../components/CarCard';
import Breadcrumbs from '../components/Breadcrumbs';

const FUEL_TYPES = ['All', 'Petrol', 'Diesel', 'Electric', 'Hybrid', 'CNG'];
const CATEGORY_TABS = ['All', 'Available', 'Sold'];

export default function BuyCarsPage() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [slowLoad, setSlowLoad] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [fuelType, setFuelType] = useState('All');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const fetchCars = useCallback(async () => {
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (fuelType !== 'All') params.set('fuelType', fuelType);
    if (minPrice !== '') params.set('minPrice', minPrice);
    if (maxPrice !== '') params.set('maxPrice', maxPrice);
    if (category !== 'All') params.set('status', category);

    const path = `/cars?${params.toString()}`;
    const cached = getCachedApi(path);
    if (cached?.cars) {
      setCars(cached.cars);
      setLoading(false);
      setSlowLoad(false);
    } else {
      setLoading(true);
    }

    setLoadError('');
    const slowTimer = setTimeout(() => {
      if (!cached?.cars) setSlowLoad(true);
    }, 2500);

    try {
      const data = await apiFetch(path);
      setCars(data.cars || []);
    } catch (err) {
      console.error(err);
      if (!cached?.cars) {
        setLoadError(err.message || 'Unable to load cars right now. Please try again.');
      }
    } finally {
      clearTimeout(slowTimer);
      setLoading(false);
      setSlowLoad(false);
    }
  }, [search, fuelType, minPrice, maxPrice, category]);

  useEffect(() => {
    const timer = setTimeout(fetchCars, 200);
    return () => clearTimeout(timer);
  }, [fetchCars]);

  const resetFilters = () => {
    setCategory('All');
    setSearch('');
    setFuelType('All');
    setMinPrice('');
    setMaxPrice('');
  };

  return (
    <div className="mt-page mt-page-buy" style={{ minHeight: 'calc(100vh - 74px)' }}>
      <section className="mt-subhero mt-subhero-buy">
        <div className="container mt-anim-up">
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Buy a Car' }]} />
          <div className="mt-eyebrow">Used Car Buying Assistance · Tiruppur</div>
          <h1>Find Your Ideal Used Car with MahiTam</h1>
          <p>
            Browse curated vehicles and recent consultation records, filter by fuel type or budget,
            or request personalized{' '}
            <Link to="/used-car-consultation" style={{ color: 'var(--gold-light)', textDecoration: 'underline' }}>
              online used car consultation
            </Link>{' '}
            for Tiruppur and nearby Tamil Nadu towns.
          </p>
        </div>
      </section>

      <div className="container page-section">
        <div className="filter-bar mt-dark-surface mt-filter-bar-buy">
          <div className="form-group">
            <label>Car Name / Brand / Location</label>
            <div style={{ position: 'relative' }}>
              <Search
                size={16}
                style={{
                  position: 'absolute',
                  left: 10,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: '#94a3b8',
                }}
              />
              <input
                type="text"
                className="input"
                style={{ paddingLeft: 34 }}
                placeholder="Search Swift, Creta, Diesel, Tiruppur..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Fuel Type</label>
            <select
              className="select"
              value={fuelType}
              onChange={(e) => setFuelType(e.target.value)}
            >
              {FUEL_TYPES.map((f) => (
                <option key={f} value={f}>{f}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Min Budget (₹)</label>
            <input
              type="number"
              className="input"
              placeholder="e.g. 500000"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Max Budget (₹)</label>
            <input
              type="number"
              className="input"
              placeholder="e.g. 2500000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
            />
          </div>

          <button onClick={resetFilters} className="btn btn-gold-outline" title="Reset filters">
            <RotateCcw size={16} />
            Reset
          </button>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
          <div className="tabs" style={{ marginBottom: 0 }}>
            {CATEGORY_TABS.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`mt-dark-tab ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat} Cars
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              className="btn btn-gold-outline btn-sm"
              onClick={() => { setMinPrice(''); setMaxPrice('1000000'); }}
            >
              Under ₹10L
            </button>
            <button
              className="btn btn-gold-outline btn-sm"
              onClick={() => { setMinPrice('1000000'); setMaxPrice('2000000'); }}
            >
              ₹10L – ₹20L
            </button>
            <button
              className="btn btn-gold-outline btn-sm"
              onClick={() => { setMinPrice('2000000'); setMaxPrice(''); }}
            >
              Above ₹20L
            </button>
          </div>
        </div>

        <div style={{ marginBottom: 14, color: '#94a3b8', fontSize: '0.92rem', fontWeight: 600 }}>
          {loading
            ? slowLoad
              ? 'Waking up the vehicle server (first load after inactivity can take 20–40 seconds)...'
              : 'Loading cars...'
            : `Showing ${cars.length} ${category.toLowerCase()} car${cars.length === 1 ? '' : 's'}`}
        </div>

        {loadError && (
          <div className="alert alert-error" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <span>{loadError}</span>
            <button type="button" onClick={fetchCars} className="btn btn-gold-outline btn-sm">
              Retry
            </button>
          </div>
        )}

        {!loading && !loadError && cars.length === 0 ? (
          <div className="mt-dark-surface" style={{ padding: 40, textAlign: 'center', color: '#94a3b8' }}>
            No cars found in the <strong>{category}</strong> category with your current filters.{' '}
            <Link to="/contact" style={{ color: 'var(--gold-light)', textDecoration: 'underline' }}>
              Request personalized used car recommendations
            </Link>
            .
          </div>
        ) : (
          <div className="cars-grid">
            {cars.map((car) => (
              <CarCard key={car._id} car={car} />
            ))}
          </div>
        )}

        {/* Buying Guidance Section */}
        <section className="mt-dark-surface" style={{ padding: 28, marginTop: 42 }}>
          <h2 style={{ fontSize: '1.4rem', marginBottom: 12 }}>
            How to Choose the Right Used Car for Your Budget
          </h2>
          <p style={{ color: '#cbd5e1', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: 20 }}>
            Whether you are looking for a hatchback under ₹5 lakh or a family SUV around ₹10 lakh
            in Tiruppur, Avinashi, or Palladam, smart shortlisting goes beyond the asking price.
          </p>

          <div className="mt-split-grid" style={{ marginBottom: 22 }}>
            <div>
              <h3 style={{ fontSize: '1.08rem', color: 'var(--gold-light)', marginBottom: 10 }}>
                Key Factors to Evaluate
              </h3>
              <ul className="mt-checklist">
                <li>
                  <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Budget &amp; Reserve:</strong> Keep 8–10% aside for RC transfer, insurance renewal, service fluids, and tyres.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Petrol vs. Diesel:</strong> Petrol fits under 1,000 km/month city commutes; diesel makes sense mainly for steady highway travel.</span>
                </li>
                <li>
                  <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Ownership &amp; Odometer Context:</strong> Match odometer readings with service invoices, pedal wear, and tyre manufacturing dates.</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 style={{ fontSize: '1.08rem', color: 'var(--gold-light)', marginBottom: 10 }}>
                Questions to Ask Before Paying an Advance
              </h3>
              <ul className="mt-checklist">
                <li>
                  <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Is the vehicle free of active bank hypothecation, or is Form 35 &amp; NOC available?</span>
                </li>
                <li>
                  <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Are original RC, valid insurance, and PUC records ready for RTO transfer?</span>
                </li>
                <li>
                  <CheckCircle2 size={17} color="#d4a843" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>Has the car had a pre-purchase inspection and proper cold-start road test?</span>
                </li>
              </ul>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/car-comparison" className="btn btn-gold">
              Compare Used Cars <ArrowRight size={16} />
            </Link>
            <Link to="/vehicle-inspection" className="btn btn-gold-outline">
              Vehicle Inspection Assistance
            </Link>
            <Link to="/guides/complete-used-car-buying-checklist" className="btn btn-gold-outline">
              Full Buying Checklist
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
