import React from "react";
import ProductImage from "../../../resources/images/popular.svg";

const data = [
  {
    image: ProductImage,
    description: "Florida’s condo market is in crisis. Could a new law help? ",
  },
  {
    image: ProductImage,
    description: "Florida’s condo market is in crisis. Could a new law help?",
  },
  {
    image: ProductImage,
    description: "Florida’s condo market is in crisis. Could a new law help?",
  },
  {
    image: ProductImage,
    description: "Florida’s condo market is in crisis. Could a new law help?",
  },
  {
    image: ProductImage,
    description: "Florida’s condo market is in crisis. Could a new law help?",
  },
  {
    image: ProductImage,
    description: "Florida’s condo market is in crisis. Could a new law help?",
  },
];

export default function MostPopular() {
  return (
    <div className="beacon-most-popular-news">
      <div className="conatiner">
        <h2>
          <b>Most Popular</b>{" "}
        </h2>
        <div className="divider-icon"></div>
        {data.map((item, index) => (
          <div key={index} className="btn-most-popular-news-item ">
            <div className="col-xs-1 col-md-3">
              <img
                src={item.image}
                alt={item.description}
                className="most-popular-image"
              />
            </div>
            <div className="col-xs-11 col-md-9">
              <p>{item.description}</p>
            </div>
            <div className="col-xs-12 col-md-12 divider-icon"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
