/* eslint-disable radix */
/* eslint-disable import/extensions */
import { useEffect } from "react";
import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import {
  GTM_ID,
  GTM_AUTH,
  GTM_PREVIEW,
} from "fusion:environment";
import TagManager, { dataLayer } from "react-gtm-module";

const DataObject = props => {
  const TBT = {
    publicationName: "Tampa Bay Times",
    cms: "Arc"
  };

  const { isAdmin, layout: pbLayout, template: pbTemplate, requestUri } = props;

  useEffect(() => {
    if (window) window.TBT = TBT;

    // Test dataLayer
    const dataLayer = {
      event: "dataLayer-loaded",
      author: TBT.articleAuthors ? TBT.articleAuthors.join(" | ") : undefined,
      contentType: TBT.articleTitle ? "article" : undefined,
      articleCategory: TBT.articleSection || undefined,
    }
    // GTM setup
    const tagManagerArgs = {
      gtmId: GTM_ID,
      auth: GTM_AUTH,
      preview: GTM_PREVIEW,
      dataLayer
    };
    TagManager.initialize(tagManagerArgs);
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
  requestUri: PropTypes.string
};

export default Consumer(DataObject);
