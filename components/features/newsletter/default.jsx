import React, { useEffect, useState, useCallback, useMemo } from "react";
import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import { emailRegex } from "../../../helpers/utils";
import { DOMAIN_NAME } from "fusion:environment";
import { sections } from "~/config/section-data";
import layouts from "../story/layouts.json";
import "./style.scss";

const COUNTY_OPTIONS = sections
  .filter((section) => section.type === "county")
  .sort((a, b) => a.order - b.order)
  .map((section) => ({
    value: section.url.replace(/^\//, ""),
    label: section.name,
  }));

const NewsletterSignup = ({
  customFields: {
    htmlContent = "",
    photoImageID = "",
    layout = "newsletter-full-layout",
  } = {},
}) => {
  const [form, setForm] = useState({
    email: "",
    county: "",
    error: "",
    isValid: false,
  });

  const { email, county, error, isValid } = form;
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [requestTrigger, setRequestTrigger] = useState(null);

  const photoSrc = photoImageID ? `${DOMAIN_NAME}${photoImageID}` : null;

  const handleEmailChange = useCallback((e) => {
    const inputEmail = e.target.value.trim();
    setForm((prev) => ({
      ...prev,
      email: inputEmail,
      error: "",
      isValid: emailRegex.test(inputEmail),
    }));
    setSuccessMessage("");
  }, []);

  const handleCountyChange = useCallback((e) => {
    setForm((prev) => ({
      ...prev,
      county: e.target.value,
      error: "",
    }));
    setSuccessMessage("");
  }, []);

  const contentResult =
    useContent(
      requestTrigger
        ? {
            source: "newsletter-subscription-api",
            query: { email, county, _key: requestTrigger },
          }
        : null,
    ) || {};

  const {
    content: response,
    error: fetchError,
    success,
    message,
    data,
  } = contentResult;

  useEffect(() => {
    if (!requestTrigger) return;

    if (success || fetchError) {
      setLoading(false);

      if (fetchError) {
        setForm((prev) => ({
          ...prev,
          error: "Unable to connect. Please try again later.",
        }));
        setRequestTrigger(null);
        return;
      }

      if (success) {
        setSuccessMessage(message || "Thank you! You're all signed up!");
        setForm({ email: "", county: "", error: "", isValid: false });
        setRequestTrigger(null);
      } else {
        setForm((prev) => ({
          ...prev,
          error: response?.error || "Something went wrong. Please try again.",
        }));
        setRequestTrigger(null);
      }
    }
  }, [data, fetchError, requestTrigger]);

  const canSubmit = useMemo(
    () => isValid && Boolean(county) && !loading,
    [isValid, county, loading],
  );

  const handleAPI = useCallback(() => {
    if (!canSubmit) return;
    setLoading(true);
    setSuccessMessage("");
    setForm((prev) => ({ ...prev, error: "" }));
    setRequestTrigger(`${email}|${county}|${Date.now()}`);
  }, [email, county, canSubmit]);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();
      handleAPI();
    },
    [handleAPI],
  );

  const errorId = error ? "newsletter-email-error" : undefined;
  const successId = successMessage ? "newsletter-success-message" : undefined;

  return (
    <div className="container newsletter-container">
      <div className={layouts[layout].classes}>
        <div
          className="newsletter-text"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
        <div className="row">
          <form className="newsletter-form" onSubmit={handleSubmit} noValidate>
            <select
              name="county"
              id="newsletter-county"
              className={`newsletter-county-select${error && !county ? " error" : ""}`}
              value={county}
              onChange={handleCountyChange}
              aria-invalid={error && !county ? "true" : "false"}
              aria-describedby={errorId || successId || undefined}
              required>
              <option value="">Select county</option>
              {COUNTY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <div className="newsletter-form-row">
              <input
                type="email"
                name="email"
                id="newsletter-email"
                placeholder="Enter email address"
                value={email}
                onChange={handleEmailChange}
                className={error ? "error" : ""}
                autoComplete="email"
                aria-invalid={error ? "true" : "false"}
                aria-describedby={errorId || successId || undefined}
                required
              />

              <button disabled={!canSubmit} type="submit">
                {loading ? "Submitting..." : "Sign Up"}
              </button>
            </div>
          </form>

          {error && (
            <p
              id={errorId}
              className="error-text"
              role="alert"
              aria-live="assertive">
              {error}
            </p>
          )}
          {successMessage && (
            <p
              id={successId}
              className="success-text"
              role="status"
              aria-live="polite">
              {successMessage}
            </p>
          )}
        </div>
      </div>
      {/* {layouts[layout].image && (
        <div className="col-xs-12 col-sm-12 col-md-4">
          {photoSrc && (
            <div className="newsletter-image">
              <img src={photoSrc} alt="Newsletter" loading="lazy" />
            </div>
          )}
        </div>
      )} */}
    </div>
  );
};

NewsletterSignup.propTypes = {
  customFields: PropTypes.shape({
    layout: PropTypes.oneOf(Object.keys(layouts)).tag({
      label: "Layout",
    }),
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

export default Consumer(NewsletterSignup);
