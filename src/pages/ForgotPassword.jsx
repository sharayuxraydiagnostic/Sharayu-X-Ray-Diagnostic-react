import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import api, { getErrorMessage } from '../api/axios.js';

const PASSWORD_RULE = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&+=!]).{8,}$/;

export default function ForgotPassword() {
  const [step, setStep] = useState(1); // 1: email, 2: otp + new password
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const requestOtp = async (ev) => {
    ev.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setErrors({ email: 'Please enter a valid email.' });
      return;
    }
    setErrors({});
    setServerError('');
    setLoading(true);
    try {
      await api.post('/api/auth/forgot-password', { email });
      setSuccessMsg('An OTP has been sent to your email. Please check your inbox (also check Spam folder).');
      setStep(2);
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (ev) => {
    ev.preventDefault();
    const e = {};
    if (!/^\d{6}$/.test(otp)) e.otp = 'OTP must be 6 digits.';
    if (!PASSWORD_RULE.test(newPassword)) e.newPassword = 'Must be at least 8 characters with 1 uppercase letter, 1 number and 1 special character.';
    setErrors(e);
    if (Object.keys(e).length) return;

    setServerError('');
    setLoading(true);
    try {
      await api.post('/api/auth/reset-password', { email, otp, newPassword });
      setSuccessMsg('Password successfully changed! Please login now.');
      setTimeout(() => navigate('/login'), 1800);
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: 440 }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }} className="card" style={{ padding: 32 }}>
          <h2 style={{ textAlign: 'center', marginBottom: 6 }}>Forgot Password</h2>
          <p style={{ textAlign: 'center', marginBottom: 24 }}>
            {step === 1 ? 'Enter your registered email, we will send you an OTP.' : 'Enter the OTP sent to your email and your new password.'}
          </p>

          {serverError && <div className="alert alert-error">{serverError}</div>}
          {successMsg && <div className="alert alert-success">{successMsg}</div>}

          {step === 1 ? (
            <form onSubmit={requestOtp}>
              <div className="field">
                <label>Registered Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
                {errors.email && <div className="error">{errors.email}</div>}
              </div>
              <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                {loading ? <span className="spinner" /> : null}
                {loading ? 'Sending OTP…' : 'Send OTP'}
              </button>
            </form>
          ) : (
            <form onSubmit={resetPassword}>
              <div className="field">
                <label>OTP (6 digits)</label>
                <input type="text" maxLength={6} value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} placeholder="123456" />
                {errors.otp && <div className="error">{errors.otp}</div>}
              </div>
              <div className="field">
                <label>New Password</label>
                <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="••••••••" />
                {errors.newPassword ? <div className="error">{errors.newPassword}</div> : <div className="field-hint">At least 8 characters, 1 uppercase letter, 1 number, 1 special character.</div>}
              </div>
              <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                {loading ? <span className="spinner" /> : null}
                {loading ? 'Resetting…' : 'Reset Password'}
              </button>
              <button type="button" onClick={() => setStep(1)} style={{ background: 'none', border: 'none', marginTop: 14, fontSize: 13.5, color: 'var(--text-600)', width: '100%', textAlign: 'center' }}>
                ← Want to use a different email?
              </button>
            </form>
          )}

          <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14 }}>
            <Link to="/login" style={{ color: 'var(--teal-600)', fontWeight: 600 }}>← Back to Login</Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
