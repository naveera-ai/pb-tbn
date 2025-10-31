import React, { useEffect, useState, useCallback } from "react";
import PropTypes from "prop-types";
import { useFusionContext } from "fusion:context";
import { useContent } from "fusion:content";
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
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [requestTrigger, setRequestTrigger] = useState(null);

  const photoSrc = photoImageID
    ? `${DOMAIN_NAME}${photoImageID}?width=400&fit=crop`
    : null;

  const handleEmailChange = useCallback((e) => {
    const inputEmail = e.target.value.trim();
    setForm((prev) => ({ 
      ...prev, 
      email: inputEmail,
      error: "",
      isValid: emailRegex.test(inputEmail)
    }));
    setSuccessMessage("");
  }, []);

  const context = useFusionContext();

  const { content: response, error: fetchError } = useContent({
    source: "newsletter-subscription-api",
    query: requestTrigger ? { email: requestTrigger } : null,
  });

    useEffect(() => {
    if (!requestTrigger) return;

    if (response || fetchError) {
      setLoading(false);

      if (fetchError) {
        setForm(prev => ({ ...prev, error: "Unable to connect. Please try again later." }));
        setRequestTrigger(null);
        return;
      }

      if (response?.success) {
        setSuccessMessage(response?.message || "Thank you! You're all signed up!");
        setForm({ email: "", error: "", isValid: false });
        setRequestTrigger(null);
      } else {
        setForm(prev => ({ ...prev, error: response?.error || "Something went wrong. Please try again." }));
      }
      
      setRequestTrigger(null); // Clear the request trigger
    }
  }, [response, fetchError, requestTrigger, loading]);

  const handleAPI = useCallback(() => {
    if (!isValid || loading) return;
    setLoading(true);
    setSuccessMessage("");
    setForm(prev => ({ ...prev, error: "" }));
    setRequestTrigger(email);
  }, [email, isValid, loading]);

  return (
    <div className="newsletter-container">
      <div className="newsletter-content">
        <div
          className="newsletter-text"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />

        <div className="newsletter-form">
          <input
            type="email"
            name="email"
            placeholder="Enter email address"
            value={email}
            onChange={handleEmailChange}
            className={error && "error"}
            required
          />

          <button disabled={!isValid || loading} type="button" onClick={handleAPI}>
            {loading ? "Submitting..." : "Sign Up"}
          </button>
        </div>

        {error && <p className="error-text">{error}</p>}
        {successMessage && <p className="success-text">{successMessage}</p>}
      </div>

      {photoSrc && (
        <div className="newsletter-image">
          <img src={photoSrc} alt="Newsletter" loading="lazy" />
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
      defaultValue: "",
    }),
  }),
};

export default NewsletterSignup;