import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PHONE_PRIMARY, WHATSAPP_LINK } from '../config.js';

export default function FloatingCallButton() {
  const [open, setOpen] = useState(false);

  return (
    <div style={{ position: 'fixed', bottom: 22, right: 22, zIndex: 300, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12 }}>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
          >
            <a href={`tel:${PHONE_PRIMARY}`} className="btn btn-navy" style={{ boxShadow: 'var(--shadow-lg)' }}>
              📞 Call Now
            </a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer" className="btn" style={{ background: '#25D366', color: 'white', boxShadow: 'var(--shadow-lg)' }}>
              💬 WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileTap={{ scale: 0.92 }}
        aria-label="Contact options"
        style={{
          width: 58, height: 58, borderRadius: '50%', border: 'none',
          background: 'var(--teal-500)', color: 'white', fontSize: 24,
          boxShadow: 'var(--shadow-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}
      >
        {open ? '✕' : '📞'}
      </motion.button>
    </div>
  );
}
