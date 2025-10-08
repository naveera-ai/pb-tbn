import React from "react";
import PropTypes from "prop-types";
import classNames from "classnames";

const RawHTML = ({ content, rawHTMLClasses, subtype }) => {
  let classes = classNames(rawHTMLClasses, "raw-html");
  if (subtype === "bigtop-full-width-inline") {
    classes = classNames(rawHTMLClasses, "raw-html subtype-full-width");
  }
  return (
    <div className={classes} dangerouslySetInnerHTML={{ __html: content }} />
  );
};

RawHTML.propTypes = {
  id: PropTypes.string,
  content: PropTypes.string,
  rawHTMLClasses: PropTypes.string,
  subtype: PropTypes.string,
};

export default RawHTML;
