import React from 'react';
import { Link } from 'react-router-dom'; // <-- THIS IS THE CRITICAL FIX
import ServiceCard from '../components/ServiceCard';

// Data structure for all services offered by Apexcify
const serviceData = [
  { 
    icon: '💻', 
    title: 'Web & App Development', 
    description: 'Building responsive, scalable, and high-performance applications using modern frameworks like React, Node.js, and Django.',
  },
  { 
    icon: '⚙️', 
    title: 'Cloud & DevOps Solutions', 
    description: 'Implementing efficient CI/CD pipelines, containerization (Docker/Kubernetes), and managing infrastructure on AWS, Azure, and GCP.',
  },
  { 
    icon: '🧠', 
    title: 'AI/ML Integration', 
    description: 'Integrating Artificial Intelligence and Machine Learning models to derive insights and automate complex business processes.',
  },
  { 
    icon: '🎓', 
    title: 'Remote Internship Programs', 
    description: 'Structured, hands-on, remote internships focused on skill polishing and real-world project delivery in various tech domains.',
  },
  { 
    icon: '🎨', 
    title: 'UI/UX Design & Branding', 
    description: 'Creating intuitive user interfaces and engaging user experiences that align with modern design principles and brand identity.',
  },
  { 
    icon: '🔐', 
    title: 'Cybersecurity Consulting', 
    description: 'Offering guidance on security protocols, vulnerability testing, and best practices to protect digital assets and infrastructure.',
  },
];

function Services() {
  return (
    <main className="services-page">
      <section className="page-hero container text-center">
        <h1>Our Digital Solutions and Expertise</h1>
        <p className="subtitle">
            Apexcify Technologys delivers a full spectrum of digital services tailored for innovation, alongside our commitment to professional training and career growth.
        </p>
      </section>

      <section className="services-grid-section container">
        <h2>Our Core Offerings</h2>
        <div className="services-grid">
          {serviceData.map((service, index) => (
            <ServiceCard 
              key={index} 
              icon={service.icon} 
              title={service.title} 
              description={service.description} 
            />
          ))}
        </div>
      </section>

      <section className="cta-internship container text-center">
        <h2>Start Your Career Transformation Today</h2>
        <p>
            Beyond services, we specialize in making developers industry-ready. Explore our programs and start building your portfolio.
        </p>
        <Link to="/contact" className="btn btn-primary btn-large">
            Inquire About Internships
        </Link>
      </section>
    </main>
  );
}

export default Services;