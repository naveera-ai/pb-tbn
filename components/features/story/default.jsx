import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import layouts from "./layouts.json";
import "./style.scss";
import {
  findCategory,
  findParent,
  formatToDayLabel,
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

  if (!story || !story.content_elements) {
    return null;
  }

  return (
    <div className="container">
      <div className="row news-section">
        {layouts[layout].vertical === false
          ? story.content_elements.map((item, index) => (
              <div key={index} className={layouts[layout].classes}>
                {layouts[layout].image && (
                  <img src={item?.promo_items?.basic?.url} alt="image" />
                )}
                <h4 className="check">
                  {truncateByCharacters(item?.headlines?.basic, 70)}
                </h4>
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
          : story.content_elements.map((item, index) => (
              <div key={index} className={layouts[layout].classes}>
                <div
                  className={
                    layouts[layout].divider
                      ? "btn-most-popular-news-item row"
                      : "btn-most-popular-news-item row"
                  }
                >
                  {layouts[layout].number === false && (
                    <div className="col-xs-12 col-sm-2 col-md-5 viewpoint-images">
                      {layouts[layout].image && (
                        <img src={item?.promo_items?.basic?.url} alt="image" />
                      )}
                    </div>
                  )}
                  <div
                    className={
                      layouts[layout].number
                        ? "col-md-12 vertical-section-content latest-news-index"
                        : "col-xs-12 col-sm-10 col-md-7 vertical-section-content"
                    }
                  >
                    {layouts[layout].number && (
                      <h2 className="latest-news-id">{index + 1}</h2>
                    )}
                    <h4
                      className={`${
                        layouts[layout].number
                          ? "vertical-news-header headline-unboned"
                          : "vertical-news-header "
                      }`}
                    >
                      {truncateByCharacters(item?.headlines?.basic, 70)}
                    </h4>
                    {layouts[layout].number === false && (
                      <p>
                        {truncateByCharacters(
                          item?.promo_items?.basic?.subtitle,
                          50
                        )}
                      </p>
                    )}
                    {layouts[layout].category && (
                      <div className="banner-news-details vertical-news-details">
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
