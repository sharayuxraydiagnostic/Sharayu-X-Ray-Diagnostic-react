import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api, { getErrorMessage, API_BASE_URL } from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';

const TABS = ['Bookings', 'Customers', 'Activity Log'];
const STATUS_OPTIONS = ['PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED'];

// Distinct look per status: accent color, background tint, icon and label
const STATUS_STYLES = {
  PENDING:   { color: '#B8860B', bg: '#FFF8E7', border: '#F0DBA0', icon: '⏳', label: 'Pending' },
  CONFIRMED: { color: '#0F4C81', bg: '#EAF3FB', border: '#B9D8F0', icon: '✅', label: 'Confirmed' },
  COMPLETED: { color: '#1F9D55', bg: '#EAF9EF', border: '#B9E7C7', icon: '🏁', label: 'Completed' },
  CANCELLED: { color: '#D64545', bg: '#FDEDED', border: '#F3C3C3', icon: '✕', label: 'Cancelled' },
};

function getDirectionsUrl(booking) {
  if (booking.currentLocationLat && booking.currentLocationLng) {
    return `https://www.google.com/maps/dir/?api=1&destination=${booking.currentLocationLat},${booking.currentLocationLng}`;
  }
  if (booking.manualLocation) {
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(booking.manualLocation)}`;
  }
  return null;
}

export default function AdminDashboard() {
  const [tab, setTab] = useState('Bookings');
  const { user } = useAuth();

  return (
    <section className="section">
      <div className="container">
        <div style={{ marginBottom: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
          <div>
            <span className="eyebrow">Admin Panel</span>
            <h1 style={{ fontSize: 28 }}>Hello, {user?.fullName}</h1>
          </div>
          <a
            href={`${API_BASE_URL}/api/admin/bookings/export`}
            target="_blank" rel="noreferrer"
            className="btn btn-navy"
            onClick={(e) => {
              // Auth header is required for this request, so the actual download
              // happens via exportCsv() (fetch + blob) triggered by the hidden button below.
              e.preventDefault();
              document.getElementById('export-csv-btn')?.click();
            }}
          >
            ⬇ Export Bookings CSV
          </a>
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 24, borderBottom: '1px solid var(--border)', overflowX: 'auto' }}>
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              style={{
                background: 'none', border: 'none', padding: '12px 18px', fontWeight: 600, fontSize: 14.5,
                color: tab === t ? 'var(--teal-600)' : 'var(--text-600)',
                borderBottom: tab === t ? '2.5px solid var(--teal-600)' : '2.5px solid transparent',
                whiteSpace: 'nowrap',
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === 'Bookings' && <BookingsTab />}
        {tab === 'Customers' && <CustomersTab />}
        {tab === 'Activity Log' && <ActivityTab />}
      </div>
    </section>
  );
}

function BookingsTab() {
  const [bookings, setBookings] = useState(null);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [filter, setFilter] = useState('ALL');

  const load = () => {
    api.get('/api/admin/bookings').then((res) => setBookings(res.data)).catch((err) => setError(getErrorMessage(err)));
  };

  useEffect(load, []);

  const updateStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      await api.patch(`/api/admin/bookings/${id}/status`, { status });
      load();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setUpdatingId(null);
    }
  };

  const exportCsv = async () => {
    try {
      const res = await api.get('/api/admin/bookings/export', { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'bookings.csv');
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const counts = bookings ? bookings.reduce((acc, b) => { acc[b.status] = (acc[b.status] || 0) + 1; return acc; }, {}) : {};
  const filteredBookings = bookings ? (filter === 'ALL' ? bookings : bookings.filter((b) => b.status === filter)) : null;

  return (
    <div>
      <button id="export-csv-btn" onClick={exportCsv} style={{ display: 'none' }}>export</button>
      {error && <div className="alert alert-error">{error}</div>}

      {/* Status filter chips */}
      {bookings && (
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 20 }}>
          <button
            onClick={() => setFilter('ALL')}
            style={{
              padding: '8px 16px', borderRadius: 999, fontSize: 13.5, fontWeight: 700, border: '1.5px solid',
              borderColor: filter === 'ALL' ? 'var(--navy-800)' : 'var(--border)',
              background: filter === 'ALL' ? 'var(--navy-800)' : 'var(--white)',
              color: filter === 'ALL' ? 'white' : 'var(--text-600)',
            }}
          >
            All ({bookings.length})
          </button>
          {STATUS_OPTIONS.map((s) => {
            const st = STATUS_STYLES[s];
            const active = filter === s;
            return (
              <button
                key={s}
                onClick={() => setFilter(s)}
                style={{
                  padding: '8px 16px', borderRadius: 999, fontSize: 13.5, fontWeight: 700, border: '1.5px solid',
                  borderColor: active ? st.color : st.border,
                  background: active ? st.color : st.bg,
                  color: active ? 'white' : st.color,
                }}
              >
                {st.icon} {st.label} ({counts[s] || 0})
              </button>
            );
          })}
        </div>
      )}

      {bookings === null && !error && (
        <div style={{ display: 'grid', gap: 10 }}>
          {[1, 2, 3].map((i) => <div key={i} className="skeleton" style={{ height: 90 }} />)}
        </div>
      )}

      {filteredBookings && filteredBookings.length === 0 && (
        <div className="card" style={{ padding: 40, textAlign: 'center', color: 'var(--text-400)' }}>No bookings in this category.</div>
      )}

      <div style={{ display: 'grid', gap: 14 }}>
        {filteredBookings && filteredBookings.map((b, i) => {
          const st = STATUS_STYLES[b.status] || STATUS_STYLES.PENDING;
          return (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
              className="card"
              style={{ padding: 20, borderLeft: `5px solid ${st.color}`, background: st.bg }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
                <div style={{ minWidth: 200 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4, flexWrap: 'wrap' }}>
                    <div style={{ fontWeight: 700, color: 'var(--navy-800)' }}>{b.name} · {b.mobile}</div>
                    <span style={{
                      fontSize: 11.5, fontWeight: 800, letterSpacing: '0.03em', textTransform: 'uppercase',
                      color: 'white', background: st.color, padding: '3px 10px', borderRadius: 999,
                    }}>
                      {st.icon} {st.label}
                    </span>
                  </div>
                  <div style={{ fontSize: 14, color: 'var(--text-600)' }}>{b.service} — Preferred: {b.preferredDate}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-400)', marginTop: 4 }}>
                    📍 {b.manualLocation || b.currentLocationAddress || 'Not provided'}
                  </div>
                  {b.message && <div style={{ fontSize: 13, color: 'var(--text-400)', marginTop: 4 }}>💬 {b.message}</div>}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'flex-end' }}>
                  {getDirectionsUrl(b) ? (
                    <a
                      href={getDirectionsUrl(b)}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-navy"
                      style={{ padding: '8px 16px', fontSize: 13.5, height: 'fit-content' }}
                    >
                      🧭 Get Directions
                    </a>
                  ) : null}
                  <select
                    value={b.status}
                    disabled={updatingId === b.id}
                    onChange={(e) => updateStatus(b.id, e.target.value)}
                    style={{
                      height: 'fit-content', padding: '8px 12px', borderRadius: 8, fontWeight: 700, fontSize: 13,
                      border: `1.5px solid ${st.color}`, color: st.color, background: 'white',
                    }}
                  >
                    {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{STATUS_STYLES[s].label}</option>)}
                  </select>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function CustomersTab() {
  const [customers, setCustomers] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/admin/customers').then((res) => setCustomers(res.data)).catch((err) => setError(getErrorMessage(err)));
  }, []);

  return (
    <div>
      {error && <div className="alert alert-error">{error}</div>}
      {customers === null && !error && <div className="skeleton" style={{ height: 200 }} />}
      {customers && (
        <div className="card" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ background: 'var(--bg)', textAlign: 'left' }}>
                {['Name', 'Email', 'Phone', 'Joined'].map((h) => (
                  <th key={h} style={{ padding: '12px 16px', fontWeight: 700, color: 'var(--navy-800)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {customers.map((c) => (
                <tr key={c.id} style={{ borderTop: '1px solid var(--border)' }}>
                  <td style={{ padding: '12px 16px' }}>{c.fullName}</td>
                  <td style={{ padding: '12px 16px' }}>{c.email}</td>
                  <td style={{ padding: '12px 16px' }}>{c.phone}</td>
                  <td style={{ padding: '12px 16px' }}>{new Date(c.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ActivityTab() {
  const [logs, setLogs] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/admin/activity-log').then((res) => setLogs(res.data)).catch((err) => setError(getErrorMessage(err)));
  }, []);

  return (
    <div>
      {error && <div className="alert alert-error">{error}</div>}
      {logs === null && !error && <div className="skeleton" style={{ height: 200 }} />}
      {logs && (
        <div style={{ display: 'grid', gap: 10 }}>
          {logs.map((l) => (
            <div key={l.id} className="card" style={{ padding: 16, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--navy-800)' }}>{l.action}</div>
                <div style={{ fontSize: 13, color: 'var(--text-600)' }}>{l.details}</div>
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-400)' }}>{l.performedBy} · {new Date(l.timestamp).toLocaleString()}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
