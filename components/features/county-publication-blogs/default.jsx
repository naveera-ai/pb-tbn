import React, { useState, useEffect } from "react";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import PropTypes from "prop-types";
import ArrowRight from "../../../resources/icons/ArrowRightIcon";
import layouts from "../../../components/features/story/layouts.json";
import {
  findByUrl,
  findCategory,
  formatToDayLabel,
  generatePath,
  getFullPath,
  truncateByCharacters,
} from "../../../helpers/utils";
import { sections } from "~/config/section-data";
import "./default.scss";

const CountyPublicationsBlog = ({ customFields }) => {
  const { contentSource, size, offset: initialOffset, layout } = customFields;
  const [currentOffset, setCurrentOffset] = useState(Number(initialOffset));
  const [items, setItems] = useState([]);
  const [hasMore, setHasMore] = useState(true);

  const { requestUri } = useFusionContext();
  let path = getFullPath(requestUri).replace(/\/$/, "");
  const sectionData = findByUrl(sections, path);
  const isVertical = layouts[layout].vertical === true;

  const query = isVertical
    ? { section: path, size, offset: currentOffset }
    : { section: sectionData?.publication?.[0]?.url, size, offset: currentOffset };

  const result = useContent({
    source: contentSource,
    query,
  });

  useEffect(() => {
    const newItems = result?.content_elements || [];
    setHasMore(newItems.length === Number(size));
    setItems((prev) => {
      const allItems = [...prev, ...newItems];
      const uniqueItems = Array.from(
        new Map(allItems.map(item => [item._id, item])).values()
      );
      return uniqueItems;
    });
  }, [result]);

  const handleLoadMore = () => {
    setCurrentOffset((prev) => prev + Number(size));
  };

  return (
    <div className="beacon-county-publication-blogs">
      {layouts[layout].vertical == false &&
        items.length > 0 && (
          <div className="container">
            <div className="tbn-county-section margin-bottom-lg ">
              <div className="row tbn-section-header d-flex align-center flex-wrap">
                <div className="col-xs-8 col-md-9 col-lg-10">
                  <h2 className="tbn-county-publication-header">
                    {sectionData?.publication?.[0]?.name}
                  </h2>
                </div>
                <div className="col-xs-4 col-md-3 col-lg-2 tbn-text-end">
                  <a
                    href={generatePath(
                      sectionData?.publication?.[0]?.url
                    )}
                    className="tbn-county-see-all common-description d-flex align-center gap justify-end no-wrap"
                  >
                    See all <ArrowRight />
                  </a>
                </div>
                <div className="col-xs-12">
                  <div>
                    <div className="divider-icon w-100"></div>
                  </div>
                </div>
              </div>

              <div className="tbn-section-content row">
                {items.map((item, index) => (
                  <div
                    className={`${layouts[layout].classes} tbn-featured-article`}
                    key={index}
                  >
                    <div className="news-section">
                      <h4>{truncateByCharacters(item?.headlines?.basic, 70)}</h4>
                      <div className="banner-news-details">
                        <p>{findCategory(item)}</p>|
                        <p>
                          {formatToDayLabel(
                            item?.first_publish_date || item?.display_date
                          )}
                        </p>
                      </div>
                    </div>
                  </div>
                )) || null}
              </div>
            </div>
          </div>
        )}

      {layouts[layout].vertical == true &&
        items?.map((item, index) => (
          <div key={index} className={layouts[layout].classes}>
            <div className="btn-most-popular-news-item row">
              <div className="col-xs-12 col-sm-2 col-md-5 viewpoint-images">
                {layouts[layout].image && item?.promo_items?.basic?.url && (
                  <img src={item?.promo_items?.basic?.url} alt="image" />
                )}
              </div>
              <div className="col-xs-12 col-sm-10 col-md-7 vertical-section-content">
                <h4 className="vertical-news-header">
                  {item?.headlines?.basic}
                </h4>
                <div className="banner-news-details vertical-news-details">
                  <p>{findCategory(item)}</p>|
                  <p>
                    {formatToDayLabel(
                      item?.first_publish_date || item?.display_date
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      {hasMore && (
        <div className="col-md-12 load-more">
          <button onClick={handleLoadMore}>Load More</button>
        </div>
      )}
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
  }),
};

CountyPublicationsBlog.label = "CountyPublicationsBlog";

export default Consumer(CountyPublicationsBlog);
