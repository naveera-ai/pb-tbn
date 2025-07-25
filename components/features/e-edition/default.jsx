import React from "react";
import EditionPaper from "../../../resources/images/eEdition.svg";

const data = [
  {
    id: 1,
    image: EditionPaper,
  },
  {
    id: 2,
    image: EditionPaper,
  },
  {
    id: 3,
    image: EditionPaper,
  },
];

export default function Edition() {
  return (
    <div className="beacon-most-popular-news">
      <h2>
        <b>Last Week’s e-Edition </b>{" "}
      </h2>
      {data.map((item, index) => (
        <div
          key={index}
          className="btn-most-popular-news-item"
          style={{ justifyContent: "center" }}
        >
          <img
            src={item.image}
            alt="Edition Paper"
            className="edition-image"
            style={{ width: "100%", minHeight: "200px", objectFit: "fill" }}
          />
        </div>
      ))}
    </div>
  );
}
