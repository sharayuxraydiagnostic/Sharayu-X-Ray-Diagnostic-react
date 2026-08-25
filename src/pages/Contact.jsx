import React from 'react';
import { motion } from 'framer-motion';
import BookingForm from '../components/BookingForm.jsx';
import { PHONE_PRIMARY, PHONE_DISPLAY_PRIMARY, CONTACT_EMAIL, WHATSAPP_LINK, SERVICE_AREAS } from '../config.js';

const cards = [
  { icon: '📞', label: 'Call Us', lines: [PHONE_DISPLAY_PRIMARY], href: `tel:${PHONE_PRIMARY}` },
  { icon: '💬', label: 'WhatsApp', lines: ['Chat with us anytime'], href: WHATSAPP_LINK },
  { icon: '✉️', label: 'Email', lines: [CONTACT_EMAIL], href: `mailto:${CONTACT_EMAIL}` },
  { icon: '🕐', label: 'Working Hours', lines: ['Available 24/7'], href: null },
];

export default function Contact() {
  return (
    <div>
      <section style={{ background: 'var(--navy-800)', color: 'white', padding: '54px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow" style={{ background: 'rgba(20,184,170,0.18)', color: 'var(--teal-500)' }}>Get In Touch</span>
          <h1 style={{ color: 'white', fontSize: 'clamp(26px, 4vw, 38px)' }}>We're Just a Call Away</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18, marginBottom: 50 }}>
            {cards.map((c, i) => (
              <motion.div
                key={c.label}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="card" style={{ padding: 24, textAlign: 'center' }}
              >
                <div style={{ fontSize: 28, marginBottom: 10 }}>{c.icon}</div>
                <div style={{ fontWeight: 700, marginBottom: 6, color: 'var(--navy-800)' }}>{c.label}</div>
                {c.lines.map((l) => <div key={l} style={{ fontSize: 14, color: 'var(--text-600)' }}>{l}</div>)}
                {c.href && <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="btn btn-primary" style={{ marginTop: 14, padding: '8px 18px', fontSize: 13.5 }}>Open</a>}
              </motion.div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }} id="contact-grid">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <h2 style={{ fontSize: 26, marginBottom: 16 }}>Service Areas</h2>
              <p style={{ marginBottom: 18 }}>We provide services across the following areas, 24/7:</p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {SERVICE_AREAS.map((a) => (
                  <span key={a} style={{ background: 'var(--teal-100)', color: 'var(--teal-600)', padding: '8px 16px', borderRadius: 999, fontSize: 14, fontWeight: 600 }}>{a}</span>
                ))}
              </div>
              <div className="card" style={{ marginTop: 28, padding: 22, background: 'var(--navy-800)', color: 'white' }}>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>🚨 Emergency?</div>
                <p style={{ color: 'rgba(255,255,255,0.75)', marginBottom: 14 }}>If you need urgent assistance, call us directly — we're available 24 hours a day.</p>
                <a href={`tel:${PHONE_PRIMARY}`} className="btn btn-primary btn-block">Call Immediately</a>
              </div>
            </motion.div>
            <BookingForm />
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 860px) {
          #contact-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
