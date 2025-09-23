import "./style.scss";
import Consumer from "fusion:consumer";
import { useContent } from "fusion:content";
import { useFusionContext } from "fusion:context";
import PropTypes from "prop-types";
import {
  findCategory,
  findParent,
  formatToDayLabel,
  generatePath,
  getFullPath,
  getPathName,
  truncateByCharacters,
} from "../../../helpers/utils";
import DefaultImage from "~/resources/images/default-image.svg";

const FeatureStory = ({ customFields }) => {
  const {
    contentSource,
    size,
    offset,
    sectionId,
    collectionId,
    collectionIds,
  } = customFields;

  let postDetails;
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
    const { requestUri } = useFusionContext();
    let section = "";
    let collectionId = "";
    if (contentSource === "stories-by-section") {
      section = getFullPath(requestUri);
    } else {
      section = getPathName(requestUri);
      collectionId = collectionIds[section];
    }

    postDetails = useContent({
      source: contentSource,
      query: {
        section: section,
        collectionId: collectionId,
        size: size,
        offset: offset,
      },
    });
  }

  return (
    <div className="banner-news">
      {postDetails?.content_elements?.length > 0 && (
        <>
          <div className="banner-image-container">
            <img
              src={
                postDetails?.content_elements[0]?.promo_items?.basic?.url ||
                DefaultImage
              }
              className="banner-image"
            />
            <a
              className="redirect-link"
              href={generatePath(
                postDetails?.content_elements[0]?.canonical_url
              )}>
              <h1>{postDetails?.content_elements[0]?.headlines?.basic}</h1>
            </a>
            <div className="banner-news-details">
              <p>{findParent(postDetails?.content_elements[0])}</p>
              {findCategory(postDetails?.content_elements[0]) && (
                <>
                  <span> | </span>
                  <p>{findCategory(postDetails?.content_elements[0])}</p>
                </>
              )}
              {postDetails?.content_elements[0]?.publish_date && (
                <>
                  <span> | </span>
                  <p>
                    {formatToDayLabel(
                      postDetails?.content_elements[0]?.publish_date
                    )}
                  </p>
                </>
              )}
            </div>
          </div>
          <div className="row">
            {postDetails?.content_elements.slice(1).map((item, index) => {
              const date = formatToDayLabel(item?.publish_date);
              return (
                <div
                  className="col-xs-12 col-sm-4 col-md-4 heading-xs-font btn-feature-sub-news"
                  key={index}>
                  <img
                    src={item?.promo_items?.basic?.url || DefaultImage}
                    alt={item.title}
                  />
                  <div className="sub-news-content">
                    <a
                      className="redirect-link"
                      href={generatePath(item?.canonical_url)}>
                      <h4>
                        {truncateByCharacters(item?.headlines?.basic, 40)}
                      </h4>
                    </a>
                    <div className="banner-news-details">
                      <p>{findParent(item)}</p> |<p>{findCategory(item)}</p> |
                      <p>{date}</p>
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
  }),
};

FeatureStory.label = "Feature Story";

export default Consumer(FeatureStory);
