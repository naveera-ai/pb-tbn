import "./style.scss";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import PropTypes from "prop-types";
import {
  findCategory,
  findParent,
  formatToDayLabel,
  handleRedirect,
  getFullPath,
  getPathName,
  truncateByCharacters,
  getBusinessIds,
  imageSizes,
  getImageValues,
  getV2ImageUrl,
} from "../../../helpers/utils";
import DefaultImage from "~/resources/images/default-image_1024x640.svg";
import DefaultImageTwo from "~/resources/images/default-image_900x640.svg";
import SocialShare from "../social-share/default";
import Carousel from "../carousel/default";
import BasicImageV2 from "../../global/images/basic-image-v2";
import layouts from "../story/layouts.json";

const FeatureStory = ({ customFields }) => {
  const {
    contentSource,
    size,
    offset,
    sectionId,
    collectionId,
    collectionIds,
    enableCategoryName,
    enablePublicationName,
    enableDate,
    dateType,
    enableSubheading,
    enableSocialMedia,
    enableCarousel,
    layout,
  } = customFields;

  let postDetails;
  const { requestUri, globalContent } = useFusionContext();
  if (collectionId && !collectionIds) {
    postDetails = useContent({
      source: contentSource,
      query: {
        section: sectionId,
        collectionId: collectionId,
        size: size,
        offset: offset,
      },
    });
  } else {
    let section = "";
    let collectionId = "";
    let matchedIds = [];
    if (contentSource === "stories-by-section") {
      section = getFullPath(requestUri);
    } else {
      section = getPathName(requestUri);
      if (
        [
          "pinellas-county",
          "pasco-county",
          "hillsborough-county",
          "hernando-county",
        ].includes(section)
      ) {
        section = section.replace("-county", "");
      }
      collectionId = collectionIds[section];
    }

    if (["/business", "/sports"].includes(section)) {
      const searchKey = section?.replace("/", "");
      matchedIds = getBusinessIds(globalContent, searchKey);
    }

    postDetails = useContent({
      source: contentSource,
      query: {
        section:
          (matchedIds.length > 0 && matchedIds.slice(0, 125)) ||
          sectionId ||
          section,
        collectionId: collectionId,
        size: size,
        offset: offset,
      },
    });
  }

  const year = dateType === "Date Format 2 (MMMM DD,YYYY)";

  const image = getImageValues(postDetails?.content_elements?.[0]) || "";
  const imgSizes = [
    { height: 0, width: 480 },
    { isDefault: true, height: 0, width: 620 },
  ];
  const urlList =
    postDetails?.content_elements?.[0]?.content_elements
      ?.filter((el) => el.type === "image")
      ?.map((el) => {
        return getV2ImageUrl({
          imageObject: el,
          imageSizes: imgSizes,
        });
      }) || [];
  const inlineImages =
    urlList?.map((el) => ({
      original: el,
      thumbnail: el,
    })) || [];

  if (postDetails?.content_elements[0]?.promo_items?.basic?.url) {
    inlineImages.unshift({
      original: urlList[0],
      thumbnail: urlList[0],
    });
  }

  return (
    <div className="banner-news">
      {postDetails?.content_elements?.length > 0 && (
        <>
          <div className="banner-image-container">
            {enableCarousel ? (
              <Carousel images={inlineImages} />
            ) : image?.additional_properties ? (
              <BasicImageV2
                displayCaption={false}
                imageSizes={imageSizes}
                imageObject={{ ...image }}
                published={image?.additional_properties?.published}
                publishDate={image?.created_date || image?.last_updated_date}
                onClick={() =>
                  handleRedirect(
                    requestUri,
                    postDetails?.content_elements[0]?.canonical_url
                  )
                }
              />
            ) : (
              <img
                src={DefaultImage}
                className="banner-image redirect-link"
                onClick={() =>
                  handleRedirect(
                    requestUri,
                    postDetails?.content_elements[0]?.canonical_url
                  )
                }
              />
            )}
            <div className="beacon-article-summary">
              {enablePublicationName &&
                findParent(postDetails?.content_elements[0]) && (
                  <p className="publication-name">
                    {findParent(postDetails?.content_elements[0])}
                  </p>
                )}
            </div>
            <h1
              className={
                layout === "one-col-with-image-vertical-list"
                  ? "beacon-feature-vertical-heading"
                  : "beacon-feature-heading redirect-link"
              }
              onClick={() =>
                handleRedirect(
                  requestUri,
                  postDetails?.content_elements[0]?.canonical_url
                )
              }>
              {postDetails?.content_elements[0]?.headlines?.basic}
            </h1>
            <p className="feature-subtitle">
              {truncateByCharacters(
                postDetails?.content_elements[0]?.description?.basic ||
                  postDetails?.content_elements[0]?.subheadlines?.basic,
                200
              )}
            </p>
            {enableSubheading && (
              <p>
                {postDetails?.content_elements[0]?.description?.basic ||
                  postDetails?.content_elements[0].subheadlines?.basic}
              </p>
            )}
            {enableSocialMedia && (
              <SocialShare
                item={postDetails?.content_elements[0]}
                customFields={{
                  networks: ["facebook", "twitter", "linkedin", "instagram"],
                }}
              />
            )}
          </div>
          <div className="row">
            {postDetails?.content_elements.slice(1).map((item, index) => {
              const date = formatToDayLabel(item?.publish_date, year);
              const image = getImageValues(item) || "";

              if (layout === "one-col-with-image-vertical-list") {
                return (
                  <div className="col-xs-12" key={index}>
                    <h4
                      className="beacon-feature-list-view-sub-heading redirect-link"
                      onClick={() =>
                        handleRedirect(requestUri, item?.canonical_url)
                      }>
                      {item?.headlines?.basic}
                    </h4>
                  </div>
                );
              }
              return (
                <div
                  className="col-xs-12 col-sm-4 col-md-4 beacon-small-layout btn-feature-sub-news"
                  key={index}>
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
                      src={DefaultImageTwo}
                      alt={item.title}
                      className="redirect-link"
                      onClick={() =>
                        handleRedirect(requestUri, item?.canonical_url)
                      }
                    />
                  )}
                  <div className="sub-news-content">
                    <div className="beacon-article-summary">
                      {enablePublicationName && findParent(item) && (
                        <p className="publication-name-small">
                          {findParent(item)}
                        </p>
                      )}
                    </div>
                    <h4
                      className="beacon-feature-sub-heading redirect-link"
                      onClick={() =>
                        handleRedirect(requestUri, item?.canonical_url)
                      }>
                      {item?.headlines?.basic}
                    </h4>
                    <div className="beacon-article-summary">
                      {/* {enableCategoryName && findCategory(item) && (
                        <p>{findCategory(item)}</p>
                      )} */}
                      {enableDate && <p>{date}</p>}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

FeatureStory.propTypes = {
  customFields: PropTypes.shape({
    contentSource: PropTypes.select(["collections", "stories-by-section"]).tag({
      label: "Content Source",
    }),
    layout: PropTypes.oneOf(Object.keys(layouts)).tag({
      label: "Layout",
    }),
    sectionId: PropTypes.string.tag({
      label: "Section ID",
    }),
    collectionId: PropTypes.string.tag({
      label: "Collection ID",
    }),
    collectionIds: PropTypes.kvp.tag({
      description:
        "Enter County or publication (e.g pinellas or st-petersburg), collection id in second field",
      label: "Add More Collection IDs",
      newItemText: "Add More Collection IDs",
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
    enableSubheading: PropTypes.bool.tag({
      label: "Enable Sub Heading",
      defaultValue: false,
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
    enableSocialMedia: PropTypes.bool.tag({
      label: "Enable Social Media",
      defaultValue: false,
    }),
    enableCarousel: PropTypes.bool.tag({
      label: "Enable Carousel",
      defaultValue: false,
    }),
  }),
};

FeatureStory.label = "Feature Story";

export default Consumer(FeatureStory);
