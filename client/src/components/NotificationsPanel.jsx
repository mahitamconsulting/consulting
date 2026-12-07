import { useEffect, useState, useCallback } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import { apiFetch } from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function NotificationsPanel({ onActionClick }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const { setUnreadCount } = useAuth();

  const loadNotifications = useCallback(async () => {
    try {
      const data = await apiFetch('/notifications');
      setNotifications(data.notifications || []);
      setUnreadCount(data.unreadCount || 0);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [setUnreadCount]);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const markRead = async (id) => {
    await apiFetch(`/notifications/${id}/read`, { method: 'PATCH' });
    loadNotifications();
  };

  const markAllRead = async () => {
    await apiFetch('/notifications/read-all', { method: 'PATCH' });
    loadNotifications();
  };

  if (loading) {
    return <div className="card" style={{ padding: 24 }}>Loading notifications...</div>;
  }

  return (
    <div className="card" style={{ padding: 20 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Bell size={18} /> Notifications ({notifications.length})
        </h3>
        {notifications.some((n) => !n.isRead) && (
          <button onClick={markAllRead} className="btn btn-outline btn-sm">
            <CheckCheck size={14} /> Mark all read
          </button>
        )}
      </div>

      {notifications.length === 0 ? (
        <p style={{ color: 'var(--muted)' }}>No notifications yet.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {notifications.map((n) => (
            <div
              key={n._id}
              style={{
                padding: 14,
                borderRadius: 10,
                border: '1px solid var(--border)',
                background: n.isRead ? 'var(--surface)' : 'var(--primary-light)',
                display: 'flex',
                justifyContent: 'space-between',
                gap: 12,
                alignItems: 'flex-start',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <strong>{n.title}</strong>
                  {!n.isRead && <span className="badge badge-info">New</span>}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text)' }}>{n.message}</p>
                <div style={{ fontSize: '0.78rem', color: 'var(--muted)', marginTop: 6 }}>
                  {new Date(n.createdAt).toLocaleString()}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                {onActionClick && n.relatedBooking && (
                  <button
                    onClick={() => onActionClick(n)}
                    className="btn btn-primary btn-sm"
                  >
                    View Booking
                  </button>
                )}
                {!n.isRead && (
                  <button onClick={() => markRead(n._id)} className="btn btn-outline btn-sm">
                    Mark read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
