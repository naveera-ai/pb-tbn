import React, { useRef, useEffect, useState } from "react";
import { useFusionContext } from "fusion:context";
import classnames from "classnames";
import "./default.scss";
import Consumer from "fusion:consumer";
import PropTypes from "prop-types";
import ArticleBody from "@arc-core-components/feature_article-body";

import {
  findCategory,
  findParent,
  formatToDayLabel,
  getImageValues,
  getV2ImageUrl,
} from "../../../helpers/utils";
import inlineAdLogic from "../../global/ad/inlineAdLogic";
import { getAlignmentClassName, linkTopicPages } from "../../global/ad/helpers";
import InlineImages from "../../global/ad/inlineImages";
import InlineGallery from "../../global/ad/gallery";
import RawHTML from "../../global/ad/rawHTML";
import Video from "../../global/ad/video";
import Table from "../../global/ad/table";
import LinkList from "../../global/ad/linkList";
import SocialShare from "../social-share/default";
import Carousel from "../carousel/default";
import BasicImageV2 from "../../global/images/basic-image-v2";
import DefaultImage from "~/resources/images/default-image_1024x640.svg";

const Article = (props) => {
  const { requestUri } = useFusionContext();
  const globalContent = props.globalContent || {};
  const {
    content_elements: contentElements,
    publish_date: publishDate,
    revision,
    taxonomy: { tags } = {},
    subtype = null,
  } = globalContent;
  const published = revision?.published ?? false;
  const { disableAds = false, continuousScroll1Ads = 15 } =
    props && props.customFields;

  const { topicPages = null } = props.customFields;

  const articleBody = useRef(null);
  const [showTopMedRect, setShowTopMedRect] = useState(false);

  useEffect(() => {
    const pathParts = requestUri?.split("/") || [];
    const id = pathParts[pathParts.indexOf("ellipsis-preview") + 1];

    if (requestUri.includes("/ellipsis-preview")) {
      const isBeaconMediaStory = globalContent?._id && !globalContent?.redirect_to_tbt;
      console.log("DEBUG: globalContent", globalContent);
      console.log("DEBUG: raw data from source", globalContent?._debug_raw_data);
      console.log("DEBUG: id", id);
      console.log("DEBUG: redirect_to_tbt flag", globalContent?.redirect_to_tbt);
      console.log("DEBUG: isBeaconMediaStory calculation", isBeaconMediaStory);

      if (globalContent?.redirect_to_tbt && !isBeaconMediaStory) {
        console.log("DEBUG: WOULD REDIRECT TO TBT");
        // window.location.href = `https://www.tampabaytest.com/ellipsis-preview/${id}/?_ignoreCache=true`;
      } else if (globalContent?.websites?.tbt && !isBeaconMediaStory) {
        console.log("DEBUG: WOULD REDIRECT TO TBT (via websites.tbt)");
        // window.location.href = `https://www.tampabaytest.com/ellipsis-preview/${id}/?_ignoreCache=true`;
      }
    }
  }, [requestUri, globalContent]);

  const elementClasses = {
    imageClasses: "article__body-image",
    oembedClasses: "article__body-oembed",
    blockquoteClasses: "article__body-blockquote",
    pullquoteClasses: "article__body-pullquote",
    rawHTMLClasses: "article__body-html",
    tableClasses: "article__body-table",
    interstitialClasses: "article__body-interstitial",
    linkListClasses: "article__body-linklist",
  };

  const alignmentClasses = {
    left: "article__body-float article__body-float-left",
    right: "article__body-float article__body-float-right",
    center: "article__body-align article__body-align-center",
  };

  const authordetails = globalContent?.credits?.by?.[0];

  const authorImage =
    authordetails?.image?.url ||
    authordetails?.image_url ||
    authordetails?.profile?.headshot?.url;

  const articleBodyElements = disableAds
    ? contentElements
    : inlineAdLogic(
      contentElements,
      globalContent,
      showTopMedRect,
      continuousScroll1Ads,
    );

  useEffect(() => {
    if (
      articleBody.current &&
      articleBody.current.lastChild &&
      articleBody.current.lastChild.childNodes &&
      articleBody.current.lastChild.childNodes.length > 0
    ) {
      linkTopicPages(topicPages, articleBody, tags);
    }
  }, [articleBodyElements]);

  const [previousUrl, setPreviousUrl] = useState();

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      typeof sessionStorage !== "undefined"
    ) {
      const lastUrl = sessionStorage.getItem("previousUrl");
      setPreviousUrl(lastUrl || "");
    }
  }, [requestUri]);

  const segments = previousUrl
    ?.split("?")[0]
    .replace(/^\/+|\/+$/g, "")
    .split("/")
    .filter(Boolean);
  const imageSizes = [
    { height: 0, width: 480 },
    { isDefault: true, height: 0, width: 620 },
  ];

  const authors = globalContent?.credits?.by
    ?.map((author) => author?.name?.replace(/^By\s+/i, ""))
    .join(", ");

  const urlList =
    contentElements
      ?.filter((el) => el?.type === "image")
      ?.map((el) =>
        getV2ImageUrl({
          imageObject: el,
          imageSizes,
        }),
      )
      ?.filter(Boolean) || [];

  const inlineImages = urlList.map((url) => ({
    original: url,
    thumbnail: url,
  }));

  // if (globalContent?.promo_items?.basic?.url) {
  //   inlineImages.unshift({
  //     original: urlList[0],
  //     thumbnail: urlList[0],
  //   });
  // }

  const image = getImageValues(globalContent) || "";
  return (
    <div className="beacon-publication-specific-article ">
      <div className="container">
        <div className="row">
          <div className="col-xs-12  col-md-12  article-news-blog">
            {globalContent?.promo_items && segments?.[0] != "viewpoints" && (
              <BasicImageV2
                displayCaption={false}
                imageSizes={imageSizes}
                imageObject={{ ...image }}
                published={image?.additional_properties?.published}
                publishDate={image?.created_date || image?.last_updated_date}
                onClick={() =>
                  handleRedirect(
                    requestUri,
                    globalContent?.canonical_url,
                  )
                }
              />
            )}
            <p className="image-caption">
              {globalContent?.promo_items?.basic?.caption}
            </p>
            <h2 className="tbn-specific-article-header  mb-0 margin-top">
              {globalContent?.headlines?.basic}
            </h2>
            <p className="tbn-specific-article-description margin-bottom line-height">
              {globalContent?.description?.basic ||
                globalContent?.subheadlines?.basic}
            </p>
            <p className="tbn-specific-article-description common-description line-height mb-0 ">
              {authors && `By ${authors}`}
            </p>
            <div className="beacon-article-summary margin-top">
              {/* {findParent(globalContent) && (
                <p className="tbn-specific-article-date">
                  {findParent(globalContent)}
                </p>
              )}
              {findCategory(globalContent) && (
                <p className="tbn-specific-article-date">
                  {findCategory(globalContent)}
                </p>
              )} */}

              <p className="tbn-specific-article-date">
                {formatToDayLabel(globalContent?.display_date, true)}
              </p>
            </div>

            <SocialShare
              item={globalContent}
              customFields={{
                networks: ["facebook", "twitter", "linkedin", "instagram"],
              }}
            />

            {articleBodyElements && (
              <article
                className="article__body"
                id="articleBody"
                ref={articleBody}>
                <ArticleBody
                  data={articleBodyElements}
                  elementClasses={elementClasses}
                  alignmentClasses={alignmentClasses}
                  renderElement={(element) => {
                    const {
                      type,
                      alignment,
                      block_properties: blockProperties,
                      content,
                      additional_properties: additionalProperties,
                    } = element;
                    const alignmentClassName = alignmentClasses
                      ? getAlignmentClassName(alignmentClasses, alignment)
                      : null;

                    const addAlignmentClass = (className) => {
                      return classnames(alignmentClassName, className);
                    };

                    if (
                      type === "text" &&
                      content === "<br/>" &&
                      additionalProperties.inline_comments &&
                      additionalProperties.inline_comments.length > 0
                    )
                      /* If the element contains a single <br> generated by an inline comment made in ARC
                  don't render anything. */
                      return null;

                    if (
                      type === "text" &&
                      blockProperties &&
                      blockProperties.dropcap &&
                      blockProperties.dropcap === "letter"
                    ) {
                      return (
                        <p
                          className={`dropcap`}
                          dangerouslySetInnerHTML={{ __html: element.content }}
                        />
                      );
                    }
                    if (type === "header" && element.level === 1)
                      return (
                        <h2
                          className="h1"
                          dangerouslySetInnerHTML={{ __html: element.content }}
                        />
                      );
                    if (type === "correction")
                      return (
                        <div
                          className={`article__body-correction type-${element.correction_type}`}>
                          <p>
                            <span>{`${element.correction_type}: `}</span>
                            {element.text}
                          </p>
                        </div>
                      );
                    if (type === "interstitial_link")
                      return (
                        <div
                          className={addAlignmentClass(
                            elementClasses.interstitialClasses,
                          )}>
                          <span className={`article__body-interstitial-span`}>
                            Related:{" "}
                          </span>
                          <a href={`${element.url}`}>{element.content}</a>
                        </div>
                      );
                    if (type === "link_list") {
                      return (
                        <div
                          className={addAlignmentClass(
                            elementClasses.linkListClasses,
                          )}>
                          <LinkList element={element} />
                        </div>
                      );
                    }
                    if (type === "table") {
                      return (
                        <div
                          className={addAlignmentClass(
                            elementClasses.tableClasses,
                          )}>
                          <table className={"element-table"}>
                            <Table element={element} />
                          </table>
                        </div>
                      );
                    }
                    if (type === "divider")
                      return <div className="article__body-divider">• • •</div>;
                    if (type === "image") {
                      return (
                        // <InlineImages
                        //   imageClasses={addAlignmentClass(
                        //     elementClasses.imageClasses,
                        //   )}
                        //   imageObject={element}
                        //   publishDate={publishDate}
                        //   published={published}
                        //   subtype={subtype}
                        // />
                        <></>
                      );
                    }
                    if (type === "gallery") {
                      return <InlineGallery element={element} />;
                    }
                    if (type === "raw_html") {
                      return (
                        <RawHTML
                          rawHTMLClasses={addAlignmentClass(
                            elementClasses.rawHTMLClasses,
                          )}
                          content={element.content}
                          id={element._id}
                          subtype={subtype}
                        />
                      );
                    }
                    if (
                      type === "oembed_response" &&
                      element.raw_oembed.provider_name === "YouTube"
                    ) {
                      return (
                        <div
                          className="article__body-video"
                          data-oembed-type="youtube">
                          <Video video={element.raw_oembed._id} />
                        </div>
                      );
                    }
                    return undefined;
                  }}
                />
              </article>
            )}

            {inlineImages && inlineImages.length > 0 && (
              <div className="mt-4 mb-4">
                <Carousel images={inlineImages} />
              </div>
            )}

            <div class="author-box">
              <img
                src={authorImage || DefaultImage}
                alt="Author"
                class="author-photo"
              />

              <div class="author-info">
                <div class="author-section">Author</div>
                <div class="author-name">{authors}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Article.propTypes = {
  globalContent: PropTypes.object,
  customFields: PropTypes.shape({
    disableAds: PropTypes.boolean.tag({
      label: "Disable Ads for the Article Body",
    }),
    continuousScroll1Ads: PropTypes.number.tag({
      label: "Number of continuousScroll1 Ads (-1 for unlimited)",
    }),
    topicPages: PropTypes.kvp.tag({
      label: "Topic Keyword and URL",
      group: "Topic Pages",
      description: "Add topic page keyword and corresponding topic page slug",
    }),
  }),
};

Article.label = "Article";

export default Consumer(Article);
