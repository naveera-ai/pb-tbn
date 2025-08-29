import React from "react";
import "./default.scss";
import SportNews from "../../../resources/images/specific-news.svg";
import { truncateByCharacters } from "../../../helpers/utils";

const specificNews = {
  mainNews: [
    {
      title:
        "Rays’ Drew Rasmussen happy to have ‘a little bit more leash’ in starts",
      description:
        "Notes | Saturday’s game was the first since his May 2023 elbow injury that the right-hander was allowed to work six full innings. TAMPA — Drew Rasmussen got t",
      image: SportNews,
      category: "Baseball",
      published_date: "Today",
    },
    {
      title:
        "Alex Palou makes history as 1st Spanish driver to win the Indianapolis ",
      description:
        "Palou holds off Chip Ganassi Racing teammate Marcus Ericsson over the closing laps.",
      image: SportNews,
      category: "Auto Racing",
      published_date: "Yesterday",
    },
  ],
  subNews: [
    {
      title:
        "Rays pitchers have new challenges, including more aggressive hitters",
      description:
        "A change to the strike zone, Steinbrenner Field conditions and bad luck on batted balls are also hurd",
      category: "Baseball",
      published_date: "Today",
    },
    {
      title: "Women’s soccer ‘trailblazer’ Erika Tymrak calls it a career",
      description:
        "The midfielder will wrap up more than a decade of playing professionally after the Sun’s inaugural season ends",
      category: "Auto Racing",
      published_date: "Yesterday",
    },
    {
      title:
        "These Lightning prospects are waiting in the wings for next season",
      description:
        "Several players took advantage of their time at AHL Syracuse and improved their stock in the organization",
      category: "Baseball",
      published_date: "Yesterday",
    },
  ],
};

export default function SpecificNews() {
  return (
    <div className="beacon-publication-specific-news margin-top">
      <div className="container">
        <div className="tbn-publication-main-news">
          <div className="row">
            {specificNews?.mainNews?.map((obj, index) => (
              <div
                key={index}
                className="col-xs-12 col-sm-6 col-md-6 col-lg-6 news-blog"
              >
                {obj.image && (
                  <img
                    src={obj.image}
                    alt={obj.title}
                    className="w-100 tbn-specific-news-image"
                  />
                )}
                <h4 className="publication-news-header line-height mb-0 margin-top">
                  <b>{truncateByCharacters(obj?.title, 50)}</b>
                </h4>
                <p className="publication-news-description line-height mb-0 ">
                  {truncateByCharacters(obj?.description, 150)}
                </p>
                <div className="d-flex align-center gap margin-top">
                  <p className=" d-flex align-center line-height common-description mb-0 ">
                    {obj?.category}{" "}
                  </p>{" "}
                  |{" "}
                  <p className=" d-flex align-center line-height common-description mb-0 ">
                    {obj?.published_date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="tbn-publication-sub-news margin-top">
          <div className="row">
            {specificNews?.subNews?.map((obj, index) => (
              <div
                key={index}
                className="col-xs-12 col-sm-4 col-md-4 col-lg-4 news-blog"
              >
                <h4 className="publication-news-header  line-height  mb-0">
                  <b>{truncateByCharacters(obj?.title, 60)}</b>
                </h4>
                <p className="publication-news-description line-height common-description mb-0">
                  {truncateByCharacters(obj?.description, 70)}
                </p>
                <div className="d-flex align-center gap margin-top">
                  <p className=" d-flex align-center  common-description mb-0">
                    {obj?.category}{" "}
                  </p>{" "}
                  |{" "}
                  <p className=" d-flex align-center  common-description mb-0">
                    {obj?.published_date}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
