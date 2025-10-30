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

  const photoSrc = photoImageID
    ? `${DOMAIN_NAME}${photoImageID}?width=400&fit=crop`
    : null;

 
  const handleEmailChange = useCallback((e) => {
    const inputEmail = e.target.value.trim();
    setForm((prev) => ({ ...prev, email: inputEmail }));
    setSuccessMessage("");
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

  const context = useFusionContext();

  const handleAPI = useCallback(async () => {
    if (!isValid || loading) return;

    setLoading(true);
    setSuccessMessage("");
    setForm((prev) => ({ ...prev, error: "" }));

    try {
      // Using the context's content source methods
      const response = await context?.contentSource?.fetch("newsletter-subscription-api", { email: email });
      
      console.log("API response:", response);

      if (response?.success) {
        setSuccessMessage("Thank you! You're all signed up!");
        setForm({ email: "", error: "", isValid: false });
      } else {
        setForm((prev) => ({
          ...prev,
          error: response?.error || "Something went wrong. Please try again.",
        }));
      }
    } catch (err) {
      console.error("Newsletter API error:", err);
      setForm((prev) => ({
        ...prev,
        error: "Unable to connect. Please try again later.",
      }));
    } finally {
      setLoading(false);
    }
  }, [email, isValid, loading, context]);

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
            placeholder="Enter email address"
            value={email}
            onChange={handleEmailChange}
            className={error && "error"}
            required
            aria-invalid={!isValid}
          />

          <button disabled={!isValid || loading} type="button" onClick={handleAPI}>
            {loading ? "Submitting..." : "Sign Up"}
          </button>
        </form>

        {error && <p className="error-text">{error}</p>}
        {successMessage && <p className="success-text">{successMessage}</p>}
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