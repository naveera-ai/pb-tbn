import React from "react";
import PropTypes from "prop-types";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import layouts from "./layouts.json";
import "./style.scss";
import {
  findCategory,
  findParent,
  formatToDayLabel,
  getFullPath,
  truncateByCharacters,
} from "../../../helpers/utils";

const Story = ({ customFields }) => {
  const {
    contentSource,
    layout,
    size,
    offset,
    sectionId,
    collectionId,
    excludeSections,
    type,
  } = customFields;

  // Main stories
  const { requestUri } = useFusionContext();
  const story = useContent({
    source: contentSource,
    query: {
      section: sectionId || getFullPath(requestUri),
      collectionId: collectionId,
      excludeSections: excludeSections,
      type: type,
      size,
      offset,
      limit: size,
    },
  });

  return (
    <div className="container">
      <div className="row news-section">
        {layouts[layout].vertical === false
          ? story?.content_elements.map((item, index) => (
              <div key={index} className={layouts[layout].classes}>
                {layouts[layout].image && item?.promo_items?.basic?.url && (
                  <img src={item?.promo_items?.basic?.url} />
                )}
                <h4>{truncateByCharacters(item?.headlines?.basic, 70)}</h4>
                <div className="banner-news-details">
                  <p>{findParent(item)}</p>|<p>{findCategory(item)}</p>|
                  <p>
                    {formatToDayLabel(
                      item?.first_publish_date || item?.display_date
                    )}
                  </p>
                </div>
              </div>
            ))
          : story?.content_elements.map((item, index) => (
              <div key={index} className={layouts[layout].classes}>
                <div
                  className={
                    layouts[layout].divider
                      ? "btn-most-popular-news-item row"
                      : "btn-most-popular-news-item row"
                  }
                >
                  {layouts[layout].number === false && (
                    <div className="col-xs-2 col-sm-2 col-md-5 viewpoint-images">
                      {layouts[layout].image &&
                        item?.promo_items?.basic?.url && (
                          <>
                          {/* This is first part */}
                          <img src={item?.promo_items?.basic?.url} className={ layouts[layout].number === false &&
                      layouts[layout].subcategory === true ? "img-render-home" : "img-render-publication" } />
                          </>
                          
                        )}
                    </div>
                  )}
                  <div
                    className={
                      layouts[layout].number
                        ? "col-md-12 vertical-section-content latest-news-index"
                        : "col-xs-10 col-sm-10 col-md-7 vertical-section-content"
                    }
                  >
                    {layouts[layout].number && (
                      <h2 className="latest-news-id">{index + 1}</h2>
                    )}
                    <h4
                      className={`${
                        layouts[layout].number
                          ? "vertical-news-header headline-unboned"
                          : "vertical-news-header"
                      }`}
                    >
                      {/* This is second part */}
                      {truncateByCharacters(item?.headlines?.basic, 70)}
                    </h4>
                    {layouts[layout].number === false &&
                      layouts[layout].subcategory === true && (
                        <p>
                          {truncateByCharacters(
                            item?.promo_items?.basic?.subtitle,
                            50
                          )}
                        </p>
                      )}
                    {layouts[layout].category && (
                      
                      <div className="banner-news-details vertical-news-details">
                        {/* This is third part */}
                        <p>{findParent(item)}</p>|<p>{findCategory(item)}</p>|
                        <p>
                          {formatToDayLabel(
                            item?.first_publish_date || item?.display_date
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="col-xs-12 col-md-12 full-width-divider">
                    {layouts[layout].number && (
                      <div className="divider-icon"></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
};

Story.propTypes = {
  customFields: PropTypes.shape({
    contentSource: PropTypes.oneOf([
      "collections",
      "stories-by-section",
      "latest-post",
      "clavis",
    ]),
    layout: PropTypes.oneOf(Object.keys(layouts)),
    sectionId: PropTypes.string,
    collectionId: PropTypes.string,
    excludeSections: PropTypes.string,
    type: PropTypes.string,
    size: PropTypes.string.isRequired,
    offset: PropTypes.string.isRequired,
  }),
};

Story.label = "Story";

export default Story;
