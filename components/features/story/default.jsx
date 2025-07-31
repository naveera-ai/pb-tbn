import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import layouts from "./layouts.json";
import "./style.css";
import { formatToDayLabel } from "../../../helpers/utils";

const Story = ({ customFields }) => {
  const { contentFormat, layout, size, offset, sectionId } = customFields;

  const story = useContent({
    source: "stories-by-section",
    query: {
      section: sectionId,
      size: size,
      offset: offset,
    },
  });

  return (
    <div className="container">
      <div className="row">
        {layouts[layout].classes !==
        "col-xs-12 col-md-12 news-description-vertical"
          ? story?.content_elements.map((item, index) => (
              <div key={index} className={`${layouts[layout].classes}`}>
                {layouts[layout].image && (
                  <img src={item?.promo_items?.basic?.url} alt="image" />
                )}
                <h4 className="check">{item?.headlines?.basic}</h4>
                <div className="banner-news-details">
                  <p>
                    {item?.websites?.["beacon-media"]?.website_section?.name}
                  </p>{" "}
                  |<p>{formatToDayLabel(item?.first_publish_date)}</p>
                </div>
              </div>
            ))
          : story?.content_elements.map((item, index) => (
              <div key={index} className="btn-most-popular-news-item row">
                <div className="col-xs-12 col-md-2">
                  {layouts[layout].image && (
                    <img src={item.image} alt={item.title} />
                  )}
                </div>
                <div className="col-xs-12 col-md-10">
                  <h4 className="vertical-news-header">{item.title}</h4>
                  {layouts[layout].category && (
                    <div className="banner-news-details vertical-news-details">
                      <p className="vertical-news-description">
                        {item.category}
                      </p>{" "}
                      | <p className="vertical-news-description">{item.time}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
      </div>
    </div>
  );
};

Story.propTypes = {
  customFields: PropTypes.shape({
    contentSource: PropTypes.contentConfig("external-feed").tag({
      label: "Content Source",
    }),
    layout: PropTypes.select(Object.keys(layouts)).tag({
      label: "Layout",
      defaultValue: Object.keys(layouts)[0],
    }),
    sectionId: PropTypes.string.tag({
      label: "Section ID",
    }).isRequired,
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
