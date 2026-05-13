import React from 'react';
import ServiceIcon from './ServiceIcon';
import './ServiceCard.css';

export default function ServiceCard({ service, delay = 0, large = false }) {
  return (
    <div className={`service-card ${large ? 'large' : ''} fade-in`} style={{ animationDelay: `${delay}s` }}>
      <div className="service-icon-wrap" style={{ background: service.bg }}>
        <ServiceIcon type={service.iconSvg} />
      </div>
      <div className="service-content">
        <h3 className="service-name">{service.name}</h3>
        <p className="service-desc">{service.description}</p>
        {large && service.features && (
          <ul className="service-features">
            {service.features.map((f, i) => (
              <li key={i}><span className="check">✓</span>{f}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
