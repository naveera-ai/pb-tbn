import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import layouts from "./layouts.json";
import "./style.css";

const Story = ({ customFields }) => {
  const { contentSource, layout } = customFields;
  const story = useContent({
    source: "feature-post",
    query: {
      size: 3,
      offset: 0,
    },
  });

  return (
    <div className="row">
      {story?.content_elements.map((item, index) => (
        <div key={index} className={`${layouts[layout].classes}`}>
          {layouts[layout].image && <img src={item.image} alt={item.title} />}
          <h4>{item.title}</h4>
          <div className="banner-news-details">
            <p>{item.category}</p> |<p>{item.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

Story.propTypes = {
  customFields: PropTypes.shape({
    contentSource: PropTypes.contentConfig(["ans-feed", "ans-feed-custom"]).tag(
      {
        label: "Content Format",
      }
    ),
    contentSource: PropTypes.contentConfig(["ans-feed", "ans-feed-custom"]).tag(
      {
        label: "Content Source",
      }
    ),
    layout: PropTypes.select(Object.keys(layouts)).tag({
      label: "Layout",
      defaultValue: Object.keys(layouts)[0],
    }),
  }),
};

Story.label = "Story";

export default Consumer(Story);
