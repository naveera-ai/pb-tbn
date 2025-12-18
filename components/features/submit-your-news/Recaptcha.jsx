import React, { useEffect, useRef } from "react";

const RECAPTCHA_SITE_KEY = "6Le1WC8sAAAAAG1Sc1Q7JmD5HSKRT8NJjyGnhOf4";

const Recaptcha = ({ onVerify }) => {
  const recaptchaRef = useRef(null);

  useEffect(() => {
    let intervalId;

    function renderRecaptcha() {
      if (
        window.grecaptcha &&
        typeof window.grecaptcha.render === "function" &&
        recaptchaRef.current
      ) {
        window.grecaptcha.render(recaptchaRef.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          callback: onVerify,
        });
        clearInterval(intervalId);
      }
    }

    if (!window.grecaptcha) {
      const script = document.createElement("script");
      script.src = "https://www.google.com/recaptcha/api.js";
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);
      intervalId = setInterval(renderRecaptcha, 300);
    } else {
      intervalId = setInterval(renderRecaptcha, 300);
    }

    return () => {
      if (intervalId) clearInterval(intervalId);
      if (recaptchaRef.current) recaptchaRef.current.innerHTML = "";
    };
  }, [onVerify]);

  return <div ref={recaptchaRef} />;
};

export default Recaptcha;
