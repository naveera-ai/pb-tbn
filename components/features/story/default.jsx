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
import FacebookIcon from "~/resources/images/socialIcons/facebook.svg";
import YoutubeIcon from "~/resources/images/socialIcons/youtube.svg";
import InstagramIcon from "~/resources/images/socialIcons/instagram.svg";
import XIcon from "~/resources/images/socialIcons/twitter.svg";
import LinkedInIcon from "~/resources/images/socialIcons/linkedin.svg";
import CountIcon from "../../../resources/images/Camera.png";

const SocialIcons = () => (
  <div className="social-icons">
    <a href="#" aria-label="Share on Facebook">
      <img src={FacebookIcon} alt="Facebook" />
    </a>
    <a href="#" aria-label="Share on X (Twitter)">
      <img src={XIcon} alt="Twitter/X" />
    </a>
    <a href="#" aria-label="Share on LinkedIn">
      <img src={LinkedInIcon} alt="LinkedIn" />
    </a>
    <a href="#" aria-label="Follow on Instagram">
      <img src={InstagramIcon} alt="Instagram" />
    </a>
    <a href="#" aria-label="Follow on YouTube">
      <img src={YoutubeIcon} alt="YouTube" />
    </a>
  </div>
);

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
    showPublicationName,
    showCategoryName,
    showRelativeDate,
    showNumericDate,
    showSocialIcons,
    showDescription,
    showImageCount,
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

  const getDescription = (item) => {
    if (!item) return "";
    if (item.description?.basic) {
      return item.description.basic;
    }

    if (item.subheadlines?.basic) {
      return item.subheadlines.basic;
    }
    if (item.content_elements?.length) {
      const firstTextBlock = item.content_elements.find(
        (el) => el.type === "text" && el.content
      );
      if (firstTextBlock) {
        return firstTextBlock.content;
      }
    }

    return "";
  };

  //function to render date
  const renderDate = (item) => {
    const date = item?.first_publish_date || item?.display_date;
    if (!date) return null;

    if (showRelativeDate) {
      return formatToDayLabel(date);
    }
    if (showNumericDate) {
      const d = new Date(date);
      return d.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }
    return null;
  };

  // Meta details component
  const MetaDetails = ({ item }) => (
    <div className="banner-news-details">
      {showPublicationName && <p>{findParent(item)}</p>}
      {showCategoryName && <p>{findCategory(item)}</p>}
      <p>{renderDate(item)}</p>
    </div>
  );

  //helper for counting images in a story
  const getImageCount = (item) => {
    let count = 0;
    if (item?.promo_items?.basic?.url) {
      count += 1;
    }

    if (item?.content_elements) {
      count += item.content_elements.filter(
        (el) => el.type === "image" && el.url
      ).length;
    }

    return count;
  };

  return (
    <div className="container">
      <div className="d-flex flex-wrap row news-section gap-3">
        {!layouts[layout].vertical
          ? story?.content_elements?.map((item, index) => (
              <div key={index} className={layouts[layout].classes}>
                {layouts[layout].image && item?.promo_items?.basic?.url && (
                  <>
                    <img src={item?.promo_items?.basic?.url} alt="" />
                    <a
                      className="redirect-link"
                      href={generatePath(item?.canonical_url)}>
                      <h3>
                        {truncateByCharacters(item?.headlines?.basic, 170)}
                      </h3>
                    </a>
                    {/* Show only numeric date */}
                    {showNumericDate && (
                      <p className="story-date">{renderDate(item)}</p>
                    )}
                    {showDescription && getDescription(item) && (
                      <div className="story-description">
                        <p>{truncateByCharacters(getDescription(item), 200)}</p>
                      </div>
                    )}
                    {showSocialIcons && (
                      <div className="social-icons-container">
                        <SocialIcons />
                      </div>
                    )}
                    <div className="banner-news-details">
                      {/* 
                        <p>{findParent(item)}</p>|<p>{findCategory(item)}</p>|
                        <p>
                          {formatToDayLabel(
                            item?.first_publish_date || item?.display_date
                          )}
                        </p> 
                      */}
                    </div>
                  </>
                )}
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
                  {layouts[layout].number === false && (
                    <div className="col-xs-12 col-sm-2 col-md-4 viewpoint-images">
                      <div className="image-wrapper">
                        {layouts[layout].image &&
                          item?.promo_items?.basic?.url && (
                            <>
                              <img
                                src={item?.promo_items?.basic?.url}
                                alt={item?.headlines?.basic || "story image"}
                              />
                              {/* image count display */}
                              {customFields.showImageCount &&
                                getImageCount(item) > 0 && (
                                  <div className="count-list">
                                    <img
                                      src={CountIcon}
                                      className="count-icon"
                                      alt="count"
                                    />
                                    <span className="count-text">
                                      {getImageCount(item)}
                                    </span>
                                  </div>
                                )}
                            </>
                          )}
                      </div>
                    </div>
                  )}
                  <div
                    className={
                      layouts[layout].number
                        ? "col-md-12 vertical-section-content latest-news-index"
                        : "col-xs-12 col-sm-10 col-md-8 vertical-section-content"
                    }>
                    {layouts[layout].number && (
                      <h2 className="latest-news-id">{index + 1}</h2>
                    )}
                    <a
                      className="redirect-link"
                      href={generatePath(item?.canonical_url)}>
                      <h4
                        className={`${
                          layouts[layout].number
                            ? "vertical-news-header headline-unboned"
                            : "vertical-news-header"
                        }`}>
                        {truncateByCharacters(item?.headlines?.basic, 70)}
                      </h4>
                      {showDescription && getDescription(item) && (
                        <div className="story-description">
                          <p>
                            {index === 0
                              ? truncateByCharacters(getDescription(item), 100)
                              : getDescription(item)}
                          </p>
                        </div>
                      )}
                    </a>
                    {layouts[layout].number === false &&
                      layouts[layout].subcategory && (
                        <div>
                          <p>
                            {truncateByCharacters(
                              item?.promo_items?.basic?.subtitle,
                              70
                            )}
                          </p>
                        </div>
                      )}
                    {/* 
                    // Uncomment below to show category details
                    // {layouts[layout].category && (
                    //   <div className="banner-news-details vertical-news-details">
                    //     <p>{findParent(item)}</p>
                    //     <span>|</span>
                    //     <p>{findCategory(item)}</p>
                    //     <span>|</span>
                    //     <p>
                    //       {formatToDayLabel(
                    //         item?.first_publish_date || item?.display_date
                    //       )}
                    //     </p>
                    //   </div>
                    // )} 
                    */}
                    {(showPublicationName ||
                      showCategoryName ||
                      showRelativeDate ||
                      showNumericDate) && <MetaDetails item={item} />}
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
    type: PropTypes.string.tag({
      label: "Type",
    }),
    size: PropTypes.string.isRequired.tag({
      label: "Size",
    }),
    offset: PropTypes.string.isRequired.tag({
      label: "Offset",
    }),
    showPublicationName: PropTypes.bool.tag({
      label: "Enable Publication Name",
    }),
    showCategoryName: PropTypes.bool.tag({
      label: "Enable Category Name",
    }),
    showRelativeDate: PropTypes.bool.tag({
      label: "Enable Relative Date",
    }),
    showNumericDate: PropTypes.bool.tag({
      label: "Enable Numeric Date",
    }),
    showSocialIcons: PropTypes.bool.tag({
      label: "Enable Social Icons",
    }),
    showDescription: PropTypes.bool.tag({
      label: "Enable Description",
    }),
    showImageCount: PropTypes.bool.tag({
      label: "Enable Image Count",
    }),
  }),
};

Story.label = "Story";

Story.defaultProps = {
  customFields: {
    showPublicationName: true,
    showCategoryName: true,
    showRelativeDate: true,
    showNumericDate: false,
    showSocialIcons: false,
    showDescription: false,
    showImageCount: false,
  },
};

export default Story;
