import React, {useEffect, useState } from 'react';
import './style.scss';

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isValid, setIsValid] = useState(false);

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i;

  useEffect(() => {
    if (!email) {
      setError("");
      setIsValid(false);
    } else if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      setIsValid(false);
    } else {
      setError("");
      setIsValid(true);
    }
  }, [email]);

  return (
    <div className="newsletter-container">
      <div className="newsletter-text">
        <h2>Keep up with Beacon Media’s top headlines</h2>
        <p className='firstText'>Subscribe to our free DayStarter newsletter</p>
        <p>We’ll deliver the latest news and information you need to know every morning.</p>
            <form className="newsletter-form"
                  method="POST"
                  action="/newsletter-signup"
                  novalidate
            >
            <input
                type="email"
                name="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={error ? "error" : ""}
                required
                pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
            />
        <button type="submit" disabled={!isValid}>Sign up</button>
        </form>
        {error && <p className="error-text">{error}</p>}
      </div>
      <div className="newsletter-image">
        <img
          src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGFsbXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60"
          alt="montain view"
        />
      </div>
    </div>
  );
};
