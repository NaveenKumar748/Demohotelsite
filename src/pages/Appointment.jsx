import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { doctors } from '../data/doctors';
import './Appointment.css';

const initialForm = {
  name: '', phone: '', email: '',
  doctor: '', date: '', time: '',
  reason: '', insurance: ''
};

const IconPin = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0116 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);
const IconClock = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/>
  </svg>
);
const IconAlert = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
  </svg>
);
const IconBag = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);
const IconCheck = () => (
  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><path d="M8 12l3 3 5-5"/>
  </svg>
);
const IconPhone = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{display:'inline',verticalAlign:'middle',marginRight:5}}>
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.64A2 2 0 012 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.12 6.12l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>
  </svg>
);

export default function Appointment() {
  const location = useLocation();
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    window.scrollTo(0, 0);
    if (location.state?.doctor) {
      setForm(f => ({ ...f, doctor: location.state.doctor }));
    }
  }, [location.state]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Full name is required';
    if (!form.phone.match(/^[6-9]\d{9}$/)) e.phone = 'Enter a valid 10-digit mobile number';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Enter a valid email address';
    if (!form.doctor) e.doctor = 'Please select a doctor';
    if (!form.date) e.date = 'Please select a date';
    if (!form.time) e.time = 'Please select a time slot';
    return e;
  };

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
    '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM'
  ];

  const today = new Date().toISOString().split('T')[0];

  if (submitted) {
    return (
      <div className="appt-page">
        <section className="page-hero">
          <div className="container">
            <h1>Book Appointment</h1>
          </div>
        </section>
        <section className="section">
          <div className="container">
            <div className="success-card">
              <div className="success-icon"><IconCheck /></div>
              <h2>Appointment Confirmed!</h2>
              <p>Thank you, <strong>{form.name}</strong>. Your appointment has been booked successfully.</p>
              <div className="success-details">
                <div className="sd-row"><span>Doctor</span><strong>{form.doctor}</strong></div>
                <div className="sd-row"><span>Date</span><strong>{new Date(form.date + 'T00:00').toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</strong></div>
                <div className="sd-row"><span>Time</span><strong>{form.time}</strong></div>
                <div className="sd-row"><span>Confirmation sent to</span><strong>{form.email}</strong></div>
              </div>
              <p className="success-note">
                <IconPhone />
                Our team will call you at <strong>{form.phone}</strong> to confirm. Please arrive 15 minutes early.
              </p>
              <button className="btn btn-primary" onClick={() => { setSubmitted(false); setForm(initialForm); }}>
                Book Another Appointment
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="appt-page">
      <section className="page-hero">
        <div className="container">
          <div className="section-label" style={{ color: '#7dd3fc', justifyContent: 'center' }}>Schedule</div>
          <h1>Book Appointment</h1>
          <p>Fill in your details and we'll confirm your appointment within 30 minutes.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="appt-layout">
            <form className="appt-form card" onSubmit={handleSubmit} noValidate>
              <h3 className="form-section-title">Personal Information</h3>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Enter your full name" />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>
                <div className="form-group">
                  <label>Mobile Number *</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} placeholder="10-digit mobile number" maxLength={10} />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>
              </div>
              <div className="form-group">
                <label>Email Address *</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>

              <h3 className="form-section-title" style={{ marginTop: 32 }}>Appointment Details</h3>
              <div className="form-group">
                <label>Select Doctor *</label>
                <select name="doctor" value={form.doctor} onChange={handleChange}>
                  <option value="">— Choose a doctor —</option>
                  {doctors.map(d => (
                    <option key={d.id} value={d.name}>{d.name} – {d.specialty}</option>
                  ))}
                </select>
                {errors.doctor && <span className="field-error">{errors.doctor}</span>}
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Preferred Date *</label>
                  <input type="date" name="date" value={form.date} onChange={handleChange} min={today} />
                  {errors.date && <span className="field-error">{errors.date}</span>}
                </div>
                <div className="form-group">
                  <label>Preferred Time *</label>
                  <select name="time" value={form.time} onChange={handleChange}>
                    <option value="">— Select time —</option>
                    {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  {errors.time && <span className="field-error">{errors.time}</span>}
                </div>
              </div>
              <div className="form-group">
                <label>Reason for Visit</label>
                <textarea name="reason" value={form.reason} onChange={handleChange} placeholder="Briefly describe your symptoms or reason for visit..." />
              </div>

              <button type="submit" className="btn btn-primary appt-submit">
                Confirm Appointment
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12,5 19,12 12,19"/>
                </svg>
              </button>
            </form>

            <div className="appt-sidebar">

              <div className="sidebar-card card">
                <h4>
                  <span className="sidebar-icon" style={{ background: '#e8f2fc', color: '#1a6fb5' }}><IconPin /></span>
                  Visit Us
                </h4>
                <p>42, Anna Salai, Nungambakkam<br/>Chennai – 600 006</p>
              </div>

              <div className="sidebar-card card">
                <h4>
                  <span className="sidebar-icon" style={{ background: '#fef3c7', color: '#d97706' }}><IconClock /></span>
                  Clinic Hours
                </h4>
                <div className="hours-row"><span>Mon – Fri</span><strong>8 AM – 9 PM</strong></div>
                <div className="hours-row"><span>Saturday</span><strong>8 AM – 7 PM</strong></div>
                <div className="hours-row"><span>Sunday</span><strong>9 AM – 2 PM</strong></div>
              </div>

              <div className="sidebar-card card emergency-card">
                <h4>
                  <span className="sidebar-icon" style={{ background: '#fee2e2', color: '#dc2626' }}><IconAlert /></span>
                  Emergency?
                </h4>
                <p>Don't wait — call us immediately for urgent care.</p>
                <a href="tel:+916385855434" className="btn btn-primary" style={{ marginTop: 12, justifyContent: 'center' }}>
                  Call Now
                </a>
              </div>

              <div className="sidebar-card card">
                <h4>
                  <span className="sidebar-icon" style={{ background: '#f0ebff', color: '#7c3aed' }}><IconBag /></span>
                  What to Bring
                </h4>
                <ul className="bring-list">
                  <li>
                    <span className="bring-check">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20,6 9,17 4,12"/></svg>
                    </span>
                    Government-issued photo ID
                  </li>
                  <li>
                    <span className="bring-check">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20,6 9,17 4,12"/></svg>
                    </span>
                    Previous medical records
                  </li>
                  <li>
                    <span className="bring-check">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20,6 9,17 4,12"/></svg>
                    </span>
                    Insurance card (if applicable)
                  </li>
                  <li>
                    <span className="bring-check">
                      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20,6 9,17 4,12"/></svg>
                    </span>
                    List of current medications
                  </li>
                </ul>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
