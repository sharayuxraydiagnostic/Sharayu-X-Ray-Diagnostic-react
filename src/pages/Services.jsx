import React from 'react';
import { motion } from 'framer-motion';
import { ICONS } from '../components/Icons.jsx';
import { PHONE_PRIMARY, PHONE_DISPLAY_PRIMARY, SERVICES } from '../config.js';

export default function Services() {
  return (
    <div>
      <section style={{ background: 'var(--navy-800)', color: 'white', padding: '54px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow" style={{ background: 'rgba(20,184,170,0.18)', color: 'var(--teal-500)' }}>Our Services</span>
          <h1 style={{ color: 'white', fontSize: 'clamp(26px, 4vw, 38px)' }}>Diagnostic Care, At Your Home</h1>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ display: 'grid', gap: 26 }}>
          {SERVICES.map((s, i) => {
            const Icon = ICONS[s.icon];
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="card"
                style={{ padding: 30, display: 'grid', gridTemplateColumns: '64px 1fr auto', gap: 20, alignItems: 'center' }}
                id="service-row"
              >
                <div style={{ width: 60, height: 60, borderRadius: 16, background: 'var(--teal-100)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={28} />
                </div>
                <div>
                  <h3 style={{ marginBottom: 8 }}>{s.name}</h3>
                  <p>{s.description}</p>
                </div>
                <a href={`tel:${PHONE_PRIMARY}`} className="btn btn-primary" style={{ whiteSpace: 'nowrap' }} id="service-call-btn">Call {PHONE_DISPLAY_PRIMARY}</a>
              </motion.div>
            );
          })}
        </div>
      </section>

      <style>{`
        @media (max-width: 720px) {
          #service-row { grid-template-columns: 1fr !important; text-align: center; justify-items: center; }
          #service-call-btn { width: 100%; max-width: 320px; white-space: normal; }
        }
      `}</style>
    </div>
  );
}
