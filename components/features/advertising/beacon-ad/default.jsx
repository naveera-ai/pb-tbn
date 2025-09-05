/* eslint-disable import/extensions */
import React from "react";
import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import { PlaceholderAd } from "~/components/features/advertising/beacon-ad/_children/error-components";
import AdComponent, { getAdTypes, adTypes } from "./_children/adTypes";
import "./style.scss";
import "./admin.scss";

class Advertisement extends React.Component {
  constructor(props) {
    super(props);
    this.index = this.props.adTypeCount ? `-${this.props.adTypeCount}` : "";
    this.state = {
      slot: null
    };
    this.ad = React.createRef();
    this.adType = this.props.customFields.type
      ? adTypes.filter(ad => {
        if (ad.name === this.props.customFields.type) return ad;
        return null;
      })[0]
      : null;
  }

  componentDidMount() {
    if (this.ad.current) {
      this.observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            const { isIntersecting } = entry;
            if (isIntersecting) {
              this.observer = this.observer.disconnect();
            }
          });
        },
        {
          root: null,
          rootMargin: "0px 0px 500px 0px"
        }
      );
      this.observer.observe(this.ad.current);
    }
  }

  render() {
    const { wrapperClasses, showHeader } = this.props.customFields;
    const { isAdmin } = this.props;
    const { adType, index } = this;

    if (!this.adType) return null;
    // If we are in the admin, return a placeholder ad slot
    if (isAdmin)
      return (
        <PlaceholderAd
          slot={adType.slotName}
          adInfo={adType}
          customFields={this.props.customFields}
        />
      );

    // const classes = classNames(
    //   "vert html-advertisement",
    //   wrapperClasses,
    //   adType.wrapperClasses
    // );

    const Ad = (
      <>
        <div className="vert html-advertisement">
          {showHeader && <span className="vert__slug">Advertisement</span>}
          <AdComponent
            adType={this.adType}
            index={this.index}
          />
        </div>

      </>
    );
    return Ad;
  }
}

Advertisement.propTypes = {
  isAdmin: PropTypes.bool,
  customFields: PropTypes.shape({
    type: PropTypes.oneOf(getAdTypes()).tag({
      label: "type",
      ordered: false,
    }),
    wrapperClasses: PropTypes.string.tag({
      group: "Customization",
      label: "Additional Classes"
    }),
    showHeader: PropTypes.boolean.tag({
      group: "Customization",
      label: "Show Header",
      defaultValue: true
    }),
    viewportOnly: PropTypes.boolean.tag({
      group: "Customization",
      label: "Only Show When Visible",
      defaultValue: false
    })
  }),
  adTypeCount: PropTypes.number
};

Advertisement.label = "Advertisement";

export default Consumer(Advertisement);
