/* eslint-disable radix */
/* eslint-disable import/extensions */
import { useEffect } from "react";
import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import { skipBottomAnchor } from "~/components/features/advertising/beacon-ad/_children/renderBottomAnchor";
import { ensureGptServicesAndBottomAnchor } from "~/components/features/advertising/beacon-ad/_children/renderGptSlot";

const DataObject = (props) => {
  const beaconMedia = {
    publicationName: "Beacon Media",
    cms: "Arc",
  };

  const { isAdmin } = props;

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.beaconMedia = beaconMedia;
    window._AdReady = true;

    if (isAdmin) {
      skipBottomAnchor();
      return;
    }

    ensureGptServicesAndBottomAnchor();
  }, [isAdmin]);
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
