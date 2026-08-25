import React from 'react';
import { CONTACT_EMAIL } from '../config.js';

export default function PrivacyPolicy() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <h1 style={{ fontSize: 30, marginBottom: 20 }}>Privacy Policy</h1>
        <p style={{ marginBottom: 16 }}>Last updated: {new Date().toLocaleDateString()}</p>

        <div style={{ display: 'grid', gap: 20 }}>
          <div>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Information We Collect</h3>
            <p>When you book a service or create an account, we collect your name, mobile number, email address, and the location you provide for the home visit.</p>
          </div>
          <div>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>How We Use Your Information</h3>
            <p>We use this information to schedule and deliver diagnostic services at your home, to contact you regarding your booking, and to send OTPs for account security.</p>
          </div>
          <div>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Reports</h3>
            <p>Diagnostic reports are not stored on this website. Reports are shared directly with you by our admin team via WhatsApp.</p>
          </div>
          <div>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Data Security</h3>
            <p>Passwords are stored using industry-standard encryption. Access to admin data is restricted and logged.</p>
          </div>
          <div>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Contact Us</h3>
            <p>For any privacy-related questions, email us at {CONTACT_EMAIL}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
