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
      <h2>
        <b>Most Popular</b>{" "}
      </h2>
      {data.map((item, index) => (
        <div key={index} className="btn-most-popular-news-item">
          <img src={item.image} alt={item.description} />
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  );
}
