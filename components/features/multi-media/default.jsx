import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import PropTypes from "prop-types";
import CountIcon from "../../../resources/images/Camera.png";
import "./default.scss";
import DefaultImage from "~/resources/images/default-image_1024x640.svg";
import { useFusionContext } from "fusion:context";
import { handleRedirect } from "../../../helpers/utils";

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
  const { requestUri } = useFusionContext();
  return (
    <div className="beacon-adaptive-multimedia">
      <div className="container">
        <div className="row news-section">
          {story?.content_elements.map((item, index) => {
            const imageUrl = item?.promo_items?.basic?.url || DefaultImage;
            const urls = item?.content_elements
              .map((el) => el.url)
              .filter(Boolean);

            const path = item?.canonical_url;
            const newPath =
              path && typeof path === "string"
                ? path.replace(/^\/photos/, "")
                : path || "";

            return (
              <div
                key={index + 1}
                className="multi-media-items col-md-2 col-xs-12 col-sm-4">
                <img
                  src={imageUrl}
                  alt="multimedia"
                  onClick={() => handleRedirect(requestUri, newPath)}
                  className="multimedia-img redirect-link"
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
