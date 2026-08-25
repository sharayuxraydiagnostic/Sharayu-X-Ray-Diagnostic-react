import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard.jsx';
import BookingForm from '../components/BookingForm.jsx';
import heroImage from '../assets/hero-xray-technician.png';
import { PHONE_PRIMARY, PHONE_DISPLAY_PRIMARY, SERVICES, SERVICE_AREAS, TAGLINE } from '../config.js';

export default function Home() {
  return (
    <div>
      {/* HERO */}
      <section style={{
        background: 'linear-gradient(160deg, var(--navy-900) 0%, var(--navy-800) 55%, var(--blue-700) 100%)',
        color: 'white', padding: '56px 0 70px', position: 'relative', overflow: 'hidden',
      }}>
        <motion.div
          aria-hidden
          animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ position: 'absolute', top: -120, right: -120, width: 340, height: 340, borderRadius: '50%', background: 'radial-gradient(circle, rgba(20,184,170,0.35), transparent 70%)', pointerEvents: 'none' }}
        />
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 44, alignItems: 'center' }} id="hero-grid">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            id="hero-text"
          >
            <motion.span
              initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
              className="eyebrow" style={{ background: 'rgba(20,184,170,0.18)', color: 'var(--teal-500)' }}
            >
              Available 24/7 · Pune, PCMC & PMC
            </motion.span>
            <h1 style={{ color: 'white', fontSize: 'clamp(28px, 5.5vw, 46px)', marginBottom: 16 }}>
              Diagnostic Tests, <span style={{ color: 'var(--teal-500)' }}>Delivered To Your Door.</span>
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: 16.5, marginBottom: 26, maxWidth: 460 }}>
              {TAGLINE}. Portable X-Ray, ECG and Blood Test collection — no travel needed, especially for elderly or bedridden patients.
            </p>
            <div id="hero-cta" style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <motion.a whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} href={`tel:${PHONE_PRIMARY}`} className="btn btn-primary">
                📞 Call {PHONE_DISPLAY_PRIMARY}
              </motion.a>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                <Link to="/services" className="btn btn-outline">View Services</Link>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            style={{ position: 'relative' }}
            id="hero-image-wrap"
          >
            <div style={{
              borderRadius: 26, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.14)',
              boxShadow: '0 30px 70px rgba(0,0,0,0.35)', position: 'relative',
            }}>
              <img
                src={heroImage}
                alt="Sharayu X-Ray technician performing a portable X-Ray procedure"
                style={{ width: '100%', display: 'block', objectFit: 'cover', aspectRatio: '4 / 3' }}
              />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(8,28,46,0.55) 0%, transparent 40%)' }} />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              whileHover={{ y: -4 }}
              style={{
                position: 'absolute', left: 18, right: 18, bottom: -26,
                background: 'var(--white)', borderRadius: 18, padding: '16px 20px',
                boxShadow: 'var(--shadow-lg)', display: 'flex', alignItems: 'center', gap: 14,
              }}
              id="hero-badge"
            >
              <div style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--teal-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <span style={{ fontSize: 20 }}>🚨</span>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, color: 'var(--navy-800)', fontSize: 14 }}>Need an X-Ray Now?</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-600)' }}>Call us — available 24/7</div>
              </div>
              <a href={`tel:${PHONE_PRIMARY}`} className="btn btn-primary" style={{ padding: '9px 16px', fontSize: 13, whiteSpace: 'nowrap' }}>Call</a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section style={{ background: 'var(--white)', borderBottom: '1px solid var(--border)' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '28px 40px', padding: '46px 0 24px' }}>
          {[
            ['🏠', 'At-Home Service'],
            ['🕐', '24/7 Availability'],
            ['💬', 'Reports via WhatsApp'],
            ['📍', 'Pune, PCMC & PMC'],
          ].map(([icon, text], i) => (
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
              style={{ display: 'flex', alignItems: 'center', gap: 10 }}
            >
              <span style={{ fontSize: 22 }}>{icon}</span>
              <span style={{ fontWeight: 600, fontSize: 14.5, color: 'var(--navy-800)' }}>{text}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 40px' }}>
            <span className="eyebrow">Our Services</span>
            <h2 style={{ fontSize: 'clamp(24px, 4vw, 34px)', marginBottom: 12 }}>Everything You Need, At Home</h2>
            <p>Trusted diagnostic services at home — on time, and with care.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 22 }}>
            {SERVICES.map((s, i) => <ServiceCard key={s.id} service={s} index={i} />)}
          </div>
        </div>
      </section>

      {/* AREAS */}
      <section className="section" style={{ background: 'var(--white)' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, alignItems: 'center' }} id="areas-grid">
          <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <span className="eyebrow">Areas We Serve</span>
            <h2 style={{ fontSize: 28, marginBottom: 14 }}>Covering All of Pune & PCMC</h2>
            <p style={{ marginBottom: 20 }}>We serve all areas across Pune and Pimpri-Chinchwad, 24 hours a day.</p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {SERVICE_AREAS.map((a) => (
                <span key={a} style={{ background: 'var(--teal-100)', color: 'var(--teal-600)', padding: '8px 16px', borderRadius: 999, fontSize: 14, fontWeight: 600 }}>{a}</span>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
            className="card" style={{ padding: 28, background: 'var(--bg)' }}
          >
            <h3 style={{ marginBottom: 10 }}>Why Sharayu?</h3>
            <ul style={{ paddingLeft: 18, display: 'grid', gap: 10, color: 'var(--text-600)', fontSize: 15 }}>
              <li>Portable, fully digital equipment brought to your home</li>
              <li>Trained, experienced technicians</li>
              <li>Reports shared directly via WhatsApp</li>
              <li>Available 24/7, including emergencies</li>
            </ul>
          </motion.div>
        </div>
      </section>

      {/* BOOKING FORM */}
      <section className="section">
        <div className="container" style={{ maxWidth: 640 }}>
          <div style={{ textAlign: 'center', marginBottom: 30 }}>
            <span className="eyebrow">Book Now</span>
            <h2 style={{ fontSize: 28 }}>Request a Home Visit</h2>
          </div>
          <BookingForm />
        </div>
      </section>

      <style>{`
        @media (max-width: 860px) {
          #hero-grid, #areas-grid { grid-template-columns: 1fr !important; }
          #hero-image-wrap { order: -1; margin-bottom: 46px; }
          #hero-text { text-align: center; }
          #hero-text > div { justify-content: center; }
          #hero-badge { left: 12px; right: 12px; padding: 14px 16px; }
        }
        @media (max-width: 480px) {
          #hero-cta { flex-direction: column; align-items: stretch; }
          #hero-cta > * { width: 100%; }
          #hero-cta a { width: 100%; text-align: center; display: inline-flex; }
        }
      `}</style>
    </div>
  );
}
