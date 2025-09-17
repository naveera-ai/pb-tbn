import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import {
  findCategory,
  findParent,
  formatToDayLabel,
  generatePath,
  getFullPath,
  truncateByCharacters,
} from "../../../helpers/utils";
import PropTypes from "prop-types";
import "./style.scss";
import DefaultImage from "~/resources/images/default-image.svg";

const CategoryFeaturePost = ({ customFields }) => {
  const { contentSource, size, offset } = customFields;
  const { requestUri } = useFusionContext();
  const postDetails = useContent({
    source: contentSource,
    query: {
      section: getFullPath(requestUri),
      size,
      offset,
      limit: size,
    },
  });

  const firstTwo = postDetails?.content_elements.slice(0, 2);
  const remaining = postDetails?.content_elements.slice(2);

  return (
    <div className="beacon-publication-specific-news margin-top">
      <div className="container">
        <div className="tbn-publication-main-news">
          {firstTwo?.map((obj, index) => {
            const date = formatToDayLabel(obj?.publish_date);
            return (
              <div
                key={index}
                className="col-xs-12 col-sm-6 col-md-6 col-lg-6 news-blog">
                <img
                  src={obj?.promo_items?.basic?.url || DefaultImage}
                  className="banner-image"
                />
                <a
                  className="redirect-link"
                  href={generatePath(obj?.canonical_url)}>
                  <h4 className="publication-news-header line-height mb-0 margin-top">
                    <b>{truncateByCharacters(obj?.headlines?.basic, 50)}</b>
                  </h4>
                </a>
                <p className="publication-news-description line-height mb-0 ">
                  {truncateByCharacters(obj?.description, 150)}
                </p>
                <div className="d-flex align-center gap margin-top">
                  <p className=" d-flex align-center line-height common-description mb-0 ">
                    {findParent(obj)}
                  </p>
                  |
                  <p className=" d-flex align-center line-height common-description mb-0 ">
                    {findCategory(obj)}
                  </p>
                  |
                  <p className=" d-flex align-center line-height common-description mb-0 ">
                    {date}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <div className="tbn-publication-sub-news margin-top">
          {remaining?.map((obj, index) => {
            const date = formatToDayLabel(obj?.publish_date);
            return (
              <div
                key={index}
                className="col-xs-12 col-sm-4 col-md-4 col-lg-4 news-blog">
                <a
                  className="redirect-link"
                  href={generatePath(obj?.canonical_url)}>
                  <h4 className="publication-news-header  line-height  mb-0">
                    <b>{truncateByCharacters(obj?.headlines?.basic, 50)}</b>
                  </h4>
                </a>
                <p className="publication-news-description line-height common-description mb-0">
                  {truncateByCharacters(obj?.headlines?.basic, 50)}
                </p>
                <div className="d-flex align-center gap margin-top">
                  <p className=" d-flex align-center  common-description mb-0">
                    {findParent(obj)}
                  </p>
                  |
                  <p className=" d-flex align-center  common-description mb-0">
                    {findCategory(obj)}
                  </p>
                  |
                  <p className=" d-flex align-center  common-description mb-0">
                    {date}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

CategoryFeaturePost.propTypes = {
  customFields: PropTypes.shape({
    contentSource: PropTypes.select(["collections", "stories-by-section"]).tag({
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

CategoryFeaturePost.label = "Category Feature Post";

export default CategoryFeaturePost;
