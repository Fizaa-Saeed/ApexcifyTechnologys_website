// src/pages/NotFound.js
import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <main className="not-found-page container text-center">
      <h1>404 - Page Not Found</h1>
      <h2>Oops! The page you are looking for does not exist.</h2>
      <p>It might have been moved or deleted. Let's get you back on track.</p>
      
      <div className="error-actions">
          <Link to="/" className="btn btn-primary">
            Go to Homepage
          </Link>
      </div>
    </main>
  );
}

export default NotFound;