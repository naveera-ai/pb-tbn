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
    enableCategoryName,
    enablePublicationName,
    enableDate,
    dateType,
    enableSocialIcons,
    enableDescription,
    enableImageCount,
    enableAuthorName,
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

  const renderItem = (item, index) => {
    const isVertical = layouts[layout].vertical;
    const showImage = layouts[layout].image;
    const showNumber = layouts[layout].number;
    const showCategory = layouts[layout].category;
    const showSubcategory = layouts[layout].subcategory;
    const showDivider = layouts[layout].divider;
    const authorName = item?.credits?.by?.[0]?.name;

    const imageUrl = item?.promo_items?.basic?.url || DefaultImage;
    const headline = truncateByCharacters(item?.headlines?.basic, 70);
    const subtitle = truncateByCharacters(
      item?.promo_items?.basic?.subtitle,
      50
    );
    const year = dateType === "type1" ? false : true;
    const date = formatToDayLabel(
      item?.publish_date || item?.display_date,
      year
    );

    if (!isVertical) {
      return (
        <div key={item._id || index} className={layouts[layout].classes}>
          {showImage && <img src={imageUrl} alt={headline} />}
          <a className="redirect-link" href={generatePath(item?.canonical_url)}>
            <h4>{headline}</h4>
          </a>
          <div className="banner-news-details">
            {enableAuthorName && authorName && (
              <p className="story-author">By {authorName}</p>
            )}
            {enablePublicationName && <p>{findParent(item)}</p>}
            {enableCategoryName && <p>{findCategory(item)}</p>}
            {enableDate && <p>{date}</p>}
          </div>
        </div>
      );
    }

    return (
      <div key={item._id || index} className={layouts[layout].classes}>
        <div className="btn-most-popular-news-item row">
          {!showNumber && (
            <div className="col-xs-12 col-sm-2 col-md-4 viewpoint-images">
              {showImage && <img src={imageUrl} alt={headline} />}
            </div>
          )}
          <div
            className={
              showNumber
                ? "col-md-12 vertical-section-content latest-news-index"
                : "col-xs-12 col-sm-10 col-md-8 vertical-section-content"
            }>
            {showNumber && <h2 className="latest-news-id">{index + 1}</h2>}
            <a
              className="redirect-link"
              href={generatePath(item?.canonical_url)}>
              <h4
                className={`vertical-news-header${
                  showNumber ? " headline-unboned" : ""
                }`}>
                {headline}
              </h4>
            </a>
            {!showNumber && showSubcategory && <p>{subtitle}</p>}
            {showCategory && (
              <div className="banner-news-details vertical-news-details">
                {enablePublicationName && <p>{findParent(item)}</p>}
                {enableCategoryName && <p>{findCategory(item)}</p>}
                {enableDate && <p>{date}</p>}
              </div>
            )}
          </div>
          <div className="col-xs-12 col-md-12 full-width-divider">
            {showDivider && <div className="divider-icon"></div>}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="container">
      <div className="d-flex flex-wrap row news-section">
        {items.map(renderItem)}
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
    ]).tag({
      label: "Content Source",
    }),
    layout: PropTypes.oneOf(Object.keys(layouts)).tag({
      label: "Layout",
    }),
    enableLoadMore: PropTypes.bool.tag({
      label: "Enable Load More",
      defaultValue: false,
    }),
    sectionId: PropTypes.string.tag({
      label: "Section Id",
    }),
    collectionId: PropTypes.string.tag({
      label: "Collection Id",
    }),
    excludeSections: PropTypes.string.tag({
      label: "Exclude Sections",
    }),
    dateType: PropTypes.oneOf(["type1", "type2"]).tag({
      label: "Date Type",
      description: "Type 1(Month Date), Type 2(Month Date, Year)",
      defaultValue: "type1",
    }),
    type: PropTypes.string.tag({
      label: "Type",
    }),
    size: PropTypes.string.isRequired.tag({
      label: "Size",
    }),
    offset: PropTypes.string.isRequired.tag({
      label: "Offset",
    }),
    enablePublicationName: PropTypes.bool.tag({
      label: "Enable Publication Name",
      defaultValue: true,
    }),
    enableCategoryName: PropTypes.bool.tag({
      label: "Enable Category Name",
      defaultValue: true,
    }),
    enableDate: PropTypes.bool.tag({
      label: "Enable Date",
      defaultValue: true,
    }),
    enableSocialIcons: PropTypes.bool.tag({
      label: "Enable Social Icons",
      defaultValue: false,
    }),
    enableDescription: PropTypes.bool.tag({
      label: "Enable Description",
      defaultValue: false,
    }),
    enableImageCount: PropTypes.bool.tag({
      label: "Enable Image Count",
      defaultValue: false,
    }),
    enableAuthorName: PropTypes.bool.tag({
      label: "Enable Author Name",
      defaultValue: true,
    }),
  }),
};

Story.label = "Story";

export default Story;
