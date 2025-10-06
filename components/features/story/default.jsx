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
import CountIcon from "~/resources/images/Camera.png";
import ArticleFacebook from "~/resources/icons/ArticleFacebook";
import ArticleLinkedIn from "~resources/icons/ArticleLinkedIn";
import ArticleInstagram from "~/resources/icons/ArticleInstagram";
import ArticleTwitter from "~/resources/icons/ArticleTwitter";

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
    enableSubheading,
    enableMultimedia,
    enableSocialMedia,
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
      //console.log(JSON.stringify(newItems) + '+++items+++');


      // {story.content_elements.map((item, index) => {
      //     const urls = item.content_elements
      //         .map((el) => el.url)
      //         .filter(Boolean);
      // })}
      return uniqueItems;
    });
    // eslint-disable-next-line
  }, [story]);

  const handleLoadMore = () => {
    setCurrentOffset((prev) => prev + Number(size));
  };

  const renderItem = (item, index) => {
    const isVertical = layouts[layout].vertical;
    const showImage = layouts[layout].articleImage;
    const showNumber = layouts[layout].articleCount;
    const showCategory = layouts[layout].articleSummary;
    const showSubcategory = layouts[layout].subheading;
    const showDivider = layouts[layout].divider;

    const urls = item?.content_elements
               .map((el) => el.url)
               .filter(Boolean);
    console.log(JSON.stringify(enableMultimedia) + '+++multimedia+++');

    const imageUrl = (enableMultimedia ? urls[0] : item?.promo_items?.basic?.url) || DefaultImage;

    //const imageUrl = item?.promo_items?.basic?.url || DefaultImage;
    const headline = truncateByCharacters(item?.headlines?.basic, 70);
    const subtitle = truncateByCharacters(
      item?.promo_items?.basic?.subtitle,
      50
    );
    const year = dateType === "Date Format 2 (DD MMMM YYYY)";
    const date = formatToDayLabel(
      item?.publish_date || item?.display_date,
      year
    );

    if (!isVertical) {
      return (
        <div key={item._id || index} className={layouts[layout].classes}>
          {showImage && <img src={imageUrl} alt={headline} />}
          {layouts[layout].count === true && (
              <div className="count-list">
                <img
                  src={CountIcon}
                  alt="count"
                  className="count-icon"
                />
                <p>{urls?.length}</p>
              </div>
            )}
          <a className="redirect-link" href={generatePath(item?.canonical_url)}>
            <h4>{headline}</h4>
          </a>
          {(showSubcategory || enableSubheading) && <p>{subtitle}</p>}
          <div className="beacon-article-summary">
            {enablePublicationName}
            {enablePublicationName && <p>{findParent(item)}</p>}
            {enableCategoryName && <p>{findCategory(item)}</p>}
            {enableDate && <p>{date}</p>}
          </div>
          {enableSocialMedia && (
              <div className="d-flex align-center gap margin-top tbn-social-media-icons">
                <ArticleFacebook /> <ArticleLinkedIn /> <ArticleTwitter />
                <ArticleInstagram />
              </div>
          )}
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
            {!showNumber && (showSubcategory || enableSubheading) && (
              <p>{subtitle}</p>
            )}
            {showCategory && (
              <div className="beacon-article-summary vertical-news-details">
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
    dateType: PropTypes.oneOf([
      "Date Format 1 (MM/DD/YYYY)",
      "Date Format 2 (DD MMMM YYYY)",
    ]).tag({
      label: "Date Type",
      description: "Type 1(Month Date), Type 2(Month Date, Year)",
      defaultValue: "Date Format 1 (MM/DD/YYYY)",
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
    enableSubheading: PropTypes.bool.tag({
      label: "Enable Sub Heading",
      defaultValue: false,
    }),
    enableMultimedia: PropTypes.bool.tag({
      label: "Enable Multimedia",
      defaultValue: false,
    }),
    enableSocialMedia: PropTypes.bool.tag({
      label: "Enable Social Media",
      defaultValue: false,
    }),
  }),
};

Story.label = "Story Feed";

export default Story;
