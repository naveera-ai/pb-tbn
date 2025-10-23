import React, { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import { useFusionContext } from "fusion:context";
import {
  DOMAIN_NAME
} from "fusion:environment";
import './style.scss';

  const NewsletterSignup = ({ customFields }) => {
    const { htmlContent, photoImageID } = customFields || {};

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isValid, setIsValid] = useState(false);

  const photoSrc = photoImageID
      ? `${DOMAIN_NAME}${photoImageID}?width=400&height=auto&fit=crop`
      : null;

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i;

  const handleEmailChange = useCallback((e) => {
    setEmail(e.target.value.trim());
  }, []);

  useEffect(() => {
    if (!email) {
      if (error || isValid) {
      setError("");
      setIsValid(false);
      }
      return;
    } 

    const valid = emailRegex.test(email);
    setIsValid(valid);
    setError(valid ? "" : "Please enter a valid email address.");
  }, [email]);

  return (
    <div className="newsletter-container">
      <div className="newsletter-content">
        <div className="newsletter-text"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
        <form className="newsletter-form"
          method="POST"
          action="/newsletter-signup"
          noValidate
        >
          <input
            type="email"
            name="email"
            placeholder="Enter email"
            value={email}
            onChange={handleEmailChange}
            className={error ? "error" : ""}
            required
            pattern={emailRegex.source}
            aria-invalid={!isValid}
          />
          <button type="submit" disabled={!isValid}>Sign up</button>
        </form>
        {error && <p className="error-text">{error}</p>}
      </div>
        {photoSrc && (
          <div className="newsletter-image">
            <img src={photoSrc} alt="mountain view" loading="lazy" />
          </div>
        )}
      </div>
    );
  }

NewsletterSignup.propTypes = {
  customFields: PropTypes.shape({
    htmlContent: PropTypes.text.tag({
      label: "Newsletter HTML Content",
      defaultValue: "",
    }),
    photoImageID: PropTypes.string.tag({
      label: "Resizer Image ID",
      description: "Provide the resizer image ID",
      defaultValue: "",
    }),
  }),
};

export default NewsletterSignup;