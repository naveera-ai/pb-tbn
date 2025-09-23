import React from "react";
import "./default.scss";
import Consumer from "fusion:consumer";
import PropTypes from "prop-types";
import {
  findCategory,
  findParent,
  formatToDayLabel,
  truncateByCharacters,
} from "../../../helpers/utils";
import ArticleFacebook from "../../../resources/icons/ArticleFacebook";
import ArticleInstagram from "../../../resources/icons/ArticleInstagram";
import ArticleTwitter from "../../../resources/icons/ArticleTwitter";
import ArticleLinkedIn from "../../../resources/icons/ArticleLinkedIn";
import DefaultImage from "~/resources/images/default-image.svg";

const Article = ({ globalContent }) => {
  console.log("globalContent", globalContent);
  return (
    <div className="beacon-publication-specific-article ">
      <div className="container p-0 margin-top d-flex flex-column">
        <div className="tbn-publication-main-news d-flex flex-wrap">
          <div className="row">
            <div className="col-xs-12  col-md-12  article-news-blog">
              <img
                src={globalContent?.promo_items?.basic?.url || DefaultImage}
                className="w-100 tbn-specific-article-image"
              />
              <h2 className="tbn-specific-article-header  mb-0 margin-top">
                <b>{globalContent?.headlines?.basic}</b>
              </h2>
              <p className="tbn-specific-article-description margin-bottom line-height  ">
                {globalContent?.description}
              </p>
              <p className="tbn-specific-article-description common-description line-height mb-0 ">
                {globalContent?.ownership}
              </p>
              <div className="d-flex align-center gap margin-top">
                <p className="tbn-specific-article-description d-flex align-center line-height common-description mb-0 ">
                  {findParent(globalContent)}
                </p>
                |
                <p className="tbn-specific-article-description d-flex align-center line-height common-description mb-0 ">
                  {findCategory(globalContent)}
                </p>
                |
                <p className="tbn-specific-article-description d-flex align-center line-height common-description mb-0 ">
                  {formatToDayLabel(
                    globalContent?.first_publish_date ||
                      globalContent?.display_date
                  )}
                </p>
              </div>

              <div className="d-flex align-center gap margin-top tbn-social-media-icons">
                <ArticleFacebook /> <ArticleLinkedIn /> <ArticleTwitter />
                <ArticleInstagram />
              </div>
              <p className="tbn-specific-article-description secondary-article-description line-height mb-0 ">
                {globalContent?.article_description}
              </p>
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
