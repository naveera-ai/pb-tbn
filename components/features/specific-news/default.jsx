import "./default.scss";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import {
  findCategory,
  findParent,
  formatToDayLabel,
  getRotatorId,
  truncateByCharacters,
} from "../../../helpers/utils";
import PropTypes from "prop-types";

const CategoryFeaturePost = ({ customFields }) => {
  const { contentSource, size, offset, sectionId, collectionId } = customFields;
  let postDetails;
  if (collectionId) {
    postDetails = useContent({
      source: contentSource,
      query: {
        collectionId: collectionId,
        size: size,
        offset: offset,
      },
    });
  } else {
    const sections = useContent({
      source: "navigation",
      query: {
        size: size,
        offset: offset,
      },
    });

    const { requestUri } = useFusionContext();
    let collectionId = getRotatorId(sections, requestUri);

    console.log("collectionId", collectionId);
    console.log("contentSource", contentSource);

    postDetails = useContent({
      source: contentSource,
      query: {
        collectionId: collectionId,
        size: size,
        offset: offset,
      },
    });
  }

  console.log("postdetails", postDetails);

  const firstTwo = postDetails?.content_elements.slice(0, 2);
  const remaining = postDetails?.content_elements.slice(2);

  return (
    <div className="beacon-publication-specific-news margin-top">
      <div className="container">
        <div className="tbn-publication-main-news">
          <div className="row">
            {firstTwo?.map((obj, index) => {
              const date = formatToDayLabel(obj?.publish_date);
              return (
                <div
                  key={index}
                  className="col-xs-12 col-sm-6 col-md-6 col-lg-6 news-blog"
                >
                  {obj?.promo_items?.basic?.url && (
                    <img
                      src={obj?.promo_items?.basic?.url}
                      className="banner-image"
                    />
                  )}
                  <h4 className="publication-news-header line-height mb-0 margin-top">
                    <b>{truncateByCharacters(obj?.headlines?.basic, 50)}</b>
                  </h4>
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
        </div>
        <div className="tbn-publication-sub-news margin-top">
          <div className="row">
            {remaining?.map((obj, index) => {
              const date = formatToDayLabel(obj?.publish_date);
              return (
                <div
                  key={index}
                  className="col-xs-12 col-sm-4 col-md-4 col-lg-4 news-blog"
                >
                  <h4 className="publication-news-header  line-height  mb-0">
                    <b>{truncateByCharacters(obj?.headlines?.basic, 50)}</b>
                  </h4>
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
    </div>
  );
};

CategoryFeaturePost.propTypes = {
  customFields: PropTypes.shape({
    contentSource: PropTypes.select(["collections", "stories-by-section"]).tag({
      label: "Content Source",
    }),
    sectionId: PropTypes.string.tag({
      label: "Section ID",
    }),
    collectionId: PropTypes.string.tag({
      label: "Collection ID",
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
