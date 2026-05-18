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
  getFullPath,
  findByUrl,
} from "../../../helpers/utils";
import BasicImageV2 from "../../global/images/basic-image-v2/";
import DefaultImage from "~/resources/images/default-image_1024x640.svg";
import { sections } from "~/config/section-data";
import { useState } from "react";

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
    isDynamic = false,
    isBullets = false,
    excludeTags = "",
  } = customFields;
  const { requestUri } = useFusionContext();
  const details = useContent({
    source: contentSource,
    query: {
      section: sectionId,
      size: size,
      offset: offset,
      excludeTags: excludeTags,
    },
  });

  let path = getFullPath(requestUri).replace(/\/$/, "");
  let sectionData = findByUrl(sections, path);
  const parts = path.split("/").filter(Boolean);
  let subPath =
    parts.length == 1 ? sectionData?.publication : sectionData?.category;

  let pageDetails = [];
  if (isDynamic) {
    if (parts.length > 1 && sectionData) {
      subPath?.unshift({
        name: path.replace("/", ""),
        url: path,
      });
      subPath = subPath
        ?.filter(
          (item, index, self) =>
            index === self.findIndex((obj) => obj.url === item.url),
        )
        ?.filter((item) => (item.order > 1 ? true : false));
    }
    pageDetails =
      subPath?.map((pub) => ({
        name: pub.name,
        seeAllLink: pub.url,
        story: useContent({
          source: contentSource,
          query: { section: pub.url, size, offset, excludeTags: excludeTags },
        }),
      })) || [];
  }

  const year = dateType === "Date Format 2 (MMMM DD,YYYY)";

  const data = (isDynamic && pageDetails) || [details];
  return data.map((story, index) => {
    const name = isDynamic && story?.name;
    if (isDynamic) {
      story = story.story;
    }
    const image = getImageValues(story?.content_elements?.[0]) || "";
    return (
      <div className="beacon-article-blogs">
        <div className="container">
          <div className="section">
            <div className="tbn-section-content row">
              {isDynamic && (
                <>
                  <div className="col-xs-12">
                    <div>
                      <div
                        className="beacon-divider-new w-100"
                        style={{ marginBottom: "20px" }}></div>
                    </div>
                  </div>
                  <div className="col-lg-12">
                    <h2
                      className="beacon-feature-title"
                      style={{ marginBottom: "10px" }}>
                      {name.replace(/^./, (c) => c.toUpperCase())}
                    </h2>
                  </div>
                </>
              )}
              <div
                className={`col-xs-12 col-sm-6 col-md-6 tbn-featured-article ${
                  isDynamic ? "beacon-article-blogs" : ""
                }`}>
                {image?.additional_properties ? (
                  <a
                    href={story?.content_elements?.[0]?.canonical_url}
                    data-clavis={story?.content_elements?.[0]?._id}>
                    <BasicImageV2
                      displayCaption={false}
                      imageSizes={imageSizes}
                      imageObject={{ ...image }}
                      published={image?.additional_properties?.published}
                      publishDate={
                        image?.created_date || image?.last_updated_date
                      }
                    />
                  </a>
                ) : (
                  <a
                    href={story?.content_elements?.[0]?.canonical_url}
                    data-clavis={story?.content_elements?.[0]?._id}>
                    <img
                      src={DefaultImage}
                      // alt={"image"}
                      className="tbn-featured-article-img redirect-link"
                    />
                  </a>
                )}
                <span className="beacon-article-summary no-wrap ">
                  {enablePublicationName &&
                    findParent(story?.content_elements?.[0]) && (
                      <p
                        className="publication-name-small"
                        style={{ marginTop: "10px" }}>
                        {findParent(story?.content_elements[0])}
                      </p>
                    )}
                </span>
                <h3 className="tbn-featured-article-header">
                  <a
                    className="redirect-link"
                    href={story?.content_elements?.[0]?.canonical_url}
                    data-clavis={story?.content_elements?.[0]?._id}>
                    {story?.content_elements?.[0]?.headlines?.basic}
                  </a>
                </h3>
                <p className="tbn-featured-article-description">
                  {truncateByCharacters(
                    story?.content_elements?.[0]?.description?.basic ||
                      story?.content_elements?.[0]?.subheadlines?.basic,
                    70,
                  )}
                </p>
                <span className="beacon-article-summary no-wrap ">
                  {enableCategoryName &&
                    findCategory(story?.content_elements[0]) && (
                      <p>{findCategory(story?.content_elements[0])}</p>
                    )}
                  {enableDate && (
                    <p>
                      {formatToDayLabel(
                        story?.content_elements?.[0]?.publish_date,
                        year,
                      )}
                    </p>
                  )}
                </span>
              </div>
              {/* Side List */}
              <div className="col-xs-12 col-md-6 col-custom-sm tbn-featured-article">
                <ul className="tbn-side-articles">
                  {story?.content_elements?.slice(1).map((item, index) => (
                    <li
                      className={
                        isBullets
                          ? "beacon-small-layout bullets-style"
                          : "beacon-small-layout"
                      }
                      key={index}>
                      <div>
                        <span className="beacon-article-summary no-wrap">
                          {enablePublicationName && findParent(item) && (
                            <p className="publication-name-small">
                              {findParent(item)}
                            </p>
                          )}
                        </span>
                        <h4 className="catgegory-side-article-title">
                          <a
                            className="redirect-link"
                            href={item?.canonical_url}
                            data-clavis={item?._id}>
                            {item?.headlines?.basic}
                          </a>
                        </h4>
                        <span className="beacon-article-summary no-wrap">
                          {/* {enableCategoryName && findCategory(item) && (
                        <p>{findCategory(item)}</p>
                      )} */}
                          {enableDate && (
                            <p>
                              {formatToDayLabel(
                                item?.display_date || item?.publish_date,
                                year,
                              )}
                            </p>
                          )}
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  });
};

Categories.propTypes = {
  customFields: PropTypes.shape({
    contentSource: PropTypes.select(["stories-by-section"]).tag({
      label: "Content Source",
    }),
    sectionId: PropTypes.string.tag({
      label: "Section ID",
    }),
    size: PropTypes.string.tag({
      label: "Size",
    }).isRequired,
    offset: PropTypes.string.tag({
      label: "Offset",
    }).isRequired,
    excludeTags: PropTypes.string.tag({
      label: "Exclude Tags",
      defaultValue: "",
    }),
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
    isDynamic: PropTypes.bool.tag({
      label: "Dynamic Section",
      defaultValue: false,
    }),
    isBullets: PropTypes.bool.tag({
      label: "Bullets Style",
      defaultValue: false,
    }),
  }),
};

Categories.label = "Categories";

export default Consumer(Categories);
