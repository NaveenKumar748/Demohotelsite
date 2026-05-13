import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';
import { services } from '../data/services';
import './Services.css';

export default function Services() {
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="services-page">
      <section className="page-hero">
        <div className="container">
          <div className="section-label" style={{ color: '#7dd3fc', justifyContent: 'center' }}>What We Offer</div>
          <h1>Our Medical Services</h1>
          <p>Comprehensive healthcare solutions delivered by specialists using the latest medical technology.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="services-large-grid">
            {services.map((s, i) => (
              <ServiceCard key={s.id} service={s} delay={i * 0.05} large />
            ))}
          </div>
        </div>
      </section>

      <section className="section insurance-section">
        <div className="container">
          <div className="insurance-card">
            <div className="insurance-content">
              <h2 className="section-title">We Accept All Major Insurance Plans</h2>
              <p className="section-sub">Democlinic Clinic is empanelled with leading insurance providers. Cashless treatment available for network policies.</p>
              <div className="insurance-logos">
                {['Star Health', 'HDFC ERGO', 'Bajaj Allianz', 'New India Assurance', 'United India', 'ICICI Lombard'].map((ins, i) => (
                  <div key={i} className="insurance-badge">{ins}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--primary)', padding: '80px 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="section-title" style={{ color: 'white' }}>Need a Consultation?</h2>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: 32 }}>Our specialists are ready to help you find the right care.</p>
          <button className="btn btn-white" onClick={() => navigate('/appointment')}>
            Book Appointment Now
          </button>
        </div>
      </section>
    </div>
  );
}
