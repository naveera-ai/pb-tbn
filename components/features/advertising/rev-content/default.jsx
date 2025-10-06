/* eslint-disable max-len */
import PropTypes from "prop-types";
import React, { useEffect, useRef } from "react";
import "./style.scss";

const RevContent = (props) => {
  const { additionalClasses, lazyLoad, widgetID } = props.customFields;

  const elementRef = useRef(null);
  const classes = ["vert html-advertisement", additionalClasses].filter(Boolean).join(" ");
  const scriptURL = `https://delivery.revcontent.com/85162/${widgetID}/widget.js`;

  const loadScript = () => {
    if (typeof document !== "undefined") {
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.src = scriptURL;
      script.async = true;
      const wrapper = document.getElementById(`revContent_${widgetID}`);
      wrapper.appendChild(script);
    }
  };

  const useIntersectionObserver = (
    ref,
    fn,
    properties = { rootMargin: "32px", threshold: 1 },
  ) => {
    // eslint-disable-next-line global-require
    if (!window.IntersectionObserver) require("intersection-observer");
    const elementObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          fn();
          observer.unobserve(ref.current);
        }
      });
    }, properties);
    elementObserver.observe(ref.current);

    return () => {
      elementObserver.unobserve(ref.current);
    };
  };

  useEffect(() => {
    if (lazyLoad) {
      useIntersectionObserver(elementRef, loadScript, {
        rootMargin: "500px",
        threshold: 0,
      });
    } else {
      loadScript();
    }
  }, []);

  return (
    <div>
      <div className="beacon-rev-news-details-header-title">
        <h2 className="beacon-feature-title">Around the web</h2>
      </div>
      <div className="col-xs-12 col-md-12"><div className="beacon-divider-icon"></div></div>
      <div className={classes} ref={elementRef}>
        <span className="vert__slug"></span>
        <div
          id={`revContent_${widgetID}`}
          className="vert__ad revcontent"
          data-widget-host="revcontent"
          data-pub-id="85162"
          data-widget-id={widgetID}
        ></div>
      </div>
    </div>
    
  );
};

RevContent.label = "Advertising: RevContent";

RevContent.propTypes = {
  customFields: PropTypes.shape({
    widgetID: PropTypes.oneOf(["284336", "284335"]).tag({
      label: "Widget ID",
      defaultValue: "284335",
      labels: {
        284336: "Home Page",
        284335: "Embedded in More For You",
      },
    }),
    additionalClasses: PropTypes.string.tag({
      label: "Additional Classes",
    }),
    lazyLoad: PropTypes.bool.tag({
      label: "Lazy Load",
    }),
  }),
};

export default RevContent;