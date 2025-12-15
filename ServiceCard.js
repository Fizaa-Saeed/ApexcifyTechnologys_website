// src/components/ServiceCard.js
import React from 'react';
import { Link } from 'react-router-dom';

function ServiceCard({ icon, title, description }) {
  return (
    <div className="service-card">
      <div className="card-icon">
        {icon}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <Link to="/services" className="learn-more">
        Learn More &rarr;
      </Link>
    </div>
  );
}

export default ServiceCard;