import React from 'react';

const icons = {
  general: (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="8" width="8" height="32" rx="4" fill="#1a6fb5"/>
      <rect x="8" y="20" width="32" height="8" rx="4" fill="#1a6fb5"/>
    </svg>
  ),
  dental: (
    <svg viewBox="0 0 48 48" fill="none">
      <path d="M16 8c-4 0-8 3-8 8 0 3 1 6 2 9l2 14c.5 2 2 3 3 1l2-6c.5-2 2-3 3-3s2.5 1 3 3l2 6c1 2 2.5 1 3-1l2-14c1-3 2-6 2-9 0-5-4-8-8-8-2 0-3.5 1-4 1.5C19.5 9 18 8 16 8z" fill="#00c2a8" stroke="#00c2a8" strokeWidth="1"/>
    </svg>
  ),
  skin: (
    <svg viewBox="0 0 48 48" fill="none">
      <ellipse cx="24" cy="24" rx="14" ry="18" fill="none" stroke="#7c3aed" strokeWidth="3"/>
      <path d="M18 18 Q24 12 30 18" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      <circle cx="20" cy="26" r="2" fill="#7c3aed"/>
      <circle cx="28" cy="26" r="2" fill="#7c3aed"/>
      <path d="M20 32 Q24 36 28 32" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
    </svg>
  ),
  emergency: (
    <svg viewBox="0 0 48 48" fill="none">
      <path d="M24 6L4 40h40L24 6z" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinejoin="round"/>
      <path d="M24 20v8M24 32v3" stroke="#ef4444" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  ),
  heart: (
    <svg viewBox="0 0 48 48" fill="none">
      <path d="M24 38S8 28 8 18a8 8 0 0116-2.4A8 8 0 0140 18c0 10-16 20-16 20z" fill="none" stroke="#e11d48" strokeWidth="3" strokeLinejoin="round"/>
      <path d="M14 22h4l3-5 4 10 3-7h4" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  child: (
    <svg viewBox="0 0 48 48" fill="none">
      <circle cx="24" cy="12" r="7" fill="none" stroke="#f97316" strokeWidth="3"/>
      <path d="M12 40v-8a12 12 0 0124 0v8" fill="none" stroke="#f97316" strokeWidth="3" strokeLinecap="round"/>
      <path d="M18 28l-4 4M30 28l4 4" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  ),
  bone: (
    <svg viewBox="0 0 48 48" fill="none">
      <circle cx="12" cy="12" r="5" fill="none" stroke="#0891b2" strokeWidth="3"/>
      <circle cx="36" cy="36" r="5" fill="none" stroke="#0891b2" strokeWidth="3"/>
      <line x1="16" y1="16" x2="32" y2="32" stroke="#0891b2" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="36" cy="12" r="5" fill="none" stroke="#0891b2" strokeWidth="3"/>
      <circle cx="12" cy="36" r="5" fill="none" stroke="#0891b2" strokeWidth="3"/>
      <line x1="16" y1="32" x2="32" y2="16" stroke="#0891b2" strokeWidth="4" strokeLinecap="round"/>
    </svg>
  ),
  lab: (
    <svg viewBox="0 0 48 48" fill="none">
      <path d="M18 8v16L8 38a3 3 0 003 4h26a3 3 0 003-4L30 24V8" fill="none" stroke="#059669" strokeWidth="3" strokeLinejoin="round"/>
      <line x1="16" y1="8" x2="32" y2="8" stroke="#059669" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="18" cy="34" r="2" fill="#059669"/>
      <circle cx="26" cy="30" r="2" fill="#059669"/>
      <circle cx="32" cy="36" r="2" fill="#059669"/>
    </svg>
  ),
};

export default function ServiceIcon({ type }) {
  return (
    <div className="service-svg-icon">
      {icons[type] || icons.general}
    </div>
  );
}
