import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './DoctorCard.css';

export default function DoctorCard({ doctor, delay = 0 }) {
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);

  return (
    <div className="doctor-card fade-in" style={{ animationDelay: `${delay}s` }}>
      <div className="doctor-img-wrap">
        <div className="doctor-img" style={{ background: doctor.bg }}>
          {doctor.image && !imgError ? (
            <img
              src={doctor.image}
              alt={doctor.name}
              className="doctor-photo"
              onError={() => setImgError(true)}
            />
          ) : (
            <span className="doctor-avatar">{doctor.initials}</span>
          )}
        </div>
        <div className="doctor-specialty-badge">{doctor.specialty}</div>
      </div>
      <div className="doctor-info">
        <h3 className="doctor-name">{doctor.name}</h3>
        <p className="doctor-spec">{doctor.specialty}</p>
        <div className="doctor-meta">
          <span><strong>{doctor.experience}</strong> Experience</span>
          <span>⭐ {doctor.rating}</span>
        </div>
        <p className="doctor-qualification">{doctor.qualification}</p>
        <button
          className="btn btn-primary doctor-btn"
          onClick={() => navigate('/appointment', { state: { doctor: doctor.name } })}
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
