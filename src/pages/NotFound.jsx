import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <section style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="container">
        <div style={{ fontSize: 72, fontWeight: 800, color: 'var(--teal-500)', fontFamily: 'var(--font-display)' }}>404</div>
        <h1 style={{ fontSize: 24, marginBottom: 10 }}>This page couldn't be found</h1>
        <p style={{ marginBottom: 24 }}>The page you're looking for doesn't exist or has been moved.</p>
        <Link to="/" className="btn btn-primary">← Back to Home</Link>
      </motion.div>
    </section>
  );
}
