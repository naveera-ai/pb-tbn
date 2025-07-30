import PropTypes from "prop-types";
import Consumer from "fusion:consumer";
import ProductImage from "../../../resources/images/subnews.png";
import layouts from "./layouts.json";
import "./style.css";

const data = [
  {
    image: ProductImage,
    title: "AI Innovations at Tech Expo",
    category: "Technology",
    time: "Today",
  },
  {
    image: ProductImage,
    title: "New Breakthrough in Cancer ",
    category: "Health",
    time: "Yesterday",
  },
  {
    image: ProductImage,
    title: "Champions League Highlights",
    category: "Sports",
    time: "One Week Ago",
  },
];

const Story = ({ customFields }) => {
  const { contentSource, layout, headingText } = customFields;
  console.log("layout:", layouts[layout].classes);
  return (
    <div className="row">
      {data.map((item, index) => (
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
        label: "Content Source",
      }
    ),
    layout: PropTypes.select(Object.keys(layouts)).tag({
      label: "Layout",
      defaultValue: Object.keys(layouts)[0],
    }),
    headingText: PropTypes.string.tag({
      label: "Heading Text",
      defaultValue: "Latest",
      group: "Heading",
    }),
  }),
};

Story.label = "Story";

export default Consumer(Story);
