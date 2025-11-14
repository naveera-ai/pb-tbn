import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import PropTypes from "prop-types";
import "./default.scss";
import DefaultImage from "~/resources/images/default-image_1024x640.svg";
import { useFusionContext } from "fusion:context";
import {
  getImageValues,
  handleRedirect,
  imageSizes,
} from "../../../helpers/utils";
import CameraIcon from "../../../resources/icons/CameraIcon";
import BasicImageV2 from "../../global/images/basic-image-v2";
import Carousel from "../carousel/default";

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
        <div className="news-section d-flex flex-wrap">
          <Carousel
            images={
              story?.content_elements.map((item) => {
                const image = getImageValues(item);
                return {
                  original: image?.url || DefaultImage,
                  thumbnail: image?.url || DefaultImage,
                };
              }) || []
            }
            cucanonical_url={
              story?.content_elements.map((item) => {
                const image = getImageValues(item);
                return item?.canonical_url;
              }) || []
            }
            requestUri={requestUri}
          />
        </div>
        <div className="multi-media-section d-flex flex-wrap">
          {/* {story?.content_elements.map((item, index) => {
            const image = getImageValues(item) || "";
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
                className="multi-media-items col-md-2 col-xs-12 col-sm-4 col-custom-sm">
                {image?.additional_properties ? (
                  <BasicImageV2
                    displayCaption={false}
                    imageSizes={imageSizes}
                    imageObject={{ ...image }}
                    published={image?.additional_properties?.published}
                    publishDate={
                      image?.created_date || image?.last_updated_date
                    }
                    onClick={() =>
                      handleRedirect(requestUri, item?.canonical_url)
                    }
                  />
                ) : (
                  <img
                    onClick={() =>
                      handleRedirect(requestUri, item?.canonical_url)
                    }
                    src={DefaultImage}
                    className="banner-image redirect-link"
                  />
                )}
                {urls?.length > 0 && (
                  <div className="count-list">
                    <CameraIcon />
                    <p>{urls?.length}</p>
                  </div>
                )}
              </div>
            );
          })} */}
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
