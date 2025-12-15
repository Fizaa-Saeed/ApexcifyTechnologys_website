// src/pages/Contact.js
import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API call success
    console.log('Form Submitted:', formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <main className="contact-page container success-message text-center">
        <h1>Thank You!</h1>
        <p>Your message has been received by Apexcify Technologys. We will get back to you soon.</p>
        <button className="btn btn-primary" onClick={() => setIsSubmitted(false)}>Send Another Message</button>
      </main>
    );
  }

  return (
    <main className="contact-page container">
      <h1>Let's Connect and Collaborate</h1>
      <p>Ready to start a project or explore our internship programs? Fill out the form below.</p>

      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label htmlFor="service">I am interested in...</label>
          <select id="service" name="service" value={formData.service} onChange={handleChange} required>
            <option value="">-- Select an option --</option>
            <option value="web_dev">Web/App Development Project</option>
            <option value="internship">Internship/Training Program</option>
            <option value="consulting">IT Consulting</option>
            <option value="other">Other Inquiry</option>
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="message">Your Message</label>
          <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required></textarea>
        </div>
        <button type="submit" className="btn btn-submit">
          Send Inquiry
        </button>
      </form>
    </main>
  );
}

export default Contact;