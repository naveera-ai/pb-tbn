import React from "react";

const data = [
  {
    id: 1,
    title: "A conservative argues for Florida’s clean energy economy ",
  },
  {
    id: 2,
    title:
      "US wins 1st world hockey title in 92 years with OT victory over Switzerland",
  },
  {
    id: 3,
    title:
      "Rays’ Ryan Pepiot is hot but unbothered in strong start vs. Blue Jays",
  },
  {
    id: 4,
    title:
      "Rays’ Ryan Pepiot is hot but unbothered in strong start vs. Blue Jays",
  },
  {
    id: 5,
    title: "A conservative argues for Florida’s clean energy economy ",
  },
  {
    id: 6,
    title:
      "Rays’ Ryan Pepiot is hot but unbothered in strong start vs. Blue Jays",
  },
];

export default function LatestNews() {
  return (
    <div className="beacon-most-popular-news">
      <h2>
        <b>Latest News</b>{" "}
      </h2>
      <div className=" divider-icon"></div>

      <div className="container">
        {data.map((item, index) => (
          <div key={index} className="btn-most-popular-news-item row">
            <div className="col-xs-1 col-md-1">
              <h1>{item.id}</h1>
            </div>
            <div className="col-xs-11 col-md-11">
              <p>{item.title}</p>
            </div>
            <div className="col-xs-12 col-md-12 divider-icon"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
