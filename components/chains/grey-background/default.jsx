import React from "react";
import PropTypes from "prop-types";
import "./style.scss";

// This is to allow for the grey background present on some ads
const GreyBackground = props => {
  const { additionalClasses } = props.customFields;
  const classes = `vert__header-vert html-advertisement ${additionalClasses}`.trim();
  const { children } = props;
  return (
    <div className={classes}>
      <div className="layout--lg">{children}</div>
    </div>
  );
};

GreyBackground.propTypes = {
  children: PropTypes.array,
  customFields: PropTypes.shape({
    additionalClasses: PropTypes.string.tag({
      label: "Additional Classes"
    })
  })
};

export default GreyBackground;
