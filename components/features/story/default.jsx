import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import { ENVIRONMENT } from "fusion:environment";
import layouts from "./layouts.json";
import "./style.scss";
import {
  findCategory,
  findParent,
  formatToDayLabel,
  handleRedirect,
  getFullPath,
  truncateByCharacters,
} from "../../../helpers/utils";
import DefaultImage from "~/resources/images/default-image.svg";
import CountIcon from "~/resources/images/Camera.png";
import ArticleFacebook from "~/resources/icons/ArticleFacebook";
import ArticleLinkedIn from "~resources/icons/ArticleLinkedIn";
import ArticleInstagram from "~/resources/icons/ArticleInstagram";
import ArticleTwitter from "~/resources/icons/ArticleTwitter";
import { SOCIAL_SHARE_BASE } from "fusion:environment";

const Story = ({ customFields }) => {
  const { globalContent } = useFusionContext();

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
    enableAuthorName,
    isArticle,
  } = customFields;

  const [currentOffset, setCurrentOffset] = useState(Number(initialOffset));
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const { requestUri } = useFusionContext();
  const query = {
    section: sectionId || getFullPath(requestUri),
    collectionId: collectionId,
    excludeSections: excludeSections,
    type: type,
    size,
    offset: currentOffset,
    limit: size,
    documentID: isArticle ? globalContent?._id ?? null : null,
  };

  isArticle && console.log("documentID", query.documentID);

  const story = useContent({
    source: contentSource,
    query,
  });

  const isMobile =
    typeof navigator !== "undefined" &&
    /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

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
    setLoading(false);
    // eslint-disable-next-line
  }, [story]);

  const handleLoadMore = () => {
    setLoading(true);
    setCurrentOffset((prev) => prev + Number(size));
  };

  const handleSocialShare = (item, network) => {
    const canonicalWebsite = item.canonical_website;
    const canonicalUrl = item.canonical_url;
    const title = item.headlines?.basic || "";

    if (!canonicalWebsite || !canonicalUrl) return;

    const fullUrl = `https://${canonicalWebsite}.com${canonicalUrl}`;
    const baseUrl = SOCIAL_SHARE_BASE[network];

    if (!baseUrl) return;

    if (network === "instagram") {
      if (
        typeof navigator !== "undefined" &&
        /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
      ) {
        window.location.href = `${baseUrl}${encodeURIComponent(fullUrl)}`;

        setTimeout(() => {
          if (typeof navigator !== "undefined" && navigator.clipboard) {
            navigator.clipboard
              .writeText(fullUrl)
              .then(() =>
                console.log("Link copied! Share it on Instagram manually.")
              )
              .catch(() => console.log("Could not copy link."));
          }
        }, 500);
      }
      return;
    }

    const shareUrl =
      network === "twitter"
        ? `${baseUrl}${encodeURIComponent(fullUrl)}&text=${encodeURIComponent(
            title
          )}`
        : `${baseUrl}${encodeURIComponent(fullUrl)}`;

    const width = 600;
    const height = 500;
    const left = window.screenX + (window.outerWidth - width) / 2;
    const top = window.screenY + (window.outerHeight - height) / 2;

    window.open(
      shareUrl,
      `${network}-share-dialog`,
      `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=yes`
    );
  };

  const renderItem = (item, index) => {
    const isVertical = layouts[layout].vertical;
    const showImage = layouts[layout].articleImage;
    const showNumber = layouts[layout].articleCount;
    const showCategory = layouts[layout].articleSummary;
    const showSubcategory = layouts[layout].subheading;
    const showDivider = layouts[layout].divider;
    const authorName = item?.credits?.by?.[0]?.name;

    const urls = item?.content_elements.map((el) => el.url).filter(Boolean);

    const imageUrl =
      (enableMultimedia ? urls[0] : item?.promo_items?.basic?.url) ||
      DefaultImage;
    const headline = truncateByCharacters(item?.headlines?.basic, 70);
    const subtitle = truncateByCharacters(item?.subheadlines?.basic, 50);
    const year = dateType === "Date Format 2 (MMMM DD,YYYY)";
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
              <img src={CountIcon} alt="count" className="count-icon" />
              <p>{urls?.length}</p>
            </div>
          )}
          <h4
            className="redirect-link"
            onClick={() => handleRedirect(requestUri, item?.canonical_url)}>
            {headline}
          </h4>

          {(showSubcategory || enableSubheading) && subtitle && (
            <p>{subtitle}</p>
          )}
          <div className="beacon-article-summary">
            {enablePublicationName && findParent(item) && (
              <p>{findParent(item)}</p>
            )}
            {enableCategoryName && findCategory(item) && (
              <p>{findCategory(item)}</p>
            )}
            {enableAuthorName && authorName && (
              <p className="story-author">By {authorName}</p>
            )}
            {enableDate && <p>{date}</p>}
          </div>
          {enableSocialMedia && (
            <div className="d-flex align-center gap margin-top tbn-social-media-icons">
              <div
                onClick={() => handleSocialShare(item, "facebook")}
                className="more-item">
                <ArticleFacebook />
              </div>

              <div
                onClick={() => handleSocialShare(item, "twitter")}
                className="more-item">
                <ArticleTwitter />
              </div>

              <div
                onClick={() => handleSocialShare(item, "linkedin")}
                className="more-item">
                <ArticleLinkedIn />
              </div>
              {isMobile && (
                <div
                  onClick={() => handleSocialShare(item, "instagram")}
                  className="more-item">
                  <ArticleInstagram />
                </div>
              )}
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
              {showImage && (
                <img
                  src={imageUrl}
                  alt={headline}
                  className="redirect-link"
                  onClick={() =>
                    handleRedirect(requestUri, item?.canonical_url)
                  }
                />
              )}
            </div>
          )}
          <div
            className={
              showNumber
                ? "col-md-12 vertical-section-content latest-news-index"
                : "col-xs-12 col-sm-10 col-md-8 vertical-section-content"
            }>
            {showNumber && <h2 className="latest-news-id">{index + 1}</h2>}

            <h4
              className={`redirect-link vertical-news-header${
                showNumber ? " headline-unboned" : ""
              }`}
              onClick={() => handleRedirect(requestUri, item?.canonical_url)}>
              {headline}
            </h4>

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

  const basePath =
    ENVIRONMENT === "localhost" || ENVIRONMENT?.includes("sandbox")
      ? "/pf"
      : "";

  return (
    <div className="container">
      <div className="d-flex flex-wrap row news-section">
        {items.map(renderItem)}
      </div>
      {hasMore && enableLoadMore && !loading && (
        <div className="col-md-12 load-more">
          <button onClick={handleLoadMore}>Load More</button>
        </div>
      )}
      {loading && (
        <div className="col-md-12 load-more">
          <img
            src={`${basePath}/resources/icons/DoubleCircularLoader.gif`}
            alt="Loading..."
            className="loading-gif"
          />
        </div>
      )}
    </div>
  );
};

Story.propTypes = {
  globalContent: PropTypes.object,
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
      "Date Format 2 (MMMM DD,YYYY)",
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
    isArticle: PropTypes.bool.tag({
      label: "Article",
      defaultValue: false,
    }),
  }),
};

Story.label = "Story Feed";

export default Story;
