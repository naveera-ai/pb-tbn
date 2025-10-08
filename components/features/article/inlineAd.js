import React, { Component } from "react";
import PropTypes from "prop-types";
import Consumer from "fusion:consumer";

import Advertisement from "../advertising/beacon-ad/default";

import {
  adTypes,
  adTypeOptions,
} from "../advertising/beacon-ad/_children/adTypes";

class InlineAd extends Component {
  render() {
    const { isAdmin, customFields, adTypeCount } = this.props;

    return (
      <Advertisement
        isAdmin={isAdmin}
        customFields={customFields}
        adTypeCount={adTypeCount}
      />
    );
  }
}

InlineAd.propTypes = {
  isAdmin: PropTypes.bool,
  customFields: PropTypes.shape({
    type: PropTypes.oneOf(adTypeOptions(adTypes)),
    wrapperClasses: PropTypes.string,
  }),
  adTypeCount: PropTypes.number,
};

export default Consumer(InlineAd);
