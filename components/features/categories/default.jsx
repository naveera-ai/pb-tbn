import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import PropTypes from "prop-types";
import "./default.scss";
import {
  findCategory,
  findParent,
  formatToDayLabel,
  handleRedirect,
  imageSizes,
  truncateByCharacters,
  getImageValues,
} from "../../../helpers/utils";
import BasicImageV2 from "../../global/images/basic-image-v2/";
import DefaultImage from "~/resources/images/default-image_1024x640.svg";

const Categories = ({ customFields }) => {
  const {
    contentSource,
    size,
    offset,
    sectionId,
    enableCategoryName,
    enablePublicationName,
    enableDate,
    dateType,
  } = customFields;

  const story = useContent({
    source: contentSource,
    query: {
      section: sectionId,
      size: size,
      offset: offset,
    },
  });

  const year = dateType === "Date Format 2 (MMMM DD,YYYY)";

  const { requestUri } = useFusionContext();
  const image = getImageValues(story?.content_elements?.[0]) || "";
  return (
    <div className="beacon-article-blogs">
      <div className="container">
        <div className="section">
          <div className="tbn-section-content row">
            <div className="col-xs-12 col-sm-6 col-md-6 tbn-featured-article">
              {image?.additional_properties ? (
                <BasicImageV2
                  displayCaption={false}
                  imageSizes={imageSizes}
                  imageObject={{ ...image }}
                  published={image?.additional_properties?.published}
                  publishDate={image?.created_date || image?.last_updated_date}
                  onClick={() =>
                    handleRedirect(
                      requestUri,
                      story?.content_elements?.[0]?.canonical_url
                    )
                  }
                />
              ) : (
                <img
                  src={DefaultImage}
                  onClick={() =>
                    handleRedirect(
                      requestUri,
                      story?.content_elements?.[0]?.canonical_url
                    )
                  }
                  // alt={"image"}
                  className="tbn-featured-article-img redirect-link"
                />
              )}
              <h3
                className="tbn-featured-article-header redirect-link"
                onClick={() =>
                  handleRedirect(
                    requestUri,
                    story?.content_elements?.[0]?.canonical_url
                  )
                }>
                {truncateByCharacters(
                  story?.content_elements?.[0]?.headlines?.basic,
                  70
                )}
              </h3>
              <p className="tbn-featured-article-description">
                {truncateByCharacters(
                  story?.content_elements?.[0]?.description?.basic ||
                    story?.content_elements?.[0]?.subheadlines?.basic,
                  70
                )}
              </p>
              <span className="beacon-article-summary no-wrap ">
                {enablePublicationName &&
                  findParent(story?.content_elements[0]) && (
                    <p>{findParent(story?.content_elements[0])}</p>
                  )}
                {enableCategoryName &&
                  findCategory(story?.content_elements[0]) && (
                    <p>{findCategory(story?.content_elements[0])}</p>
                  )}
                {enableDate && (
                  <p>
                    {formatToDayLabel(
                      story?.content_elements?.[0]?.publish_date,
                      year
                    )}
                  </p>
                )}
              </span>
            </div>
            {/* Side List */}
            <div className="col-xs-12 col-md-6 col-custom-sm tbn-featured-article">
              <ul className="tbn-side-articles">
                {story?.content_elements?.slice(1).map((item, index) => (
                  <li className="beacon-small-layout" key={index}>
                    <h4
                      className="redirect-link"
                      onClick={() =>
                        handleRedirect(requestUri, item?.canonical_url)
                      }>
                      {truncateByCharacters(item?.headlines?.basic, 70)}
                    </h4>
                    <span className="beacon-article-summary no-wrap">
                      {enablePublicationName && findParent(item) && (
                        <p>{findParent(item)}</p>
                      )}
                      {enableCategoryName && findCategory(item) && (
                        <p>{findCategory(item)}</p>
                      )}
                      {enableDate && (
                        <p>{formatToDayLabel(item?.publish_date, year)}</p>
                      )}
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
  }),
};

Categories.label = "Categories";

export default Consumer(Categories);
