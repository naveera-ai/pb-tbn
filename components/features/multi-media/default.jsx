import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import PropTypes from "prop-types";
import CountIcon from "../../../resources/images/Camera.png";
import "./default.scss";

const Multimedia = ({ customFields }) => {
  const { size, offset } = customFields;

  const story = useContent({
    source: "stories-by-section",
    query: {
      section: "/photo",
      size: size,
      offset: offset,
    },
  });

  console.log("Multimedia story", story);

  return (
    <div className="beacon-adaptive-multimedia">
      <div className="container">
        <div className="row news-section">
          {story.content_elements.map((item, index) => {
            const urls = item.content_elements
              .map((el) => el.url)
              .filter(Boolean);
            return (
              <div key={index + 1} className="multi-media-items col-md-2">
                <img
                  src={urls[0]}
                  alt="multimedia"
                  className="multimedia-img"
                />
                <div className="count-list">
                  <img src={CountIcon} alt="count" className="count-icon" />
                  <p>{urls?.length}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

Multimedia.propTypes = {
  customFields: PropTypes.shape({
    size: PropTypes.string.tag({
      label: "Size",
    }).isRequired,
    offset: PropTypes.string.tag({
      label: "Offset",
    }).isRequired,
  }),
};

Multimedia.label = "Multimedia";

export default Consumer(Multimedia);
