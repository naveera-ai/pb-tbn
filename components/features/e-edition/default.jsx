import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  API_BASE_URL,
  S3_BUCKET_URL,
  API_AUTHORIZATION,
} from "fusion:environment";

const Edition = ({ customFields }) => {
  const { viewType = "vertical" } = customFields;
  const isHorizontal = viewType === "horizontal";

  const [editions, setEditions] = useState([]);

  useEffect(() => {
    getPageDetails();
  }, []);

  const getPageDetails = () => {
    let pageDetails = [];
    fetch(`${API_BASE_URL}/v1/editions?type=week-edition`, {
      method: "GET",
      headers: {
        Authorization: API_AUTHORIZATION,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        pageDetails = data.data;
        setEditions(pageDetails);
      })
      .catch((error) => {
        console.error("Error fetching e-edition data:", error);
      });
  };

  const handleImageClick = (edition) => {
    if (edition.pdf) {
      window.open(
        `${S3_BUCKET_URL}/${edition.pdf}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  return (
    <div className="beacon-most-popular-news">
      <div className="container">
        <h2 className="beacon-feature-title">
          <b>Last Week’s e-Edition</b>
        </h2>
        <div className="divider-icon"></div>

        <div
          style={{
            display: "flex",
            flexDirection: isHorizontal ? "row" : "column",
            flexWrap: isHorizontal ? "wrap" : "nowrap",
            gap: "1rem",
            justifyContent: "center",
            alignItems: "center",
          }}>
          {editions?.map((edition) => (
            <div
              key={edition.id}
              style={{
                width: isHorizontal ? "30%" : "100%",
                cursor: "pointer",
                textAlign: "center",
              }}
              onClick={() => handleImageClick(edition)}>
              <img
                src={`${S3_BUCKET_URL}/${edition.cover}`}
                alt={`Edition ${edition.id}`}
                style={{
                  width: "100%",
                  minHeight: "200px",
                  objectFit: "contain",
                  border: "1px solid #ccc",
                  borderRadius: "8px",
                  transition: "opacity 0.3s ease",
                }}
              />
              <div className="divider-icon"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

Edition.propTypes = {
  customFields: PropTypes.shape({
    viewType: PropTypes.oneOf(["vertical", "horizontal"]),
    contentSource: PropTypes.oneOf(["e-edition"]).tag({
      label: "Content Source",
    }),
  }),
};

Edition.label = "E-Edition";

export default Edition;
