import React, { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import { useFusionContext } from "fusion:context";
import { emailRegex } from "../../../helpers/utils";
import { DOMAIN_NAME } from "fusion:environment";
import "./style.scss";

const NewsletterSignup = ({ customFields: { htmlContent = "", photoImageID = "" } = {} }) => {
 const [form, setForm] = useState({
    email: "",
    error: "",
    isValid: false,
  });

  const { email, error, isValid } = form;

  const photoSrc = photoImageID
    ? `${DOMAIN_NAME}${photoImageID}?width=400&fit=crop`
    : null;

 
  const handleEmailChange = useCallback((e) => {
    const inputEmail = e.target.value.trim();
    setForm((prev) => ({ ...prev, email: inputEmail }));
  }, []);

  useEffect(() => {
    if (!email) {
      setForm((prev) => ({ ...prev, error: "", isValid: false }));
      return;
    }

    const valid = emailRegex.test(email);
    setForm((prev) => ({
      ...prev,
      isValid: valid,
      error: valid ? "" : "Please enter a valid email address.",
    }));
  }, [email]);

  return (
    <div className="newsletter-container">
      <div className="newsletter-content">
        <div
          className="newsletter-text"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />

        <form
          className="newsletter-form"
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
            className={error && "error"}
            required
            pattern={emailRegex.source}
            aria-invalid={!isValid}
          />

          <button type="submit" disabled={!isValid}>
            Sign up
          </button>
        </form>

        {error && <p className="error-text">{error}</p>}
      </div>

      {photoSrc && (
        <div className="newsletter-image">
          <img src={photoSrc} alt="Newsletter photograph" loading="lazy" />
        </div>
      )}
    </div>
  );
};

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
}

export default NewsletterSignup;