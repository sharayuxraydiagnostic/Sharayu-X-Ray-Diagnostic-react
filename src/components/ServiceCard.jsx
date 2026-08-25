import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ICONS } from './Icons.jsx';
import { PHONE_PRIMARY } from '../config.js';

export default function ServiceCard({ service, index = 0 }) {
  const Icon = ICONS[service.icon];
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="card"
      style={{ padding: 28 }}
    >
      <div style={{
        width: 54, height: 54, borderRadius: 14, background: 'var(--teal-100)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18,
      }}>
        <Icon size={26} />
      </div>
      <h3 style={{ fontSize: 19, marginBottom: 8 }}>{service.name}</h3>
      <p style={{ fontSize: 14.5, marginBottom: 18 }}>{service.short}</p>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        <a href={`tel:${PHONE_PRIMARY}`} className="btn btn-primary" style={{ padding: '10px 18px', fontSize: 14 }}>Call Now</a>
        <Link to="/services" className="btn btn-outline" style={{ padding: '10px 18px', fontSize: 14, color: 'var(--navy-800)', border: '1.5px solid var(--border)' }}>Learn More</Link>
      </div>
    </motion.div>
  );
}
