// src/pages/About.js
import React from 'react';
import { Link } from 'react-router-dom';

function About() {
  return (
    <main className="about-page container">
      <section className="about-hero">
        <h1>Building the Future, One Skill at a Time.</h1>
        <p className="subtitle">
          Apexcify Technologys is more than just a tech solutions provider; we are a dedicated ecosystem for career growth and digital innovation.
        </p>
      </section>

      <section className="mission-vision">
        <div className="card">
          <h2>Our Mission</h2>
          <p>
            To deliver impactful, scalable digital solutions for businesses worldwide while simultaneously bridging the knowledge gap for aspiring tech professionals through comprehensive, hands-on internship programs.
          </p>
        </div>
        <div className="card">
          <h2>Our Vision</h2>
          <p>
            To be recognized globally as the premier technology consultancy and the launchpad for the next generation of industry-ready developers, designers, and consultants.
          </p>
        </div>
      </section>

      <section className="core-values">
        <h2>Core Values</h2>
        <ul className="values-list">
          <li>**Excellence:** Commitment to delivering high-quality, bug-free, and optimized code.</li>
          <li>**Growth:** Fostering a continuous learning environment for both clients and interns.</li>
          <li>**Integrity:** Maintaining transparency and ethical practices in all our operations.</li>
          <li>**Collaboration:** Working closely with clients and teams to achieve shared success.</li>
        </ul>
      </section>
      
      <section className="internship-focus">
        <h2>Dedication to Internships</h2>
        <p>
          At the heart of Apexcify is our remote internship initiative. We provide real-world project experience, mentorship, and intensive skill polishing to ensure our interns are equipped with the expertise demanded by the modern tech industry. Join us to transition from theory to practice seamlessly.
        </p>
        <Link to="/contact" className="btn btn-primary">
            Apply Now
        </Link>
      </section>
    </main>
  );
}

export default About;