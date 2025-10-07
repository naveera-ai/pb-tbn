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
                  <h4 className="publication-news-header line-height m-2">
                    {obj?.headlines?.basic}
                  </h4>
                </a>
                {enableSubheading && obj?.promo_items?.basic?.subtitle && (
                  <p className="publication-news-description line-height mb-2 ">
                    {obj?.promo_items?.basic?.subtitle}
                  </p>
                )}
                <div className="beacon-article-summary">
                  {enablePublicationName && findParent(obj) && (
                    <p>
                      {findParent(obj)}
                    </p>
                  )}

                  {enableCategoryName && findCategory(obj) && (
                    <p>
                      {findCategory(obj)}
                    </p>
                  )}

                  {enableDate && <p>{date}</p>}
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
                <a
                  className="redirect-link"
                  href={generatePath(obj?.canonical_url)}>
                  <h4 className="publication-news-headr line-height  mb-0">
                    {obj?.headlines?.basic}
                  </h4>
                </a>
                {enableSubheading && (
                  <p className="publication-news-description line-height common-description mb-0">
                    {obj?.promo_items?.basic?.subtitle} jinfkjngdfijg iudf godfgd fghudfhgi hdfhgiuhdfiughuid fhghiudf hgd fg dfuhiudfhghidufhg dg dhghduifhguidf
                  </p>
                )}
                <div className="beacon-article-summary">
                  {enablePublicationName && findParent(obj) && (
                    <p>
                      {findParent(obj)}
                    </p>
                  )}

                  {enableCategoryName && findCategory(obj) && (
                    <p>
                      {findCategory(obj)}
                    </p>
                  )}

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
