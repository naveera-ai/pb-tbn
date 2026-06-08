import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import { ENVIRONMENT, DOMAIN_NAME } from "fusion:environment";
import layouts from "./layouts.json";
import "./style.scss";
import {
  findCategory,
  findParent,
  formatToDayLabel,
  handleRedirect,
  getFullPath,
  truncateByCharacters,
  imageSizes,
  getImageValues,
} from "../../../helpers/utils";
import DefaultImage from "~/resources/images/default-image.svg";
import SocialShare from "../social-share/default";
import Loader from "../global/loader";
import BasicImageV2 from "../../global/images/basic-image-v2/";
import CameraIcon from "../../../resources/icons/CameraIcon";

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
    enableSocialMedia,
    enableAuthorName,
    isArticle,
    enablePassedDate,
    excludeTags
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
    excludeTags:excludeTags,
    documentID: isArticle ? (globalContent?._id ?? null) : null,
  };

  const story = useContent({
    source: contentSource,
    query,
  });

  // Reset the rendered list whenever the query identity changes (navigation,
  // customFields edits, etc.). Without this, stale items from a previous
  // useContent emission (e.g. SSR-baked payload, cached prior page) bleed
  // into the next render via the dedupe-merge below and the rail renders
  // more rows than `size`.
  useEffect(() => {
    setItems([]);
    setHasMore(true);
    setLoading(false);
    setCurrentOffset(Number(initialOffset));
  }, [
    contentSource,
    sectionId,
    collectionId,
    excludeSections,
    type,
    size,
    initialOffset,
    excludeTags,
    requestUri,
    isArticle,
    globalContent?._id,
  ]);

  useEffect(() => {
    const newItems = story?.content_elements || [];
    setHasMore(newItems.length === Number(size));
    setItems((prev) => {
      // First page of the current query: always show exactly what the API
      // returned. Replace, never merge — this is what guarantees the rail
      // size matches `size` across SSR/CSR re-emissions.
      if (currentOffset === Number(initialOffset)) return newItems;
      // Load More: append the new page and dedupe by `_id` to defend against
      // overlapping windows from publish_date:desc sort drift.
      const allItems = [...prev, ...newItems];
      return Array.from(
        new Map(allItems.map((item) => [item._id, item])).values(),
      );
    });
    setLoading(false);
    // eslint-disable-next-line
  }, [story]);

  const handleLoadMore = () => {
    setLoading(true);
    setCurrentOffset((prev) => prev + Number(size));
  };

  const renderItem = (item, index) => {
    const isVertical = layouts[layout]?.vertical;
    const showImage = layouts[layout]?.articleImage;
    const showNumber = layouts[layout]?.articleCount;
    const showCategory = layouts[layout]?.articleSummary;
    const showSubcategory = layouts[layout]?.subheading;
    const obituaries = layouts[layout]?.obituaries;
    const showDivider = layouts[layout]?.divider;
    const authorName = item?.credits?.by?.[0]?.name.replace(/^By\s+/i, "");

    let urls;

    if (contentSource == "clavis") {
      urls = urls =
        item?.promo_items?.basic?.additional_properties?.resizeUrl &&
          item?.promo_items?.basic?.additional_properties?.resizeUrl !==
          "undefined"
          ? `${DOMAIN_NAME}/${item?.promo_items?.basic?.additional_properties?.resizeUrl}`
          : DefaultImage;
    } else {
      urls = item?.content_elements
        ?.map((el) => el.type == "image" && el.url)
        .filter(Boolean);
    }

    const headline = item?.headlines?.basic;
    const subtitle = truncateByCharacters(
      item.description?.basic || item?.subheadlines?.basic,
      enablePassedDate ? 30 : 50,
    );
    const year = dateType === "Date Format 2 (MMMM DD,YYYY)";
    const selectedDate = enablePassedDate
      ? item?.display_date
      : item?.publish_date || item?.display_date;

    const date = selectedDate ? formatToDayLabel(selectedDate, year) : "";

    const path = item?.canonical_url;
    const isGalleryPage = window.location.href.includes("/gallery/");
    const newPath =
      path && typeof path === "string" && isGalleryPage
        ? path.replace(/^\/photos/, "")
        : path || "";

    const image = getImageValues(item) || "";

    if (!isVertical) {
      return (
        <div key={item._id || index} className={layouts[layout].classes}>
          {showImage &&
            (image?.additional_properties ? (
              <BasicImageV2
                displayCaption={false}
                imageSizes={imageSizes}
                imageObject={{ ...image }}
                published={image?.additional_properties?.published}
                publishDate={image?.created_date || image?.last_updated_date}
                onClick={() =>
                  handleRedirect(
                    requestUri,
                    newPath,
                  )
                }
              />
            ) : (
              <img
                src={DefaultImage}
                onClick={() =>
                  handleRedirect(
                    requestUri,
                    newPath,
                  )
                }
                className="redirect-link"
                alt={headline}
              />
            ))}
          {layouts[layout].count === true && urls.length > 0 && (
            <div className="count-list">
              <CameraIcon />
              <p>{urls?.length}</p>
            </div>
          )}
          <div className="beacon-article-summary">
            {enablePublicationName && findParent(item) && (
              <p
                className="publication-name-small"
                style={{ marginTop: "10px" }}>
                {findParent(item)}
              </p>
            )}
          </div>
          <h4
            className="story-title-card redirect-link"
            onClick={() => handleRedirect(requestUri, newPath)}>
            {headline}
          </h4>

          {(showSubcategory || enableSubheading) && subtitle && (
            <p>{subtitle}</p>
          )}
          <div className="beacon-article-summary">
            {enableCategoryName && findCategory(item) && (
              <p>{findCategory(item)}</p>
            )}
            {enableDate && <p>{date}</p>}
          </div>
          {enableSocialMedia && (
            <SocialShare
              item={item}
              customFields={{
                networks: ["facebook", "twitter", "linkedin", "instagram"],
              }}
            />
          )}
        </div>
      );
    }

    if (obituaries) {
      return (
        <div key={item._id || index} className={layouts[layout].classes}>
          <div className="btn-most-popular-news-item row">
            <div className="col-xs-5 col-sm-2 col-md-4 viewpoint-images">
              {showImage &&
                (image?.additional_properties && contentSource != "clavis" ? (
                  <BasicImageV2
                    displayCaption={false}
                    imageSizes={imageSizes}
                    imageObject={{ ...image }}
                    published={image?.additional_properties?.published}
                    publishDate={
                      image?.created_date || image?.last_updated_date
                    }
                    onClick={() =>
                      handleRedirect(requestUri, item?.canonical_url)
                    }
                  />
                ) : (
                  <img
                    src={urls || DefaultImage}
                    alt={""}
                    className="redirect-link"
                    style={{ objectFit: "contain" }}
                    onClick={() =>
                      handleRedirect(
                        requestUri,
                        item?.canonical_url,
                        item?.websites?.tbt ? "tbt" : "beacon-media",
                      )
                    }
                  />
                ))}
            </div>
            <div className="col-xs-7 col-sm-10 col-md-8 vertical-section-content">
              <h4
                className="redirect-link vertical-news-header"
                onClick={() => handleRedirect(requestUri, item?.canonical_url)}>
                <span className="latest-news-headline obituaries-headline">
                  {headline}
                </span>
              </h4>

              {!showNumber && (showSubcategory || enableSubheading) && (
                <p className={enablePassedDate ? "obituaries-subtitle" : ""}>
                  {subtitle}
                </p>
              )}
              {enablePassedDate && (
                <span className="obituaries-category">
                  {findCategory(item)}
                </span>
              )}
              {enableAuthorName && authorName && (
                <p className="story-author">By {authorName}</p>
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
              {showDivider && items.length != Number(index) + Number(1) && (
                <div className="divider-icon"></div>
              )}
            </div>
          </div>
        </div>
      );
    }
    return (
      <div key={item._id || index} className={layouts[layout].classes}>
        <div className="btn-most-popular-news-item row">
          <div
            className={
              showNumber || contentSource === "clavis"
                ? "col-md-7 col-xs-7 vertical-section-content latest-news-index"
                : "col-xs-7 col-sm-10 col-md-8 vertical-section-content"
            }>
            <h4
              className={`redirect-link vertical-news-header${showNumber ? " headline-unboned" : ""
                }`}
              onClick={() => handleRedirect(requestUri, item?.canonical_url)}>
              <span className="latest-news-headline">
                <span className="latest-news-id">{index + 1}</span>
                {headline}
              </span>
            </h4>

            {!showNumber && (showSubcategory || enableSubheading) && (
              <p className={enablePassedDate ? "obituaries-subtitle" : ""}>
                {subtitle}
              </p>
            )}
            {enablePassedDate && (
              <span className="obituaries-category">{findCategory(item)}</span>
            )}
            {enableAuthorName && authorName && (
              <p className="story-author">By {authorName}</p>
            )}
            {showCategory && (
              <div className="beacon-article-summary vertical-news-details">
                {enablePublicationName && <p>{findParent(item)}</p>}
                {enableCategoryName && <p>{findCategory(item)}</p>}
                {enableDate && <p>{date}</p>}
              </div>
            )}
          </div>
          {!showNumber && (
            <div className="col-xs-5 col-sm-2 col-md-4 viewpoint-images">
              {showImage &&
                (image?.additional_properties && contentSource != "clavis" ? (
                  <BasicImageV2
                    displayCaption={false}
                    imageSizes={imageSizes}
                    imageObject={{ ...image }}
                    published={image?.additional_properties?.published}
                    publishDate={
                      image?.created_date || image?.last_updated_date
                    }
                    onClick={() =>
                      handleRedirect(
                        requestUri,
                        item?.canonical_url,
                      )
                    }
                  />
                ) : (
                  <img
                    src={urls || DefaultImage}
                    alt={""}
                    className="redirect-link"
                    style={{ objectFit: "contain" }}
                    onClick={() =>
                      handleRedirect(
                        requestUri,
                        item?.canonical_url,
                      )
                    }
                  />
                ))}
            </div>
          )}
          <div className="col-xs-12 col-md-12 full-width-divider">
            {showDivider && items.length != Number(index) + Number(1) && (
              <div className="divider-icon"></div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="container">
      <div className="d-flex flex-wrap news-section">
        {items?.map(renderItem)}
      </div>
      {hasMore && enableLoadMore && !loading && items?.length > 0 && (
        <div className="col-md-12 load-more">
          <button onClick={handleLoadMore}>Load More</button>
        </div>
      )}
      {loading && (
        <div className="col-md-12 load-more">
          <Loader />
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
    excludeTags: PropTypes.string.tag({
      label: "Exclude Tags",
      defaultValue: "",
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
    enableSocialMedia: PropTypes.bool.tag({
      label: "Enable Social Media",
      defaultValue: false,
    }),
    enablePassedDate: PropTypes.bool.tag({
      label: "Enable Passed Date",
      defaultValue: false,
    }),
    isArticle: PropTypes.bool.tag({
      label: "Article",
      defaultValue: false,
    }),
    enableAuthorName: PropTypes.bool.tag({
      label: "Enable Author Name",
      defaultValue: false,
    }),
  }),
};

Story.label = "Story Feed";

export default Story;
