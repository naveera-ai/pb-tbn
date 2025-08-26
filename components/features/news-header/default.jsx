import React from "react";
import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import ArrowRight from "~/resources/images/arrow-right.svg";
import "./default.scss";
import { generatePath } from "../../../helpers/utils";

const NewsHeader = ({ customFields }) => {
  const { newsHeader, newsUrl } = customFields;

  return (
    <div className="container">
      <div className="row news-details-header">
        <div className="col-xs-6 col-md-10 news-details-header-title">
          <h2 className="">
            <b>{newsHeader}</b>
          </h2>
        </div>
        {newsUrl && (
          <div className="col-xs-6 col-md-2 see-all-link">
            <a href={(newsUrl) => generatePath(newsUrl)}>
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
    contentSource: PropTypes.contentConfig(["ans-feed", "ans-feed-custom"]).tag(
      {
        label: "Content Source",
      }
    ),
    newsHeader: PropTypes.string.tag({
      label: "Heading Text",
      defaultValue: "",
    }),
    newsUrl: PropTypes.string.tag({
      label: "News URL",
      defaultValue: "/",
    }),
  }),
};

NewsHeader.label = "Heading";

export default Consumer(NewsHeader);
