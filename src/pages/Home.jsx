import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import DoctorCard from '../components/DoctorCard';
import ServiceCard from '../components/ServiceCard';
import { doctors } from '../data/doctors';
import { services } from '../data/services';
import './Home.css';

const testimonials = [
  {
    name: "Priya Rajan",
    location: "Nungambakkam, Chennai",
    text: "Absolutely outstanding experience! Dr. Ananya was so thorough and patient. The clinic is spotless, and I never had to wait more than 10 minutes. Democlinic has earned a lifelong patient.",
    rating: 5,
    initials: "PR",
    bg: "#e8f2fc"
  },
  {
    name: "Karthik Subramanian",
    location: "Anna Nagar, Chennai",
    text: "I brought my elderly mother here for a cardiac check-up. The entire team was compassionate and professional. The diagnostic reports were ready in 2 hours. Truly world-class care.",
    rating: 5,
    initials: "KS",
    bg: "#e8fbf8"
  },
  {
    name: "Meera Chandrasekhar",
    location: "T. Nagar, Chennai",
    text: "The dental treatment was painless and the staff explained every step. The online appointment booking is so convenient. I've recommended Democlinic to my entire family.",
    rating: 5,
    initials: "MC",
    bg: "#fff4e8"
  }
];

const stats = [
  { value: "15,000+", label: "Patients Treated" },
  { value: "12+", label: "Specialist Doctors" },
  { value: "98%", label: "Patient Satisfaction" },
  { value: "8+", label: "Years of Excellence" }
];

