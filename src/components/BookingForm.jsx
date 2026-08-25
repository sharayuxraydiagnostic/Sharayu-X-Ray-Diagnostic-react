import React, { useState } from 'react';
import { motion } from 'framer-motion';
import api, { getErrorMessage } from '../api/axios.js';
import LocationPicker from './LocationPicker.jsx';
import { SERVICES } from '../config.js';

const todayStr = () => new Date().toISOString().split('T')[0];

export default function BookingForm() {
  const [form, setForm] = useState({
    name: '', mobile: '', service: '', preferredDate: todayStr(), message: '',
    currentLocationLat: null, currentLocationLng: null, currentLocationAddress: '', manualLocation: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'success'|'error', text }

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Please enter your full name.';
    if (!/^[6-9]\d{9}$/.test(form.mobile)) e.mobile = 'Please enter a valid 10 digit mobile number.';
    if (!form.service) e.service = 'Please select a service.';
    if (!form.preferredDate || form.preferredDate < todayStr()) e.preferredDate = 'Please choose today or a future date.';
    const hasCurrent = !!form.currentLocationLat;
    const hasManual = !!form.manualLocation.trim();
    if (!hasCurrent && !hasManual) e.location = 'Please share your current location or enter it manually.';
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    setStatus(null);
    try {
      await api.post('/api/public/bookings', form);
      setStatus({ type: 'success', text: 'Thank you! Your request has been received. Our team will contact you shortly.' });
      setForm({
        name: '', mobile: '', service: '', preferredDate: todayStr(), message: '',
        currentLocationLat: null, currentLocationLng: null, currentLocationAddress: '', manualLocation: '',
      });
    } catch (err) {
      setStatus({ type: 'error', text: getErrorMessage(err) });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      className="card"
      style={{ padding: 28 }}
    >
      <h3 style={{ marginBottom: 4 }}>Book a Service / Enquiry</h3>
      <p style={{ marginBottom: 20, fontSize: 14 }}>Fill the form and our team will call you shortly — or call/WhatsApp us directly.</p>

      {status && (
        <div className={status.type === 'success' ? 'alert alert-success' : 'alert alert-error'}>
          {status.text}
        </div>
      )}

      <div className="field">
        <label>Full Name *</label>
        <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Ramesh Patil" />
        {errors.name && <div className="error">{errors.name}</div>}
      </div>

      <div className="field">
        <label>Mobile Number *</label>
        <input type="tel" value={form.mobile} maxLength={10} onChange={(e) => setForm({ ...form, mobile: e.target.value.replace(/\D/g, '') })} placeholder="10 digit mobile number" />
        {errors.mobile && <div className="error">{errors.mobile}</div>}
      </div>

      <div className="field">
        <label>Service *</label>
        <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}>
          <option value="">Select a service</option>
          {SERVICES.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
        </select>
        {errors.service && <div className="error">{errors.service}</div>}
      </div>

      <LocationPicker value={form} onChange={setForm} error={errors.location} />

      <div className="field">
        <label>Preferred Date *</label>
        <input type="date" min={todayStr()} value={form.preferredDate} onChange={(e) => setForm({ ...form, preferredDate: e.target.value })} />
        {errors.preferredDate && <div className="error">{errors.preferredDate}</div>}
      </div>

      <div className="field">
        <label>Message (optional)</label>
        <textarea rows={3} maxLength={1000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Any additional information..." />
      </div>

      <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
        {submitting ? <span className="spinner" /> : null}
        {submitting ? 'Submitting…' : 'Submit Request'}
      </button>
    </motion.form>
  );
}
