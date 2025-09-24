import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import PropTypes from "prop-types";
import "./default.scss";
import {
  findCategory,
  findParent,
  formatToDayLabel,
  generatePath,
  truncateByCharacters,
} from "../../../helpers/utils";
import DefaultImage from "~/resources/images/default-image.svg";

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

  return (
    <div className="beacon-article-blogs">
      <div className="container">
        <div className="section">
          <div className="tbn-section-content row">
            <div className="col-xs-12 col-sm-6 col-md-6 tbn-featured-article">
              <img
                src={
                  story?.content_elements?.[0]?.promo_items?.basic?.url ||
                  DefaultImage
                }
                // alt={"image"}
                className="tbn-featured-article-img"
              />
              <h3 className="tbn-featured-article-header">
                {truncateByCharacters(
                  story?.content_elements?.[0]?.headlines?.basic,
                  70
                )}
              </h3>
              <p className="tbn-featured-article-description">
                {truncateByCharacters(
                  story?.content_elements?.[0]?.promo_items?.basic?.subtitle,
                  70
                )}
              </p>
              <span className="banner-news-details no-wrap ">
                <p>{findParent(story?.content_elements[0])}</p>
                <p>{findCategory(story?.content_elements[0])}</p>
                <p>
                  {formatToDayLabel(
                    story?.content_elements?.[0]?.first_publish_date
                  )}
                </p>
              </span>
            </div>
            {/* Side List */}
            <div className="col-xs-12 col-md-6 tbn-featured-article">
              <ul className="tbn-side-articles">
                {story.content_elements?.slice(1).map((item, index) => (
                  <li className="heading-md-font" key={index}>
                    <a
                      className="redirect-link"
                      href={generatePath(item?.canonical_url)}>
                      <p className="tbn-featured-article-header">
                        {truncateByCharacters(item?.headlines?.basic, 70)}
                      </p>
                    </a>
                    <span className="banner-news-details no-wrap">
                      <p>{findParent(item)}</p>
                      <p>{findCategory(item)}</p>
                      <p>{formatToDayLabel(item?.first_publish_date)}</p>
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