export default function Home() {
  const navigate = useNavigate();
  const statsRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-blob blob-1" />
          <div className="hero-blob blob-2" />
          <div className="hero-pattern" />
        </div>
        <div className="container hero-container">
          <div className="hero-content fade-in-1">
            <div className="hero-badge">
              <span className="badge-dot" />
              <span>Now Accepting New Patients</span>
            </div>
            <h1 className="hero-title">
              Your Health,<br />
              <em>Our Priority</em>
            </h1>
            <p className="hero-sub">
              Expert care from Chennai's most trusted specialists. Modern diagnostics, compassionate treatment, and a commitment to your lasting wellbeing.
            </p>
            <div className="hero-ctas fade-in-2">
              <button className="btn btn-white hero-cta-primary" onClick={() => navigate('/appointment')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                Book Appointment
              </button>
              <button className="btn btn-outline-white hero-cta-secondary" onClick={() => navigate('/doctors')}>
                Meet Our Doctors
              </button>
            </div>
            <div className="hero-trust fade-in-3">
              <div className="trust-avatars">
                {['A', 'B', 'C', 'D'].map((l, i) => (
                  <div key={i} className="trust-avatar" style={{ background: ['#1a6fb5','#00c2a8','#f97316','#8b5cf6'][i] }}>{l}</div>
                ))}
              </div>
              <p><strong>15,000+</strong> patients trust us</p>
            </div>
          </div>
          <div className="hero-visual fade-in-2">
            <div className="hero-card-float">
              <div className="hero-main-card">
                <div className="hero-hospital-img">
                  <img
                    src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&h=350&fit=crop"
                    alt="Democlinic Hospital"
                  />
                  <div className="hero-img-overlay" />
                </div>
                <div className="hmc-header">
                  <div className="hmc-icon-wrap">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1a6fb5" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                  </div>
                  <div>
                    <div className="hmc-title">Next Available Slot</div>
                    <div className="hmc-sub">Today, 2:30 PM</div>
                  </div>
                </div>
                <div className="hmc-doctor">
                  <div className="hmc-doc-avatar-img">
                    <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=60&h=60&fit=crop&crop=face" alt="Dr. Ananya" />
                  </div>
                  <div>
                    <div className="hmc-doc-name">Dr. Ananya Krishnan</div>
                    <div className="hmc-doc-spec">General Medicine</div>
                  </div>
                  <div className="hmc-status">✓ Available</div>
                </div>
              </div>
              <div className="hero-stat-card top-right">
                <div className="hsc-number">98%</div>
                <div className="hsc-label">Satisfaction Rate</div>
                <div className="hsc-stars">⭐⭐⭐⭐⭐</div>
              </div>
              <div className="hero-stat-card bottom-left">
                <div className="hsc-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1a6fb5" strokeWidth="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>
                </div>
                <div className="hsc-number">24/7</div>
                <div className="hsc-label">Emergency Care</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section" ref={statsRef}>
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div key={i} className="stat-item fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="section services-preview">
        <div className="container">
          <div className="section-header">
            <div className="section-label">What We Offer</div>
            <h2 className="section-title">Comprehensive Healthcare<br />Under One Roof</h2>
            <p className="section-sub">From routine check-ups to specialist consultations, we provide complete medical care tailored to your needs.</p>
          </div>
          <div className="grid-4">
            {services.slice(0, 4).map((s, i) => (
              <ServiceCard key={s.id} service={s} delay={i * 0.1} />
            ))}
          </div>
          <div className="section-cta">
            <button className="btn btn-outline" onClick={() => navigate('/services')}>
              View All Services →
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-us">
        <div className="container">
          <div className="why-grid">
            <div className="why-content">
              <div className="section-label">Why Democlinic</div>
              <h2 className="section-title">Healthcare You Can<br />Always Count On</h2>
              <div className="why-features">
                {[
                  {
                    svg: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a6fb5" strokeWidth="2"><path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18"/></svg>,
                    title: 'Advanced Diagnostics',
                    desc: 'State-of-the-art lab & imaging equipment for accurate, fast results.'
                  },
                  {
                    svg: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a6fb5" strokeWidth="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
                    title: 'Expert Specialists',
                    desc: 'Board-certified doctors with decades of combined experience.'
                  },
                  {
                    svg: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a6fb5" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>,
                    title: 'Fast Appointments',
                    desc: 'Same-day appointments available. Minimal waiting time guaranteed.'
                  },
                  {
                    svg: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1a6fb5" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
                    title: 'Affordable Care',
                    desc: 'Transparent pricing with insurance support and EMI options.'
                  },
                ].map((f, i) => (
                  <div key={i} className="why-feature fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                    <div className="why-feature-icon">{f.svg}</div>
                    <div>
                      <h4>{f.title}</h4>
                      <p>{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="why-visual">
              <div className="why-image-card">
                <div className="why-real-img">
                  <img
                    src="https://images.unsplash.com/photo-1504439468489-c8920d796a29?w=600&h=500&fit=crop"
                    alt="Medical professionals at Democlinic"
                  />
                </div>
                <div className="why-info-card">
                  {[
                    { svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a6fb5" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>, title: 'Digital Health Records', sub: 'Access anytime, anywhere' },
                    { svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a6fb5" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>, title: 'e-Prescriptions', sub: 'Sent directly to pharmacy' },
                    { svg: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1a6fb5" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>, title: 'Video Consultations', sub: 'From the comfort of home' },
                  ].map((item, i) => (
                    <div key={i} className="wic-row">
                      <span className="wic-icon">{item.svg}</span>
                      <div>
                        <div className="wic-title">{item.title}</div>
                        <div className="wic-sub">{item.sub}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="section doctors-preview" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="section-header">
            <div className="section-label">Our Team</div>
            <h2 className="section-title">Meet Our Specialists</h2>
            <p className="section-sub">Experienced, caring, and dedicated to your health journey.</p>
          </div>
          <div className="grid-4">
            {doctors.slice(0, 4).map((doc, i) => (
              <DoctorCard key={doc.id} doctor={doc} delay={i * 0.1} />
            ))}
          </div>
          <div className="section-cta">
            <button className="btn btn-outline" onClick={() => navigate('/doctors')}>
              View All Doctors →
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials">
        <div className="container">
          <div className="section-header">
            <div className="section-label">Patient Stories</div>
            <h2 className="section-title">What Our Patients Say</h2>
            <p className="section-sub">Real experiences from real people who chose Democlinic.</p>
          </div>
          <div className="grid-3">
            {testimonials.map((t, i) => (
              <div key={i} className="testimonial-card fade-in" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="testimonial-stars">{'⭐'.repeat(t.rating)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar" style={{ background: t.bg }}>
                    <span style={{ color: 'var(--primary)' }}>{t.initials}</span>
                  </div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-loc">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{marginRight:4}}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                      {t.location}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="cta-banner">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Prioritize Your Health?</h2>
            <p>Book your appointment today and take the first step towards better health.</p>
            <div className="cta-buttons">
              <button className="btn btn-white" onClick={() => navigate('/appointment')}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                Book Appointment
              </button>
              <a href="tel:+916385855434" className="btn btn-outline-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-.1-8.63A2 2 0 014.95 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.9 7.91a16 16 0 006 6l.82-.82a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                +91 63858 55434
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
