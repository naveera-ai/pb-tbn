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

  const { isAdmin, layout: pbLayout, template: pbTemplate, requestUri, metaValue } = props;

  const pageType = metaValue ? metaValue("pageType") : null;

  useEffect(() => {
    if (window) window.beaconMedia = beaconMedia;
    if (typeof window !== "undefined") {
      if (pageType && window.googletag && window.googletag.cmd) {
        window.googletag.cmd.push(() => {
          window.googletag.pubads().setTargeting("PAGE-TYPE", pageType);
        });
      }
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
