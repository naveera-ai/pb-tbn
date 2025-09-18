import React, { Fragment } from "react";
import PropTypes from "prop-types";

export const NoDFPIdSupplied = () => {
  return <div>No DFP Publisher ID has been supplied via site properties.</div>;
};

export const PlaceholderAd = props => {
  const { adInfo, customFields } = props;
  const { dimensions, targeting, name, slotName } = adInfo;
  const { wrapperClasses, showHeader } = customFields;

  const placeholderStyles = {
    background: "#228877",
    color: "white"
  };

  const preStyles = {
    width: "100%"
  };

  const classes = `vert ${wrapperClasses || ""}`;

  const Ad = (
    <Fragment>
      <div className={classes}>
        {showHeader && (
          <span className="vert__slug html-advertisement">Advertisement</span>
        )}
        <div
          style={placeholderStyles}
          className={`admin-vert__ad ${name.toLowerCase()}`}
        >
          The {name} ad with slot name {slotName} will render here.
          <br />
          <br />
          Targeting information:
          <pre style={preStyles}>{JSON.stringify(targeting, null, 2)}</pre>
          Dimensions:
          <pre style={preStyles}>{JSON.stringify(dimensions, null, 2)}</pre>
        </div>
      </div>
    </Fragment>
  );

  return Ad;
};

PlaceholderAd.propTypes = {
  adInfo: PropTypes.object,
  customFields: PropTypes.object
};
