import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import PropTypes from "prop-types";
import "./default.scss";
import { formatToDayLabel, truncateByWords } from "../../../helpers/utils";

const Categories = ({ customFields }) => {
  const { contentSource, size, offset, sectionId } = customFields;

  const story = useContent({
    source: contentSource,
    query: {
      section: sectionId,
      size: size,
      offset: offset,
    },
  });

  console.log("Story Data:", story);

  return (
    <div className="beacon-article-blogs">
      <div className="container">
        <div className="section">
          <div className="tbn-section-content row">
            <div className="col-xs-12 col-md-6 tbn-featured-article">
              <img
                src={story.content_elements[0]?.promo_items?.basic?.url}
                alt={"image"}
                className="tbn-featured-article-img"
              />
              <h3 className="tbn-featured-article-header">
                {truncateByWords(
                  story?.content_elements[0]?.headlines?.basic,
                  9
                )}
              </h3>
              <p className="tbn-featured-article-description">
                {truncateByWords(
                  story?.content_elements[0]?.headlines?.basic,
                  15
                )}
              </p>
              <span className="tbn-featured-article-meta">
                {
                  story?.content_elements[0]?.websites?.["beacon-media"]
                    ?.website_section?.name
                }
                |
                {formatToDayLabel(
                  story?.content_elements[0]?.first_publish_date
                )}
              </span>
            </div>
            {/* Side List */}
            <div className="col-xs-12 col-md-6 tbn-featured-article">
              <ul className="tbn-side-articles">
                {story?.content_elements.map((item, index) => (
                  <li key={index}>
                    <p className="tbn-featured-article-header">
                      {truncateByWords(item?.headlines?.basic, 10)}
                    </p>
                    <span className="tbn-featured-article-meta">
                      {item?.websites?.["beacon-media"]?.website_section?.name}{" "}
                      |{formatToDayLabel(item?.first_publish_date)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Categories.propTypes = {
  customFields: PropTypes.shape({
    contentSource: PropTypes.select(["stories-by-section"]).tag({
      label: "Content Source",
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

Categories.label = "Categories";

export default Consumer(Categories);
