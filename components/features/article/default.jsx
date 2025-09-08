import React from "react";
import "./default.scss";
import PublicationArticle from "../../../resources/images/publicationArticle.svg";
import { truncateByCharacters } from "../../../helpers/utils";
import ArticleFacebook from "../../../resources/icons/ArticleFacebook";
import ArticleInstagram from "../../../resources/icons/ArticleInstagram";
import ArticleTwitter from "../../../resources/icons/ArticleTwitter";
import ArticleLinkedIn from "../../../resources/icons/ArticleLinkedIn";

const specificArticle = [
  {
    title:
      "Local heroes shine as Pasco-Hernando clinches juco championship with a spirited performance.",
    description:
      "With a roster built on local talent, PHSC achieves an impressive 52-10 record, triumphing in the NJCAA Division II World Series.",
    image: PublicationArticle,
    ownership: "By LEE CLARK ZUMPE",
    category: "Baseball",
    published_date: "October 10, 2023",
    views: "Views 26562",
    article_description:
      "Nature showcases a myriad of reproductive strategies, from the resilience of dandelions to the grace of giraffes, illustrating life's adaptability.",
  },
];

const Article = () => {
  return (
    <div className="beacon-publication-specific-article ">
      <div className="container p-0 margin-top">
        <div className="tbn-publication-main-news">
          <div className="row">
            {specificArticle?.map((obj, index) => (
              <div
                key={index}
                className="col-xs-12  col-md-12  article-news-blog"
              >
                {obj.image && (
                  <img
                    src={obj?.image}
                    alt={obj?.title}
                    className="w-100 tbn-specific-article-image"
                  />
                )}
                <h2 className="tbn-specific-article-header  mb-0 margin-top">
                  <b>{truncateByCharacters(obj?.title, 100)}</b>
                </h2>
                <p className="tbn-specific-article-description margin-bottom line-height  ">
                  {truncateByCharacters(obj?.description, 150)}
                </p>
                <p className="tbn-specific-article-description common-description line-height mb-0 ">
                  {obj?.ownership}
                </p>
                <div className="d-flex align-center gap margin-top">
                  <p className="tbn-specific-article-description d-flex align-center line-height common-description mb-0 ">
                    {obj?.category}{" "}
                  </p>{" "}
                  |{" "}
                  <p className="tbn-specific-article-description d-flex align-center line-height common-description mb-0 ">
                    {obj?.views}{" "}
                  </p>{" "}
                  |{" "}
                  <p className="tbn-specific-article-description d-flex align-center line-height common-description mb-0 ">
                    {obj?.published_date}
                  </p>
                </div>

                <div className="d-flex align-center gap margin-top tbn-social-media-icons">
                  <ArticleFacebook /> <ArticleLinkedIn /> <ArticleTwitter />{" "}
                  <ArticleInstagram />
                </div>
                <p className="tbn-specific-article-description secondary-article-description line-height mb-0 ">
                  {obj?.article_description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

Article.label = "Article";

export default Article;
