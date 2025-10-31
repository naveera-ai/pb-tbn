import React, { useEffect } from "react";
import PropTypes from "prop-types";
import "./style.scss";
const HTML = (props) => {
  const { rawHTML } = props.customFields;
  // wait to load scss

  useEffect(() => {
    document.querySelectorAll("oembed[url]").forEach((element) => {
      if (!element.querySelector("a.embedly-card")) {
        const anchor = document.createElement("a");
        anchor.setAttribute("href", element.getAttribute("url"));
        anchor.className = "embedly-card";
        element.appendChild(anchor);
      }
    });
  }, [rawHTML]);

  return (
    <div className="container">
      <div
        className="raw-html ck-content"
        dangerouslySetInnerHTML={{ __html: rawHTML }}
      />
    </div>
  );
};

HTML.propTypes = {
  customFields: PropTypes.shape({
    rawHTML: PropTypes.string.tag({
      label: "Raw HTML",
      formPlugin: "ckeditor", 
    }),
  }),
};

HTML.label = "HTML Widget";

export default HTML;
