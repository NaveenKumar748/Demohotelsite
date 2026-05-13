import React, { useState, useEffect } from 'react';
import './Contact.css';

const contactItems = [
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0116 0z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    color: '#1a6fb5',
    bg: '#e8f2fc',
    title: 'Our Address',
    lines: ['42, Anna Salai, Nungambakkam', 'Chennai – 600 006, Tamil Nadu']
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.64A2 2 0 012 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.12 6.12l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
      </svg>
    ),
    color: '#00a890',
    bg: '#e0f7f4',
    title: 'Phone Numbers',
    lines: ['+91 63858 55434']
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="3"/>
        <polyline points="22,6 12,13 2,6"/>
      </svg>
    ),
    color: '#7c3aed',
    bg: '#f0ebff',
    title: 'Email',
    lines: ['care@democlinic.com', 'appointments@democlinic.com']
  },
  {
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12,6 12,12 16,14"/>
      </svg>
    ),
    color: '#d97706',
    bg: '#fef3c7',
    title: 'Working Hours',
    lines: ['Mon–Fri: 8 AM – 9 PM', 'Sat: 8 AM – 7 PM | Sun: 9 AM – 2 PM']
  },
];

const hospitalImages = [
  {
    src: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=900&q=85',
    alt: 'Modern hospital building exterior',
    caption: 'Our Clinic'
  },
  {
    src: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=500&q=80',
    alt: 'Clinic reception and waiting area',
    caption: 'Reception'
  },
  {
    src: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=500&q=80',
    alt: 'Modern consultation room',
    caption: 'Consultation Room'
  },
];

const transportItems = [
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="14" rx="3"/>
        <path d="M3 9h18M9 21l3-4 3 4M7 17v4M17 17v4"/>
      </svg>
    ),
    color: '#1a6fb5',
    bg: '#e8f2fc',
    label: 'Metro',
    detail: 'Nungambakkam Station — 200m walk'
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="1" y="6" width="22" height="12" rx="3"/>
        <path d="M1 12h22M5 18v2M19 18v2"/>
        <circle cx="6" cy="18" r="1.5" fill="currentColor" stroke="none"/>
        <circle cx="18" cy="18" r="1.5" fill="currentColor" stroke="none"/>
      </svg>
    ),
    color: '#059669',
    bg: '#d1fae5',
    label: 'Bus',
    detail: 'Routes 5, 5C, 27D stop nearby'
  },
  {
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="3"/>
        <path d="M9 12h2.5a2 2 0 000-4H9v8M9 10v4" strokeWidth="1.6"/>
      </svg>
    ),
    color: '#d97706',
    bg: '#fef3c7',
    label: 'Parking',
    detail: 'Free parking for 50 vehicles'
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 6000);
    setForm({ name: '', phone: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">

      <section className="page-hero">
        <div className="container">
          <div className="section-label" style={{ color: '#7dd3fc', justifyContent: 'center' }}>Get In Touch</div>
          <h1>Contact Us</h1>
          <p>We're here to help. Reach out anytime and we'll respond as quickly as possible.</p>
        </div>
      </section>

      {/* Hospital Image Gallery */}
      <section className="clinic-gallery-section">
        <div className="container">
          <div className="clinic-gallery">
            <div className="gallery-main">
              <img src={hospitalImages[0].src} alt={hospitalImages[0].alt} />
              <span className="gallery-caption">{hospitalImages[0].caption}</span>
            </div>
            <div className="gallery-side">
              {hospitalImages.slice(1).map((img, i) => (
                <div className="gallery-side-item" key={i}>
                  <img src={img.src} alt={img.alt} />
                  <span className="gallery-caption">{img.caption}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="section" style={{ paddingTop: '64px', paddingBottom: '48px' }}>
        <div className="container">
          <div className="contact-info-row">
            {contactItems.map((info, i) => (
              <div key={i} className="contact-info-card card fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="cic-icon" style={{ background: info.bg, color: info.color }}>
                  {info.icon}
                </div>
                <h4>{info.title}</h4>
                {info.lines.map((l, j) => <p key={j}>{l}</p>)}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="contact-layout">

            <div className="contact-form-wrap card">
              <h3 className="section-title" style={{ fontSize: '1.6rem', marginBottom: 8 }}>Send Us a Message</h3>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 32, fontSize: 15 }}>
                Fill in the form and our team will get back to you within 2 business hours.
              </p>
              {sent && (
                <div className="contact-success">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
                    <circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-5"/>
                  </svg>
                  Thank you! Your message has been sent. We'll be in touch soon.
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Your Name *</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Full name" required />
                  </div>
                  <div className="form-group">
                    <label>Phone Number</label>
                    <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="Mobile number" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" required />
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange}>
                    <option value="">— Select subject —</option>
                    <option>General Enquiry</option>
                    <option>Appointment Query</option>
                    <option>Medical Records</option>
                    <option>Insurance &amp; Billing</option>
                    <option>Feedback</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Your Message *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} placeholder="How can we help you?" required />
                </div>
                <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: 16 }}>
                  Send Message
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
                  </svg>
                </button>
              </form>
            </div>

            <div className="map-wrap">
              <h3 className="section-title" style={{ fontSize: '1.4rem', marginBottom: 20 }}>Find Us on the Map</h3>
              <div className="map-container">
                <iframe
                  title="Democlinic Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.6073892699595!2d80.24133687453737!3d13.05757998725918!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265847960f2f3%3A0x3bfea6bca4d8c7b0!2sAnna%20Salai%2C%20Nungambakkam%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                  width="100%"
                  height="400"
                  style={{ border: 0, borderRadius: 'var(--radius-md)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="directions-card">
                <h4>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 8, verticalAlign: 'middle' }}>
                    <polygon points="3,11 22,2 13,21 11,13 3,11"/>
                  </svg>
                  Getting Here
                </h4>
                <ul>
                  {transportItems.map((t, i) => (
                    <li key={i} className="transport-item">
                      <span className="transport-icon" style={{ background: t.bg, color: t.color }}>
                        {t.icon}
                      </span>
                      <span><strong>{t.label}:</strong> {t.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
