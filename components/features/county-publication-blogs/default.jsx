import React, { useState, useEffect } from "react";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import PropTypes from "prop-types";
import ArrowRight from "~/resources/images/arrow-right.svg";
import layouts from "../../../components/features/story/layouts.json";
import {
  findByUrl,
  findCategory,
  findParent,
  formatToDayLabel,
  generatePath,
  getFullPath,
  truncateByCharacters,
} from "../../../helpers/utils";
import { sections } from "~/config/section-data";
import "./default.scss";
import DefaultImage from "~/resources/images/default-image.svg";
import CountIcon from "~/resources/images/Camera.png";

const CountyPublicationsBlog = ({ customFields }) => {
  const {
    contentSource,
    sectionId,
    size,
    offset: initialOffset,
    layout,
    enableLoadMore,
    enableCategoryName,
    enablePublicationName,
    enableDate,
    dateType,
    enableSubheading,
  } = customFields;
  const [currentOffset, setCurrentOffset] = useState(Number(initialOffset));
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);

  const { requestUri } = useFusionContext();
  let path = getFullPath(requestUri).replace(/\/$/, "");
  const sectionData = findByUrl(sections, path);

  const query = { section: sectionId || path, size, offset: currentOffset };

  const result = useContent({
    source: contentSource,
    query,
  });

  let pageDetails = [];

  if (!layouts[layout].vertical) {
    pageDetails =
      sectionData?.publication?.map((pub) => ({
        name: pub.name,
        seeAllLink: pub.url,
        story: useContent({
          source: contentSource,
          query: { section: pub.url, size, initialOffset },
        }),
      })) || [];
  }

  useEffect(() => {
    if (!layouts[layout].vertical) {
      setItems(pageDetails);
    } else {
      const newItems = result?.content_elements || [];
      setHasMore(newItems.length === Number(size));
      setItems((prev) => {
        const allItems = [...prev, ...newItems];
        const uniqueItems = Array.from(
          new Map(allItems.map((item) => [item._id, item])).values()
        );
        return uniqueItems;
      });
    }
  }, [result]);

  const handleLoadMore = () => {
    setCurrentOffset((prev) => prev + Number(size));
  };

  const year = dateType === "Date Format 2 (DD MMMM YYYY)";

  console.log("items", items);

  return (
    <div className="row">
      <div className="beacon-county-publication-blogs">
        {layouts[layout].vertical == false &&
          items.length > 0 &&
          pageDetails.map((section, sectionIndex) => (
            <div className="container">
              <div
                className="tbn-county-section margin-bottom-lg "
                key={sectionIndex}>
                {section?.story?.content_elements.length > 0 && (
                  <div className="row tbn-section-header d-flex align-center flex-wrap">
                    <div className="col-xs-8 col-md-9 col-lg-10">
                      <h2 className="beacon-feature-title">{section.name}</h2>
                    </div>
                    <div className="col-xs-4 col-md-3 col-lg-2 see-all-link">
                      <a
                        href={generatePath(section.seeAllLink)}
                        className="tbn-county-see-all common-description d-flex align-center gap justify-end no-wrap">
                        See all <img src={ArrowRight} alt="Arrow Right" />
                      </a>
                    </div>
                    <div className="col-xs-12">
                      <div>
                        <div className="beacon-divider-icon w-100"></div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="tbn-section-content row">
                  {section.story?.content_elements?.map((item, index) => (
                    <div
                      className={`${layouts[layout].classes} tbn-featured-article`}
                      key={index}>
                      <div className="news-section">
                        <a
                          className="redirect-link"
                          href={generatePath(item?.canonical_url)}>
                          <h4>
                            {truncateByCharacters(item?.headlines?.basic, 70)}
                          </h4>
                        </a>
                        {enableSubheading && (
                          <p>
                            {truncateByCharacters(
                              item?.promo_items?.basic?.subtitle,
                              50
                            )}
                          </p>
                        )}
                        <div className="beacon-article-summary">
                          {enablePublicationName && <p>{findParent(item)}</p>}
                          {enableCategoryName && <p>{findCategory(item)}</p>}
                          {enableDate && (
                            <p>
                              {formatToDayLabel(
                                item?.publish_date || item?.display_date
                              )}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )) || null}
                </div>
              </div>
            </div>
          ))}

        {layouts[layout].vertical == true &&
          items?.map((item, index) => {
            const urls = item.content_elements
              .map((el) => el.url)
              .filter(Boolean);
            return (
              <div className="btn-most-popular-news-item row">
                <div key={index} className={layouts[layout].classes}>
                  <div className="col-xs-12 col-sm-2 col-md-5 blog-viewpoint-images">
                    <a
                      className="redirect-link"
                      href={generatePath(item?.canonical_url)}>
                      <img
                        src={item?.promo_items?.basic?.url || DefaultImage}
                        alt="image"
                      />
                    </a>
                    {layouts[layout].count == true && (
                      <div className="count-list">
                        <img
                          src={CountIcon}
                          alt="count"
                          className="count-icon"
                        />
                        <p>{urls?.length}</p>
                      </div>
                    )}
                  </div>
                  <div className="col-xs-12 col-sm-10 col-md-7 vertical-section-content">
                    <a
                      className="redirect-link"
                      href={generatePath(item?.canonical_url)}>
                      <h4 className="vertical-news-header">
                        {item?.headlines?.basic}
                      </h4>
                    </a>
                    {enableSubheading && (
                      <p>
                        {truncateByCharacters(
                          item?.promo_items?.basic?.subtitle,
                          50
                        )}
                      </p>
                    )}
                    <div className="beacon-article-summary vertical-news-details">
                      {enablePublicationName && <p>{findParent(item)}</p>}
                      {enableCategoryName && <p>{findCategory(item)}</p>}
                      {enableDate && (
                        <p>
                          {formatToDayLabel(
                            item?.publish_date || item?.display_date,
                            year
                          )}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        {hasMore && enableLoadMore && (
          <div className="col-md-12 load-more">
            <button onClick={handleLoadMore}>Load More</button>
          </div>
        )}
      </div>
    </div>
  );
};

CountyPublicationsBlog.propTypes = {
  customFields: PropTypes.shape({
    contentSource: PropTypes.select([
      "county-publications-blog",
      "collections",
      "stories-by-section",
    ]).tag({
      label: "Content Source",
    }),
    sectionId: PropTypes.string.tag({
      label: "Section Id",
    }),
    layout: PropTypes.select(Object.keys(layouts)).tag({
      label: "Layout",
      defaultValue: Object.keys(layouts)[0],
    }),
    size: PropTypes.string.tag({
      label: "Size",
    }).isRequired,
    offset: PropTypes.string.tag({
      label: "Offset",
    }).isRequired,
    dateType: PropTypes.oneOf([
      "Date Format 1 (MM/DD/YYYY)",
      "Date Format 2 (DD MMMM YYYY)",
    ]).tag({
      label: "Date Type",
      description: "Type 1(Month Date), Type 2(Month Date, Year)",
      defaultValue: "Date Format 1 (MM/DD/YYYY)",
    }),
    enableLoadMore: PropTypes.bool.tag({
      label: "Enable Load More",
      defaultValue: false,
    }),
    enableSubheading: PropTypes.bool.tag({
      label: "Enable Sub Heading",
      defaultValue: false,
    }),
    enablePublicationName: PropTypes.bool.tag({
      label: "Enable Publication Name",
      defaultValue: false,
    }),
    enableCategoryName: PropTypes.bool.tag({
      label: "Enable Category Name",
      defaultValue: true,
    }),
    enableDate: PropTypes.bool.tag({
      label: "Enable Date",
      defaultValue: true,
    }),
  }),
};

CountyPublicationsBlog.label = "Story Dynamic";

export default Consumer(CountyPublicationsBlog);
