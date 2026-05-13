import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-wave">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="#0d1b2a"/>
        </svg>
      </div>
      <div className="footer-body">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <div className="footer-logo">
                <svg viewBox="0 0 40 40" fill="none" width="36" height="36">
                  <circle cx="20" cy="20" r="20" fill="#1a6fb5"/>
                  <path d="M20 10 L20 30 M10 20 L30 20" stroke="white" strokeWidth="4" strokeLinecap="round"/>
                </svg>
                <div>
                  <div className="footer-logo-name">Democlinic</div>
                  <div className="footer-logo-sub">Healthcare</div>
                </div>
              </div>
              <p className="footer-tagline">
                Compassionate care with cutting-edge medicine. Your wellbeing is our mission, every single day.
              </p>
              <div className="footer-accreditation">
                <span>🏥 NABH Accredited</span>
                <span>✅ ISO 9001:2015</span>
              </div>
            </div>

            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/doctors">Our Doctors</Link></li>
                <li><Link to="/services">Services</Link></li>
                <li><Link to="/appointment">Book Appointment</Link></li>
                <li><Link to="/contact">Contact Us</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Services</h4>
              <ul>
                <li><Link to="/services">General Medicine</Link></li>
                <li><Link to="/services">Dental Care</Link></li>
                <li><Link to="/services">Dermatology</Link></li>
                <li><Link to="/services">Cardiology</Link></li>
                <li><Link to="/services">Emergency Care</Link></li>
                <li><Link to="/services">Paediatrics</Link></li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Contact Info</h4>
              <ul className="footer-contact">
                <li>
                  <span className="contact-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
                  </span>
                  <span>42, Anna Salai, Nungambakkam,<br/>Chennai – 600 006, Tamil Nadu</span>
                </li>
                <li>
                  <span className="contact-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.19 1.18 2 2 0 012.17 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.61 7.44a16 16 0 006 6l.82-.82a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                  </span>
                  <a href="tel:+916385855434">+91 63858 55434</a>
                </li>
                <li>
                  <span className="contact-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                  </span>
                  <a href="mailto:care@democlinic.com">care@democlinic.com</a>
                </li>
                <li>
                  <span className="contact-icon">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>
                  </span>
                  <span>Mon–Sat: 8 AM – 9 PM<br/>Sunday: 9 AM – 2 PM</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Democlinic. All rights reserved.</p>
            <p>Made with ❤️ for better healthcare in Chennai</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
