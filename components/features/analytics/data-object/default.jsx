/* eslint-disable radix */
/* eslint-disable import/extensions */
import { useEffect } from "react";
import PropTypes from "prop-types";
import Consumer from "fusion:consumer";

const DataObject = (props) => {
  const beaconMedia = {
    publicationName: "Beacon Media",
    cms: "Arc",
  };

  const { isAdmin, layout: pbLayout, template: pbTemplate, requestUri } = props;

  useEffect(() => {
    if (window) window.beaconMedia = beaconMedia;
    if (typeof window !== "undefined") {
      window._AdReady = true;
    }
  }, []);
};

DataObject.propTypes = {
  globalContent: PropTypes.object,
  isAdmin: PropTypes.bool,
  deployment: PropTypes.func,
  contextPath: PropTypes.string,
  metaValue: PropTypes.func,
  template: PropTypes.string,
  layout: PropTypes.string,
  requestUri: PropTypes.string,
};

export default Consumer(DataObject);
