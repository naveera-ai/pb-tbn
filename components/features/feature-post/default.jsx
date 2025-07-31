import BannerImage from "../../../resources/images/Banner.svg";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import PropTypes from "prop-types";
import { author, formatToDayLabel } from "../../../helpers/utils";

const FeatureStory = ({ customFields }) => {
  const { contentSource, size, offset } = customFields;

  const truncateByWords = (text, wordLimit) => {
    const words = text.split(" ");
    return words.length > wordLimit
      ? words.slice(0, wordLimit).join(" ") + "..."
      : text;
  };

  const postDetails = useContent({
    source: "feature-post",
    query: {
      size: size,
      offset: offset,
    },
  });

  return (
    <div className=" banner-news">
      <div className="banner-image-container">
        <img
          src={
            postDetails?.content_elements[0]?.promo_items?.basic?.url ||
            BannerImage
          }
          alt="Banner"
          className="banner-image"
        />
        <h1>{postDetails?.content_elements[0]?.headlines?.basic}</h1>
        <div className="banner-news-details">
          <p>{author(postDetails)}</p>|
          <p>
            {
              postDetails?.content_elements[0]?.websites?.["beacon-media"]
                ?.website_section?.name
            }
          </p>
          |
          <p>
            {formatToDayLabel(
              postDetails?.content_elements[0]?.first_publish_date
            )}
          </p>
        </div>
      </div>
      <div className="row">
        {postDetails?.content_elements.slice(1).map((item, index) => (
          <div className="col-xs-12 col-md-4 heading-xs-font" key={index}>
            <img src={item?.promo_items?.basic?.url} alt={item.title} />
            <h4>{truncateByWords(item?.headlines?.basic, 10)}</h4>
            <div className="banner-news-details">
              <p>{item?.websites?.["beacon-media"]?.website_section?.name}</p> |
              <p>{formatToDayLabel(item?.first_publish_date)}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

FeatureStory.propTypes = {
  customFields: PropTypes.shape({
    contentFormat: PropTypes.contentConfig(["ans-feed", "ans-feed-custom"]).tag(
      {
        label: "Content Format",
      }
    ),
    contentSource: PropTypes.contentConfig(["feature-post"]).tag({
      label: "Content Source",
    }),
    size: PropTypes.string.tag({
      label: "Size",
    }).isRequired,
    offset: PropTypes.string.tag({
      label: "Offset",
    }).isRequired,
  }),
};

FeatureStory.label = "Feature Story";

export default Consumer(FeatureStory);
