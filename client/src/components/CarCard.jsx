import { Link } from 'react-router-dom';
import { Fuel, MapPin, Gauge, Settings2 } from 'lucide-react';

export default function CarCard({ car }) {
  const statusClass =
    car.status === 'Available'
      ? 'badge-available'
      : car.status === 'Booked'
      ? 'badge-booked'
      : 'badge-sold';

  return (
    <div className="mt-dark-car-card mt-anim-up">
      <div className="car-img-wrap">
        <img
          src={car.image}
          alt={`${car.name} ${car.fuelType} ${car.transmission} used car${car.location ? ` in ${car.location}` : ''}`.trim()}
          width="400"
          height="260"
          loading="lazy"
          decoding="async"
        />
        <span className={`badge ${statusClass} car-status-overlay`}>{car.status}</span>
      </div>
      <div className="car-body">
        <div>
          <div className="car-title">{car.name}</div>
          <div style={{ fontSize: '0.84rem', color: '#94a3b8' }}>
            {car.brand} {car.model}{car.year ? ` · ${car.year}` : ''}
          </div>
        </div>

        <div className="car-price">
          {car.price > 0
            ? `₹${Number(car.price).toLocaleString('en-IN')}`
            : car.status === 'Sold'
            ? 'Sold via MahiTam'
            : 'Price on Request'}
        </div>

        <div className="car-specs">
          <span className="car-spec-chip">
            <Fuel size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
            {car.fuelType}
          </span>
          <span className="car-spec-chip">
            <Settings2 size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
            {car.transmission}
          </span>
          {(car.kilometersDriven || car.mileage) ? (
            <span className="car-spec-chip">
              <Gauge size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
              {Number(car.kilometersDriven || car.mileage).toLocaleString('en-IN')} km
            </span>
          ) : null}
          <span className="car-spec-chip">
            <MapPin size={12} style={{ marginRight: 4, verticalAlign: 'middle' }} />
            {car.location}
          </span>
        </div>

        <div style={{ marginTop: 'auto', paddingTop: 8 }}>
          <Link to={`/cars/${car.slug || car._id}`} className="btn btn-gold" style={{ width: '100%' }}>
            {car.status === 'Available' ? 'View & Enquire' : `View Status (${car.status})`}
          </Link>
        </div>
      </div>
    </div>
  );
}
