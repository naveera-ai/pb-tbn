import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import {
  findCategory,
  findParent,
  formatToDayLabel,
  handleRedirect,
  getFullPath,
  truncateByCharacters,
  imageSizes,
  getImageValues,
} from "../../../helpers/utils";
import PropTypes from "prop-types";
import "./style.scss";
import DefaultImage from "~/resources/images/default-image.svg";
import BasicImageV2 from "../../global/images/basic-image-v2/";

const CategoryFeaturePost = ({ customFields }) => {
  const {
    contentSource,
    size,
    offset,
    enableCategoryName,
    enablePublicationName,
    enableDate,
    dateType,
    enableSubheading,
  } = customFields;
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
  const year = dateType === "Date Format 2 (MMMM DD,YYYY)";

  return (
    <div className="beacon-publication-specific-news margin-top">
      <div className="container">
        <div className="tbn-publication-main-news">
          {firstTwo?.map((obj, index) => {
            const date = formatToDayLabel(obj?.publish_date, year);
            const image = getImageValues(obj) || "";
            return (
              <div
                key={index}
                className="col-xs-12 col-sm-6 col-md-6 col-lg-6 news-blog">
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
                      handleRedirect(requestUri, obj?.canonical_url)
                    }
                  />
                ) : (
                  <img
                    onClick={() =>
                      handleRedirect(requestUri, obj?.canonical_url)
                    }
                    src={DefaultImage}
                    className="banner-image redirect-link"
                  />
                )}{" "}
                <div className="sub-news-content">
                  <div className="beacon-article-summary">
                    {enablePublicationName && findParent(obj) && (
                      <p className="publication-name">{findParent(obj)}</p>
                    )}
                  </div>
                  <h4
                    className="beacon-feature-heading category redirect-link"
                    onClick={() =>
                      handleRedirect(requestUri, obj?.canonical_url)
                    }>
                    {obj?.headlines?.basic}
                  </h4>
                  {enableSubheading &&
                    (obj?.description?.basic || obj.subheadlines?.basic) && (
                      <p className="publication-news-description line-height mb-2 ">
                        {truncateByCharacters(
                          obj?.description?.basic || obj.subheadlines?.basic,
                          150
                        )}
                      </p>
                    )}
                  <div className="beacon-article-summary">
                    {enableDate && <p>{date}</p>}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="tbn-publication-sub-news margin-top d-flex flex-wrap">
          {remaining?.map((obj, index) => {
            const date = formatToDayLabel(obj?.publish_date, year);
            return (
              <div
                key={index}
                className="col-xs-12 col-sm-6 col-md-4 col-lg-4 beacon-small-layout news-blog">
                <div className="beacon-article-summary">
                  {enablePublicationName && findParent(obj) && (
                    <p className="publication-name-small">{findParent(obj)}</p>
                  )}
                </div>
                <h4
                  className="beacon-feature-heading redirect-link"
                  onClick={() =>
                    handleRedirect(requestUri, obj?.canonical_url)
                  }>
                  {obj?.headlines?.basic}
                </h4>
                {enableSubheading && (
                  <p className="publication-news-description line-height common-description mb-0">
                    {truncateByCharacters(
                      obj?.description?.basic || obj.subheadlines?.basic,
                      50
                    )}
                  </p>
                )}
                <div className="beacon-article-summary">
                  {enableDate && <p>{date}</p>}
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
    dateType: PropTypes.oneOf([
      "Date Format 1 (MM/DD/YYYY)",
      "Date Format 2 (MMMM DD,YYYY)",
    ]).tag({
      label: "Date Type",
      description: "Type 1(Month Date), Type 2(Month Date, Year)",
      defaultValue: "Date Format 1 (MM/DD/YYYY)",
    }),
    enablePublicationName: PropTypes.bool.tag({
      label: "Enable Publication Name",
      defaultValue: true,
    }),
    enableCategoryName: PropTypes.bool.tag({
      label: "Enable Category Name",
      defaultValue: true,
    }),
    enableDate: PropTypes.bool.tag({
      label: "Enable Date",
      defaultValue: true,
    }),
    enableSubheading: PropTypes.bool.tag({
      label: "Enable Sub Heading",
      defaultValue: false,
    }),
  }),
};

CategoryFeaturePost.label = "Category Feature Post";

export default CategoryFeaturePost;
