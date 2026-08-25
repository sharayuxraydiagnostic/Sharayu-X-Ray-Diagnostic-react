import React from 'react';
import { CONTACT_EMAIL } from '../config.js';

export default function Terms() {
  return (
    <section className="section">
      <div className="container" style={{ maxWidth: 760 }}>
        <h1 style={{ fontSize: 30, marginBottom: 20 }}>Terms & Conditions</h1>
        <p style={{ marginBottom: 16 }}>Last updated: {new Date().toLocaleDateString()}</p>

        <div style={{ display: 'grid', gap: 20 }}>
          <div>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Service Bookings</h3>
            <p>Bookings made through this website or by phone are confirmed by our team via a follow-up call. Preferred dates are subject to technician availability.</p>
          </div>
          <div>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Accuracy of Information</h3>
            <p>You are responsible for providing accurate name, contact number, and location details so our team can reach you for the home visit.</p>
          </div>
          <div>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Payments</h3>
            <p>Payment terms will be communicated directly by our team at the time of service. This website does not process online payments.</p>
          </div>
          <div>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Account Responsibility</h3>
            <p>You are responsible for keeping your account password confidential. Contact us immediately if you suspect unauthorized access.</p>
          </div>
          <div>
            <h3 style={{ fontSize: 18, marginBottom: 8 }}>Contact</h3>
            <p>For any questions about these terms, email us at {CONTACT_EMAIL}.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
