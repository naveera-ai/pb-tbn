import React, { useRef, useEffect, useState } from "react";
import classnames from "classnames";
import "./default.scss";
import Consumer from "fusion:consumer";
import PropTypes from "prop-types";
import ArticleBody from "@arc-core-components/feature_article-body";

import {
  findCategory,
  findParent,
  formatToDayLabel,
} from "../../../helpers/utils";
import ArticleFacebook from "../../../resources/icons/ArticleFacebook";
import ArticleInstagram from "../../../resources/icons/ArticleInstagram";
import ArticleTwitter from "../../../resources/icons/ArticleTwitter";
import ArticleLinkedIn from "../../../resources/icons/ArticleLinkedIn";
import inlineAdLogic from "./inlineAdLogic";
import { getAlignmentClassName, linkTopicPages } from "./helpers";
import InlineImages from "./inlineImages";
import InlineGallery from "./gallery";
import RawHTML from "./rawHTML";
import Video from "./video";
import Table from "./table";
import LinkList from "./linkList";
import Carousel from "../carousel/default";

const Article = (props) => {
  const {
    globalContent: {
      content_elements: contentElements,
      publish_date: publishDate,
      revision,
      taxonomy: { tags } = {},
      subtype = null,
    } = {},
  } = props;
  const published = revision?.published ?? false;
  const { globalContent } = props;
  console.log("globalContent", globalContent);
  const { disableAds = false, continuousScroll1Ads = 15 } =
    props && props.customFields;

  const { topicPages = null } = props.customFields;

  const articleBody = useRef(null);
  const [showTopMedRect, setShowTopMedRect] = useState(false);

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

  const articleBodyElements = disableAds
    ? contentElements
    : inlineAdLogic(
        contentElements,
        globalContent,
        showTopMedRect,
        continuousScroll1Ads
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

  const authors = globalContent?.credits?.by
    .map((author) => {
      return author.name;
    })
    .join(",");

  const shareUrl = typeof window !== "undefined" ? window.location.href : "";

   const inlineImages =
    contentElements
      ?.filter((el) => el.type === "image" && el.url)
      ?.map((el) => ({
        original: el.url,
        thumbnail: el.url,
      })) || [];

    if (globalContent?.promo_items?.basic?.url) {
    inlineImages.unshift({
      original: globalContent.promo_items.basic.url,
      thumbnail: globalContent.promo_items.basic.url,
    });
  }

  return (
    <div className="beacon-publication-specific-article ">
      <div className="container">
        <div className="row">
          <div className="col-xs-12  col-md-12  article-news-blog">
            {globalContent?.promo_items?.basic?.url && (
              <img
                src={globalContent?.promo_items?.basic?.url}
                className="w-100 tbn-specific-article-image"
              />
            )}
            <h2 className="tbn-specific-article-header  mb-0 margin-top">
              <b>{globalContent?.headlines?.basic}</b>
            </h2>
            <p className="tbn-specific-article-description margin-bottom line-height  ">
              {globalContent?.subheadlines?.basic}
            </p>
            <p className="tbn-specific-article-description common-description line-height mb-0 ">
              By {authors}
            </p>
            <div className="beacon-article-summary margin-top">
              <p className="tbn-specific-article-description">
                {findParent(globalContent)}
              </p>

              <p className="tbn-specific-article-description">
                {findCategory(globalContent)}
              </p>

              <p className="tbn-specific-article-description">
                {formatToDayLabel(
                  globalContent?.publish_date || globalContent?.display_date,
                  true
                )}
              </p>
            </div>

            <div className="d-flex align-center gap margin-top tbn-social-media-icons">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                  shareUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Facebook">
                <ArticleFacebook />
              </a>
              <a
                href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(
                  shareUrl
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on LinkedIn">
                <ArticleLinkedIn />
              </a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(
                  shareUrl
                )}&text=${encodeURIComponent(
                  globalContent?.headlines?.basic || ""
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Twitter">
                <ArticleTwitter />
              </a>
              <a
                href={`https://www.instagram.com/`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Share on Instagram">
                <ArticleInstagram />
              </a>
            </div>

            {/* {inlineImages.length > 0 && <Carousel images={inlineImages} />} */}

            {articleBodyElements && (
              <article className="article__body" id="articleBody" ref={articleBody}>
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
                            elementClasses.interstitialClasses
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
                            elementClasses.linkListClasses
                          )}>
                          <LinkList element={element} />
                        </div>
                      );
                    }
                    if (type === "table") {
                      return (
                        <div
                          className={addAlignmentClass(
                            elementClasses.tableClasses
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
                        <InlineImages
                          imageClasses={addAlignmentClass(
                            elementClasses.imageClasses
                          )}
                          imageObject={element}
                          publishDate={publishDate}
                          published={published}
                          subtype={subtype}
                        />
                      );
                    }
                    if (type === "gallery") {
                      return <InlineGallery element={element} />;
                    }
                    if (type === "raw_html") {
                      return (
                        <RawHTML
                          rawHTMLClasses={addAlignmentClass(
                            elementClasses.rawHTMLClasses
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
