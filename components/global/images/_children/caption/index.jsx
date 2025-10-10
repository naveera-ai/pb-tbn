import React from "react";
import PropTypes from "prop-types";

const Caption = (props) => {
  const { caption } = props;

  return caption ? (
    <figcaption itemProp="description" className="caption">
      {caption}
    </figcaption>
  ) : null;
};

Caption.propTypes = {
  caption: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.func,
    PropTypes.object,
  ]),
};

export default Caption;
