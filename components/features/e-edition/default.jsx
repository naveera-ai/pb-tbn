import React from "react";
import EditionPaper from "../../../resources/images/eEdition.png";
import EditionPaper1 from "../../../resources/images/eEdition1.png";
import EditionPaper2 from "../../../resources/images/eEdition2.png";

const data = [
  {
    id: 1,
    image: EditionPaper,
  },
  {
    id: 2,
    image: EditionPaper1,
  },
  {
    id: 3,
    image: EditionPaper2,
  },
];

export default function Edition() {
  return (
    <div className="beacon-most-popular-news">
      <h2>
        <b>Last Week’s e-Edition </b>{" "}
      </h2>

      {data.map((item, index) => (
        <div className="container">
          <div
            key={index}
            className="btn-most-popular-news-item"
            style={{ justifyContent: "center" }}
          >
            <img
              src={item.image}
              alt="Edition Paper"
              className="edition-image"
              style={{
                width: "100%",
                minHeight: "200px",
                objectFit: "contain",
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
