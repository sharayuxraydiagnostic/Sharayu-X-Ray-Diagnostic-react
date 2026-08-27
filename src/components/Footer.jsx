import React from 'react';
import { Link } from 'react-router-dom';
import { LogoMark } from './Header.jsx';
import { PHONE_DISPLAY_PRIMARY, PHONE_PRIMARY, CONTACT_EMAIL, SERVICE_AREAS, WHATSAPP_LINK } from '../config.js';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy-900)', color: 'rgba(255,255,255,0.75)', paddingTop: 56 }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 36, paddingBottom: 40 }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <LogoMark size={36} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: 17, color: 'white' }}>Sharayu</div>
              <div style={{ fontSize: 10, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--teal-500)', fontWeight: 700 }}>X-Ray Diagnostic</div>
            </div>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 14 }}>Portable Diagnostics, Delivered With Care. Available 24/7 across Pune, PMC & PCMC .</p>
        </div>

        <div>
          <h4 style={{ color: 'white', fontSize: 15, marginBottom: 14 }}>Quick Links</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14 }}>
            <Link to="/">Home</Link>
            <Link to="/services">Services</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/login">Login</Link>
          </div>
        </div>

        <div>
          <h4 style={{ color: 'white', fontSize: 15, marginBottom: 14 }}>Contact Us</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14 }}>
            <a href={`tel:${PHONE_PRIMARY}`}>📞 {PHONE_DISPLAY_PRIMARY}</a>
            <a href={WHATSAPP_LINK} target="_blank" rel="noreferrer">💬 Chat on WhatsApp</a>
            <a href={`mailto:${CONTACT_EMAIL}`}>✉️ {CONTACT_EMAIL}</a>
          </div>
        </div>

        <div>
          <h4 style={{ color: 'white', fontSize: 15, marginBottom: 14 }}>Areas We Serve</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14 }}>
            {SERVICE_AREAS.map((a) => <span key={a}>{a}</span>)}
            <span>Available 24/7</span>
          </div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.12)', padding: '18px 0' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
          <span>© {new Date().getFullYear()} Sharayu X-Ray Diagnostic, Pune. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 18 }}>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
