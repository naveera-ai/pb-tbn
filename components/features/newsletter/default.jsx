import React from 'react';
import './style.scss';

const NewsletterSignup = () => {
  return (
    <div className="newsletter-container">
      <div className="newsletter-text">
        <h2>Keep up with Beacon Media’s top headlines</h2>
        <p>Subscribe to our free DayStarter newsletter</p>
        <p>We’ll deliver the latest news and information you need to know every morning.</p>
        <form className="newsletter-form">
          <input type="email" placeholder="Enter email" required />
          <button type="submit">Sign up</button>
        </form>
      </div>
      <div className="newsletter-image">
        <img
          src="https://your-image-url.com/palm-trees.jpg"
          alt="Palm trees with dramatic sky"
        />
      </div>
    </div>
  );
};

export default NewsletterSignup;
