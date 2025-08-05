import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import layouts from "./layouts.json";
import "./style.css";
import {
  findCategory,
  formatToDayLabel,
  truncateByWords,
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
  } = customFields;

  const story = useContent({
    source: contentSource,
    query: {
      section: sectionId,
      collectionId: collectionId,
      excludeSections: excludeSections,
      size: size,
      offset: offset,
    },
  });

  return (
    <div className="container">
      <div className="row">
        {layouts[layout].vertical == false
          ? story?.content_elements.map((item, index) => (
              <div key={index} className={`${layouts[layout].classes}`}>
                {layouts[layout].image && (
                  <img src={item?.promo_items?.basic?.url} alt="image" />
                )}
                <h4 className="check">
                  {truncateByWords(item?.headlines?.basic, 10)}
                </h4>
                <div className="banner-news-details">
                  <p>{findCategory(item)}</p>|
                  <p>
                    {formatToDayLabel(
                      item?.first_publish_date || item?.display_date
                    )}
                  </p>
                </div>
              </div>
            ))
          : story?.content_elements.map((item, index) => (
              <div className={`${layouts[layout].classes}`}>
                <div
                  key={index}
                  className={`${
                    layouts[layout].divider
                      ? "btn-most-popular-news-item with-divider row"
                      : "btn-most-popular-news-item row"
                  }`}
                >
                  <div className="col-xs-12 col-sm-2 col-md-2 viewpoint-images">
                    {layouts[layout].image && (
                      <img src={item?.promo_items?.basic?.url} alt={"image"} />
                    )}
                  </div>
                  <div className="col-xs-12 col-sm-10 col-md-10 vertical-section-content">
                    <h4 className="vertical-news-header">
                      {truncateByWords(item?.headlines?.basic, 10)}
                    </h4>
                    <p>
                      {truncateByWords(item?.promo_items?.basic?.subtitle, 50)}
                    </p>
                    {layouts[layout].category && (
                      <div className="banner-news-details vertical-news-details">
                        <p className="vertical-news-description">
                          {findCategory(item)}
                        </p>
                        |
                        <p className="vertical-news-description">
                          {formatToDayLabel(
                            item?.first_publish_date || item?.display_date
                          )}
                        </p>
                      </div>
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
    contentSource: PropTypes.select([
      "collections",
      "stories-by-section",
      "latest-post",
    ]).tag({
      label: "Content Source",
    }),
    layout: PropTypes.select(Object.keys(layouts)).tag({
      label: "Layout",
      defaultValue: Object.keys(layouts)[0],
    }),
    sectionId: PropTypes.string.tag({
      label: "Section ID",
    }),
    collectionId: PropTypes.string.tag({
      label: "Collection ID",
    }),
    excludeSections: PropTypes.string.tag({
      label: "Exclude Sections",
    }),
    size: PropTypes.string.tag({
      label: "Size",
    }).isRequired,
    offset: PropTypes.string.tag({
      label: "Offset",
    }).isRequired,
  }),
};

Story.label = "Story";

export default Consumer(Story);
