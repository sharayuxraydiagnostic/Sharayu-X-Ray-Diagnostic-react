import React from 'react';

export function XrayIcon({ size = 28, color = 'var(--teal-600)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="16" rx="2" stroke={color} strokeWidth="1.6" />
      <path d="M7 8h10M7 12h10M7 16h6" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function EcgIcon({ size = 28, color = 'var(--teal-600)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M2 12h4l2 6 4-16 2 10h8" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BloodIcon({ size = 28, color = 'var(--teal-600)' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 3c3 4.5 6 8 6 11.5A6 6 0 1 1 6 14.5C6 11 9 7.5 12 3Z" stroke={color} strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export const ICONS = { xray: XrayIcon, ecg: EcgIcon, blood: BloodIcon };
