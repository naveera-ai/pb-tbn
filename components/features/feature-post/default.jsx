import React from "react";
import BannerImage from "../../../resources/images/Banner.svg";
import ProductImage from "../../../resources/images/subnews.png";
import Layout from "./layouts.json";

const data = [
  {
    image: ProductImage,
    title: "AI Innovations at Tech Expo",
    category: "Technology",
    time: "Today",
  },
  {
    image: ProductImage,
    title: "New Breakthrough in Cancer ",
    category: "Health",
    time: "Yesterday",
  },
  {
    image: ProductImage,
    title: "Champions League Highlights",
    category: "Sports",
    time: "One Week Ago",
  },
];

export default function Banner() {
  return (
    <div className=" banner-news">
      <div className="banner-image-container">
        <img src={BannerImage} alt="Banner" className="banner-image" />
        <h1>Florida’s condo market is in crisis. Could a new law help?</h1>
        <div className="banner-news-details">
          <p>St. Petersburg Beacon - East</p> |<p>Politics</p> |<p>Today</p>
        </div>
      </div>
      <div className="row">
        {data.map((item, index) => (
          <div className="col-xs-12 col-md-4 heading-xs-font" key={index}>
            <img src={item.image} alt={item.title} />
            <h4>{item.title}</h4>
            <div className="banner-news-details">
              <p>{item.category}</p> |<p>{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
