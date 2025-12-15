// src/pages/Home.js
import React from 'react';
import { Link } from 'react-router-dom';
import ServiceCard from '../components/ServiceCard';

function Home() {
  const featuredServices = [
    { icon: '🚀', title: 'Innovative Solutions', description: 'Cutting-edge development in React, AI, and Cloud.' },
    { icon: '🎓', title: 'Career Empowerment', description: 'Hands-on training and mentorship via our internship programs.' },
    { icon: '🎯', title: 'Scalable Products', description: 'Building resilient and future-proof web and mobile applications.' },
  ];

  return (
    <main className="home-page">
      {/* Hero Section */}
      <section className="hero-section text-center">
        <h1>Empowering Your Career Journey in Tech</h1>
        <h2>Innovate. Transform. Grow.</h2>
        <p className="subtitle">
          Apexcify Technologys is dedicated to bridging the gap between academic knowledge and industry excellence through real-world projects and modern digital solutions.
        </p>
        <div className="hero-actions">
          <Link to="/services" className="btn btn-primary">
            Explore Our Solutions
          </Link>
          <Link to="/about" className="btn btn-secondary">
            View Internship Program
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="value-props container">
        <h2>Why Choose Apexcify?</h2>
        <div className="props-grid">
          {featuredServices.map((service, index) => (
            <ServiceCard 
              key={index} 
              icon={service.icon} 
              title={service.title} 
              description={service.description} 
            />
          ))}
        </div>
      </section>

      {/* Call to Action for Contact */}
      <section className="cta-section container text-center">
        <h2>Ready to take the next step?</h2>
        <Link to="/contact" className="btn btn-primary">
          Get in Touch
        </Link>
      </section>
    </main>
  );
}

export default Home;