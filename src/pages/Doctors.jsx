import React, { useEffect } from 'react';
import DoctorCard from '../components/DoctorCard';
import { doctors } from '../data/doctors';
import './Doctors.css';

export default function Doctors() {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <div className="doctors-page">
      <section className="page-hero">
        <div className="container">
          <div className="section-label" style={{ color: '#7dd3fc', justifyContent: 'center' }}>Our Team</div>
          <h1>Meet Our Specialists</h1>
          <p>Qualified, experienced, and committed to your wellbeing. Our doctors combine expertise with genuine care.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="doctors-intro">
            <div className="di-stat"><span>12+</span> Doctors</div>
            <div className="di-stat"><span>6</span> Specialties</div>
            <div className="di-stat"><span>100+</span> Avg. Years Experience</div>
            <div className="di-stat"><span>98%</span> Patient Rating</div>
          </div>
          <div className="grid-3">
            {doctors.map((doc, i) => (
              <DoctorCard key={doc.id} doctor={doc} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      <section className="section join-team" style={{ background: 'var(--bg-section)' }}>
        <div className="container">
          <div className="join-content">
            <h2 className="section-title">Join Our Medical Team</h2>
            <p className="section-sub">We're always looking for passionate healthcare professionals to join Democlinic Clinic.</p>
            <a href="mailto:careers@democlinic.com" className="btn btn-primary">
              View Career Opportunities
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
