import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import layouts from "./layouts.json";
import "./style.scss";
import {
  findCategory,
  findParent,
  formatToDayLabel,
  generatePath,
  getFullPath,
  truncateByCharacters,
} from "../../../helpers/utils";
import DefaultImage from "~/resources/images/default-image.svg";

const Story = ({ customFields }) => {
  const {
    contentSource,
    layout,
    size,
    offset: initialOffset,
    sectionId,
    collectionId,
    excludeSections,
    type,
    enableLoadMore,
  } = customFields;

  const [currentOffset, setCurrentOffset] = useState(Number(initialOffset));
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);

  const { requestUri } = useFusionContext();
  const query = {
    section: sectionId || getFullPath(requestUri),
    collectionId: collectionId,
    excludeSections: excludeSections,
    type: type,
    size,
    offset: currentOffset,
    limit: size,
  };

  const story = useContent({
    source: contentSource,
    query,
  });

  useEffect(() => {
    const newItems = story?.content_elements || [];
    setHasMore(newItems.length === Number(size));
    setItems((prev) => {
      // Avoid duplicates by _id
      const allItems = [...prev, ...newItems];
      const uniqueItems = Array.from(
        new Map(allItems.map((item) => [item._id, item])).values()
      );
      return uniqueItems;
    });
    // eslint-disable-next-line
  }, [story]);

  const handleLoadMore = () => {
    setCurrentOffset((prev) => prev + Number(size));
  };

  return (
    <div className="container">
      <div className="d-flex flex-wrap row news-section">
        {layouts[layout].vertical === false
          ? items.map((item, index) => (
              <div key={index} className={layouts[layout].classes}>
                {layouts[layout].articleImage && (
                  <img src={item?.promo_items?.basic?.url || DefaultImage} />
                )}
                <a
                  className="redirect-link"
                  href={generatePath(item?.canonical_url)}>
                  <h4>{truncateByCharacters(item?.headlines?.basic, 70)}</h4>
                </a>
                <div className="beacon-article-summary">
                  <p>{findParent(item)}</p>
                  <p>{findCategory(item)}</p>
                  <p>
                    {formatToDayLabel(
                      item?.first_publish_date || item?.display_date
                    )}
                  </p>
                </div>
              </div>
            ))
          : items.map((item, index) => (
              <div key={index} className={layouts[layout].classes}>
                <div
                  className={
                    layouts[layout].divider
                      ? "btn-most-popular-news-item row"
                      : "btn-most-popular-news-item row"
                  }>
                  {layouts[layout].articleCount === false && (
                    <div className="col-xs-12 col-sm-2 col-md-4 viewpoint-images">
                      {layouts[layout].articleImage && (
                        <img
                          src={item?.promo_items?.basic?.url || DefaultImage}
                        />
                      )}
                    </div>
                  )}
                  <div
                    className={
                      layouts[layout].articleCount
                        ? "col-md-12 vertical-section-content latest-news-index"
                        : "col-xs-12 col-sm-10 col-md-8 vertical-section-content"
                    }>
                    {layouts[layout].articleCount && (
                      <h2 className="latest-news-id">{index + 1}</h2>
                    )}
                    <a
                      className="redirect-link"
                      href={generatePath(item?.canonical_url)}>
                      <h4
                        className={`${
                          layouts[layout].articleCount
                            ? "vertical-news-header headline-unboned"
                            : "vertical-news-header"
                        }`}>
                        {truncateByCharacters(item?.headlines?.basic, 70)}
                      </h4>
                    </a>
                    {layouts[layout].articleCount === false &&
                      layouts[layout].subheading === true && (
                        <p>
                          {truncateByCharacters(
                            item?.promo_items?.basic?.subtitle,
                            50
                          )}
                        </p>
                      )}
                    {layouts[layout].articleSummary && (
                      <div className="beacon-article-summary vertical-news-details">
                        {/* This is third part */}
                        <p>{findParent(item)}</p>
                        <p>{findCategory(item)}</p>
                        <p>
                          {formatToDayLabel(
                            item?.first_publish_date || item?.display_date
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="col-xs-12 col-md-12 full-width-divider">
                    {layouts[layout].divider && (
                      <div className="divider-icon"></div>
                    )}
                  </div>
                </div>
              </div>
            ))}
      </div>
      {hasMore && enableLoadMore && (
        <div className="col-md-12 load-more">
          <button onClick={handleLoadMore}>Load More</button>
        </div>
      )}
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
    enableLoadMore: PropTypes.bool.tag({
      label: "Enable Load More",
      defaultValue: false,
    }),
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
