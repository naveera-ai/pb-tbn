import React from "react";
import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import { useFusionContext } from "fusion:context";
import "./default.scss";
import { generatePath, findByUrl, getFullPath } from "../../../helpers/utils";
import { sections } from "../../../config/section-data";

const Heading = ({ customFields }) => {
  const { heading, newsUrl, subHeading } = customFields;
  const { requestUri } = useFusionContext();

  let path = getFullPath(requestUri).replace(/\/$/, "");
  const section = findByUrl(sections, path);

  return (
    <div className="container">
      <div
        className={heading ? "row news-details-header" : "news-details-header"}>
        <div className="col-xs-12 col-md-12">
          <div className="beacon-divider-new"></div>
        </div>
        <div
          className={`${
            newsUrl ? "col-xs-6" : "col-xs-12"
          } col-md-10 news-details-header-title`}>
          <h2 className="beacon-feature-title">
            {newsUrl ? (
              <a href={generatePath(newsUrl)}>{heading || section?.name}</a>
            ) : (
              heading || section?.name
            )}
            {subHeading && (
              <span className="news-details-header-subtitle">{subHeading}</span>
            )}
          </h2>
        </div>
      </div>
    </div>
  );
};

Heading.propTypes = {
  customFields: PropTypes.shape({
    heading: PropTypes.string.tag({
      label: "Heading Text",
      defaultValue: "",
    }),
    subHeading: PropTypes.string.tag({
      label: "Sub Heading Text",
      defaultValue: "",
    }),
    newsUrl: PropTypes.string.tag({
      label: "URL",
      defaultValue: "",
    }),
    newsUrl: PropTypes.string.tag({
      label: "URL",
      defaultValue: "",
    }),
  }),
};

Heading.label = "Heading";

export default Consumer(Heading);
