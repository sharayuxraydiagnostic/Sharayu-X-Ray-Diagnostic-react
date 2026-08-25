import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import api, { getErrorMessage } from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';

const statusColor = { PENDING: '#B8860B', CONFIRMED: '#0F4C81', COMPLETED: '#1F9D55', CANCELLED: '#D64545' };

export default function UserDashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/user/bookings')
      .then((res) => setBookings(res.data))
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  return (
    <section className="section">
      <div className="container">
        <div style={{ marginBottom: 30 }}>
          <span className="eyebrow">My Account</span>
          <h1 style={{ fontSize: 28 }}>Welcome, {user?.fullName?.split(' ')[0]} 👋</h1>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="card" style={{ padding: 24, marginBottom: 30 }}>
          <h3 style={{ marginBottom: 14 }}>Your Bookings & Reports History</h3>
          <p style={{ marginBottom: 18, fontSize: 14 }}>Reports are not uploaded on the website — Admin will send them to your WhatsApp.</p>

          {bookings === null && !error && (
            <div style={{ display: 'grid', gap: 10 }}>
              {[1, 2, 3].map((i) => <div key={i} className="skeleton" style={{ height: 60 }} />)}
            </div>
          )}

          {bookings && bookings.length === 0 && (
            <div style={{ textAlign: 'center', padding: '30px 0', color: 'var(--text-400)' }}>
              No bookings yet. Make your first booking from the Home page!
            </div>
          )}

          {bookings && bookings.length > 0 && (
            <div style={{ display: 'grid', gap: 12 }}>
              {bookings.map((b, i) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                  style={{ border: '1px solid var(--border)', borderRadius: 12, padding: 16, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}
                >
                  <div>
                    <div style={{ fontWeight: 700, color: 'var(--navy-800)' }}>{b.service}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-600)' }}>Preferred Date: {b.preferredDate}</div>
                    <div style={{ fontSize: 13, color: 'var(--text-400)' }}>Requested on {new Date(b.createdAt).toLocaleDateString()}</div>
                  </div>
                  <span style={{ alignSelf: 'center', fontSize: 12.5, fontWeight: 700, color: statusColor[b.status], background: '#F1F5F7', padding: '6px 14px', borderRadius: 999, height: 'fit-content' }}>
                    {b.status}
                  </span>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
