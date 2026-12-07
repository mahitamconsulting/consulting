import { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Send, Trash2, CheckCircle2, XCircle } from 'lucide-react';
import { apiFetch } from '../api/client';
import NotificationsPanel from '../components/NotificationsPanel';

export default function AdminDashboard() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [tab, setTab] = useState(searchParams.get('tab') || 'bookings');

  const [stats, setStats] = useState(null);
  const [sellRequests, setSellRequests] = useState([]);
  const [contactInquiries, setContactInquiries] = useState([]);
  const [cars, setCars] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [noteMap, setNoteMap] = useState({});
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const t = searchParams.get('tab');
    if (t) setTab(t);
  }, [searchParams]);

  const loadAll = useCallback(async () => {
    try {
      const [statsRes, sellRes, contactRes, carsRes, bookingsRes] = await Promise.all([
        apiFetch('/admin/stats'),
        apiFetch('/sell-requests'),
        apiFetch('/contacts'),
        apiFetch('/cars'),
        apiFetch('/bookings'),
      ]);
      setStats(statsRes.stats);
      setSellRequests(sellRes.sellRequests || []);
      setContactInquiries(contactRes.inquiries || []);
      setCars(carsRes.cars || []);
      setBookings(bookingsRes.bookings || []);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const switchTab = (next) => {
    setTab(next);
    setSearchParams({ tab: next });
  };

  const handleNotifySeller = async (bookingId) => {
    setMsg('');
    const adminNote = noteMap[bookingId] || '';
    const res = await apiFetch(`/bookings/${bookingId}/notify-seller`, {
      method: 'POST',
      body: JSON.stringify({ adminNote }),
    });
    setMsg(res.message);
    loadAll();
  };

  const handleBookingStatus = async (bookingId, status) => {
    setMsg('');
    const res = await apiFetch(`/bookings/${bookingId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    setMsg(res.message);
    loadAll();
  };

  const handleApproveSell = async (id) => {
    setMsg('');
    const res = await apiFetch(`/sell-requests/${id}/approve`, { method: 'POST' });
    setMsg(res.message);
    loadAll();
  };

  const handleRejectSell = async (id) => {
    setMsg('');
    const res = await apiFetch(`/sell-requests/${id}/reject`, { method: 'PATCH' });
    setMsg(res.message);
    loadAll();
  };

  const handleReviewContact = async (id) => {
    setMsg('');
    const res = await apiFetch(`/contacts/${id}/review`, { method: 'PATCH' });
    setMsg(res.message);
    loadAll();
  };

  const handleDeleteCar = async (carId) => {
    if (!window.confirm('Remove this car listing?')) return;
    await apiFetch(`/cars/${carId}`, { method: 'DELETE' });
    loadAll();
  };

  return (
    <div className="container page-section">
      <h1 style={{ fontSize: '1.6rem', marginBottom: 6 }}>MahiTam Admin Control Center</h1>
      <p style={{ color: 'var(--muted)', marginBottom: 20 }}>
        Review car sale requests, buyer enquiries &amp; bookings, consultation/contact forms, and notify sellers.
      </p>

      {stats && (
        <div className="stats-grid">
          <div className="card stat-card">
            <div className="stat-label">Pending Sell Requests</div>
            <div className="stat-value" style={{ color: 'var(--primary)' }}>{stats.pendingSellRequests ?? 0}</div>
          </div>
          <div className="card stat-card">
            <div className="stat-label">New Contact Forms</div>
            <div className="stat-value" style={{ color: 'var(--purple)' }}>{stats.newContactInquiries ?? 0}</div>
          </div>
          <div className="card stat-card">
            <div className="stat-label">Booked Cars</div>
            <div className="stat-value" style={{ color: 'var(--warning)' }}>{stats.bookedCars}</div>
          </div>
          <div className="card stat-card">
            <div className="stat-label">Buyer Enquiries</div>
            <div className="stat-value">{stats.totalBookings}</div>
          </div>
          <div className="card stat-card">
            <div className="stat-label">Unread Alerts</div>
            <div className="stat-value" style={{ color: 'var(--danger)' }}>{stats.unreadNotifications}</div>
          </div>
        </div>
      )}

      {msg && <div className="alert alert-success">{msg}</div>}

      <div className="tabs">
        <button className={`tab-btn ${tab === 'bookings' ? 'active' : ''}`} onClick={() => switchTab('bookings')}>
          Buyer Enquiries &amp; Bookings ({bookings.length})
        </button>
        <button className={`tab-btn ${tab === 'sell-requests' ? 'active' : ''}`} onClick={() => switchTab('sell-requests')}>
          Sell Requests ({sellRequests.length})
        </button>
        <button className={`tab-btn ${tab === 'contacts' ? 'active' : ''}`} onClick={() => switchTab('contacts')}>
          Contact Inquiries ({contactInquiries.length})
        </button>
        <button className={`tab-btn ${tab === 'notifications' ? 'active' : ''}`} onClick={() => switchTab('notifications')}>
          Notifications
        </button>
        <button className={`tab-btn ${tab === 'cars' ? 'active' : ''}`} onClick={() => switchTab('cars')}>
          Manage Cars ({cars.length})
        </button>
      </div>

      {tab === 'bookings' && (
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ marginBottom: 14 }}>Buyer Enquiries &amp; Seller Notification Workflow</h3>
          {bookings.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>No buyer enquiries yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Car &amp; Status</th>
                    <th>Buyer Enquiry Details</th>
                    <th>Seller Contact</th>
                    <th>Booking Status</th>
                    <th>Admin Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => {
                    const sellerName = b.sellerInfo?.name || b.seller?.name || 'Seller';
                    const sellerContact = b.sellerInfo?.phone || b.seller?.phone || b.sellerInfo?.email || b.seller?.email || '';
                    return (
                      <tr key={b._id}>
                        <td>
                          <strong>{b.car?.name}</strong>
                          <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                            ₹{Number(b.car?.price || 0).toLocaleString('en-IN')}
                          </div>
                          <span className={`badge ${b.car?.status === 'Booked' ? 'badge-booked' : b.car?.status === 'Sold' ? 'badge-sold' : 'badge-available'}`}>
                            Car: {b.car?.status}
                          </span>
                        </td>
                        <td>
                          <div><strong>{b.buyerDetails?.fullName}</strong></div>
                          <div style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>
                            {b.buyerDetails?.phone} · {b.buyerDetails?.email}
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                            {b.buyerDetails?.address}
                          </div>
                          {b.buyerNote && (
                            <div style={{ fontSize: '0.8rem', marginTop: 4 }}>
                              <em>&ldquo;{b.buyerNote}&rdquo;</em>
                            </div>
                          )}
                        </td>
                        <td>
                          <div><strong>{sellerName}</strong></div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>{sellerContact}</div>
                        </td>
                        <td>
                          <span className="badge badge-info">{b.status}</span>
                        </td>
                        <td>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 210 }}>
                            {(b.status === 'Admin Notified' || b.status === 'Booked') && (
                              <>
                                <input
                                  className="input"
                                  placeholder="Note for seller..."
                                  value={noteMap[b._id] || ''}
                                  onChange={(e) => setNoteMap({ ...noteMap, [b._id]: e.target.value })}
                                />
                                <button
                                  onClick={() => handleNotifySeller(b._id)}
                                  className="btn btn-primary btn-sm"
                                >
                                  <Send size={14} /> Notify Seller
                                </button>
                              </>
                            )}
                            {b.status !== 'Completed' && b.status !== 'Cancelled' && (
                              <div style={{ display: 'flex', gap: 6 }}>
                                <button onClick={() => handleBookingStatus(b._id, 'Completed')} className="btn btn-success btn-sm">
                                  <CheckCircle2 size={13} /> Mark Sold
                                </button>
                                <button onClick={() => handleBookingStatus(b._id, 'Cancelled')} className="btn btn-outline btn-sm">
                                  Cancel
                                </button>
                              </div>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'sell-requests' && (
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ marginBottom: 14 }}>Submitted Car Sale Requests</h3>
          {sellRequests.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>No car sale requests submitted yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Vehicle &amp; Docs</th>
                    <th>Seller Contact</th>
                    <th>Price &amp; Validity</th>
                    <th>RC Photo</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {sellRequests.map((sr) => (
                    <tr key={sr._id}>
                      <td>
                        <strong>{sr.carName}</strong>
                        <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                          {sr.brand} {sr.model} · {sr.year} · {sr.fuelType} · {sr.transmission}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                          Reg: <strong>{sr.vehicleNumber || '—'}</strong> · {sr.ownerCount || '—'} ·{' '}
                          {Number(sr.kilometersDriven || 0).toLocaleString('en-IN')} km
                        </div>
                      </td>
                      <td>
                        <div><strong>{sr.sellerName}</strong></div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                          {sr.sellerPhone} · {sr.sellerEmail}
                        </div>
                      </td>
                      <td>
                        <div>₹{Number(sr.price).toLocaleString('en-IN')}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                          Ins: {sr.insuranceValidDate || '—'} | FC: {sr.fcValidMonthYear || '—'}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                          PUC: {sr.pollutionValidDate || '—'}
                        </div>
                      </td>
                      <td>
                        {sr.rcBookPhoto ? (
                          <a href={sr.rcBookPhoto} target="_blank" rel="noreferrer">
                            <img
                              src={sr.rcBookPhoto}
                              alt="RC Book"
                              style={{ width: 64, height: 42, objectFit: 'cover', borderRadius: 6, border: '1px solid var(--border)' }}
                            />
                          </a>
                        ) : (
                          <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>—</span>
                        )}
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            sr.status === 'Approved'
                              ? 'badge-verified'
                              : sr.status === 'Rejected'
                              ? 'badge-blocked'
                              : 'badge-unverified'
                          }`}
                        >
                          {sr.status}
                        </span>
                      </td>
                      <td>
                        {sr.status === 'Pending' ? (
                          <div style={{ display: 'flex', gap: 6 }}>
                            <button onClick={() => handleApproveSell(sr._id)} className="btn btn-success btn-sm">
                              <CheckCircle2 size={14} /> Approve &amp; Publish
                            </button>
                            <button onClick={() => handleRejectSell(sr._id)} className="btn btn-danger btn-sm">
                              <XCircle size={14} /> Reject
                            </button>
                          </div>
                        ) : (
                          <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>Reviewed</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'contacts' && (
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ marginBottom: 14 }}>Contact &amp; Consultation Form Submissions</h3>
          {contactInquiries.length === 0 ? (
            <p style={{ color: 'var(--muted)' }}>No contact or consultation inquiries yet.</p>
          ) : (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Name &amp; Contact</th>
                    <th>Type &amp; Preferences</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {contactInquiries.map((c) => (
                    <tr key={c._id}>
                      <td>
                        <strong>{c.name}</strong>
                        <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                          {c.phone} · {c.email}
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-info">{c.inquiryType}</span>
                        {c.preferredDetails && (
                          <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: 4 }}>
                            {c.preferredDetails}
                          </div>
                        )}
                      </td>
                      <td style={{ maxWidth: 320 }}>{c.message}</td>
                      <td>
                        <span className={`badge ${c.status === 'Reviewed' ? 'badge-verified' : 'badge-unverified'}`}>
                          {c.status}
                        </span>
                      </td>
                      <td>
                        {c.status === 'New' ? (
                          <button onClick={() => handleReviewContact(c._id)} className="btn btn-primary btn-sm">
                            <CheckCircle2 size={14} /> Mark Reviewed
                          </button>
                        ) : (
                          <span style={{ fontSize: '0.82rem', color: 'var(--muted)' }}>Done</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'notifications' && (
        <NotificationsPanel onActionClick={() => switchTab('bookings')} />
      )}

      {tab === 'cars' && (
        <div className="card" style={{ padding: 20 }}>
          <h3 style={{ marginBottom: 14 }}>All Car Listings</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Car</th>
                  <th>Seller</th>
                  <th>Fuel</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {cars.map((c) => (
                  <tr key={c._id}>
                    <td><strong>{c.name}</strong> ({c.year})</td>
                    <td>{c.sellerInfo?.name || c.seller?.name || 'Seller'}</td>
                    <td>{c.fuelType}</td>
                    <td>₹{Number(c.price).toLocaleString('en-IN')}</td>
                    <td>
                      <span className={`badge ${c.status === 'Available' ? 'badge-available' : c.status === 'Booked' ? 'badge-booked' : 'badge-sold'}`}>
                        {c.status}
                      </span>
                    </td>
                    <td>
                      <button onClick={() => handleDeleteCar(c._id)} className="btn btn-danger btn-sm">
                        <Trash2 size={14} /> Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
