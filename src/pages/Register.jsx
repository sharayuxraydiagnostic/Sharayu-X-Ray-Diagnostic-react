import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import api, { getErrorMessage } from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';

const PASSWORD_RULE = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&+=!]).{8,}$/;

export default function Register() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const validate = () => {
    const e = {};
    if (!/^[a-zA-Z ]{2,100}$/.test(form.fullName.trim())) e.fullName = 'Only letters/spaces, minimum 2 characters.';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Please enter a valid email.';
    if (!/^[6-9]\d{9}$/.test(form.phone)) e.phone = 'Please enter a valid 10 digit mobile number.';
    if (!PASSWORD_RULE.test(form.password)) e.password = 'Must be at least 8 characters with 1 uppercase letter, 1 number and 1 special character (@#$%^&+=!).';
    if (form.confirmPassword !== form.password) e.confirmPassword = 'Passwords do not match.';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const v = validate();
    setErrors(v);
    setServerError('');
    if (Object.keys(v).length) return;

    setLoading(true);
    try {
      const res = await api.post('/api/auth/register', form);
      login(res.data);
      navigate('/dashboard');
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: 460 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="card" style={{ padding: 32 }}>
          <h2 style={{ textAlign: 'center', marginBottom: 6 }}>Create Account</h2>
          <p style={{ textAlign: 'center', marginBottom: 24 }}>Register to track your bookings and reports.</p>

          {serverError && <div className="alert alert-error">{serverError}</div>}

          <form onSubmit={handleSubmit}>
            <div className="field">
              <label>Full Name</label>
              <input type="text" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="e.g. Ramesh Patil" />
              {errors.fullName && <div className="error">{errors.fullName}</div>}
            </div>
            <div className="field">
              <label>Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
              {errors.email && <div className="error">{errors.email}</div>}
            </div>
            <div className="field">
              <label>Mobile Number</label>
              <input type="tel" maxLength={10} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, '') })} placeholder="10 digit mobile number" />
              {errors.phone && <div className="error">{errors.phone}</div>}
            </div>
            <div className="field">
              <label>Password</label>
              <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="••••••••" />
              {errors.password ? <div className="error">{errors.password}</div> : <div className="field-hint">At least 8 characters, 1 uppercase letter, 1 number, 1 special character.</div>}
            </div>
            <div className="field">
              <label>Confirm Password</label>
              <input type="password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} placeholder="••••••••" />
              {errors.confirmPassword && <div className="error">{errors.confirmPassword}</div>}
            </div>
            <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
              {loading ? <span className="spinner" /> : null}
              {loading ? 'Creating account…' : 'Register'}
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14 }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--teal-600)', fontWeight: 600 }}>Login here</Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
