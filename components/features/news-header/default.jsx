import React from "react";
import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import { useFusionContext } from "fusion:context";
import ArrowRight from "~/resources/images/arrow-right.svg";
import "./default.scss";
import { generatePath, findByUrl, getFullPath } from "../../../helpers/utils";
import { sections } from "../../../config/section-data";

const NewsHeader = ({ customFields }) => {
  const { newsHeader, newsUrl } = customFields;
  const { requestUri } = useFusionContext();

  let path = getFullPath(requestUri).replace(/\/$/, "");
  const section = findByUrl(sections, path);

  return (
    <div className="container">
      <div className="row news-details-header">
        <div
          className={`${
            newsUrl ? "col-xs-6" : "col-xs-12"
          } col-md-10 news-details-header-title`}>
          <h2 className="beacon-feature-title">
            {newsHeader || section?.name}
          </h2>
        </div>
        {newsUrl && (
          <div className="col-xs-6 col-md-2 see-all-link">
            <a href={generatePath(newsUrl)}>
              See all <img src={ArrowRight} alt="Arrow Right" />
            </a>
          </div>
        )}
        <div className="col-xs-12 col-md-12">
          <div className="beacon-divider-icon"></div>
        </div>
      </div>
    </div>
  );
};

NewsHeader.propTypes = {
  customFields: PropTypes.shape({
    newsHeader: PropTypes.string.tag({
      label: "Heading Text",
      defaultValue: "",
    }),
    newsUrl: PropTypes.string.tag({
      label: "News URL",
      defaultValue: "",
    }),
  }),
};

NewsHeader.label = "Heading";

export default Consumer(NewsHeader);
