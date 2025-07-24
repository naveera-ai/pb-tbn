import React, { useState, useEffect } from "react";
import { ENVIRONMENT } from "fusion:environment";
import { useFusionContext } from "fusion:context";
import "./header.css";
import countyData from "../global/county-navigation/county-publication-mapping.json";

const generatePath = (path) => {
  const basePath =
    ENVIRONMENT === "tbt-sandbox-1eb7f515" || ENVIRONMENT === "localhost"
      ? ""
      : "";
  return `${basePath}${path}/?_website=beacon-media&mxId=${
    ENVIRONMENT === "localhost" ? "00000000" : "1eb7f515"
  }`;
};

const CountyHeader = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [selectedCounty, setSelectedCounty] = useState(null);
  const [selectedPublication, setSelectedPublication] = useState(null);
  const { customFields } = useFusionContext();
  const secondaryBg = customFields?.secondaryBgColor || "#F8B038";

  useEffect(() => {
    if (!document.querySelector("#font-awesome-js")) {
      const script = document.createElement("script");
      script.src = "https://kit.fontawesome.com/c1fd2147f6.js";
      script.crossOrigin = "anonymous";
      script.id = "font-awesome-js";
      document.body.appendChild(script);
    }
  }, []);

  const handleCountyClick = (countyName, event) => {
    event.preventDefault();
    const county = countyData.find(
      (c) => c.county.toLowerCase() === countyName.toLowerCase()
    );
    if (county) {
      setSelectedCounty(county);
      setSelectedPublication(null);
      setActiveDropdown(countyName);
    }
  };

  const handlePublicationClick = (publication, event) => {
    event.preventDefault();
    setSelectedPublication(publication);
  };

  const handleHomeClick = () => {
    setSelectedCounty(null);
    setSelectedPublication(null);
  };

  const closeDropdowns = () => {
    setActiveDropdown(null);
    setSelectedCounty(null);
    setSelectedPublication(null);
  };

  // Add event listener to close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        !event.target.closest(".secondary-menu") &&
        !event.target.closest(".dropdown-content")
      ) {
        closeDropdowns();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className="secondary-navigation"
      style={{ backgroundColor: secondaryBg }}
    >
      <div className="nav-container container">
        <div className="menu-container">
          <i className="fas fa-bars hamburger-icon"></i>

          <ul className="secondary-menu">
            {countyData.map((county) => (
              <li
                className={`secondary-item ${
                  activeDropdown === county.county ? "active" : ""
                }`}
                key={county.county}
              >
                <div className="nav-item-group">
                  <b className="nav-text">
                    <a
                      href={generatePath(county.url)}
                      //   onClick={(e) => handleCountyClick(county.county, e)}
                    >
                      {county.county}
                    </a>
                  </b>
                  <i className="fas fa-chevron-down dropdown-arrow"></i>
                </div>

                {/* County dropdown */}
                {activeDropdown === county.county && (
                  <div className="dropdown-content">
                    {selectedCounty && !selectedPublication && (
                      <div className="publication-list">
                        <button
                          className="home-button"
                          onClick={handleHomeClick}
                        >
                          <i className="fas fa-home"></i> Home
                        </button>
                        {selectedCounty.publication.map((pub) => (
                          <a
                            key={pub.url}
                            className="dropdown-item"
                            href={generatePath(pub.url)}
                            onClick={(e) => handlePublicationClick(pub, e)}
                          >
                            {pub.name}
                            <i className="fas fa-chevron-right"></i>
                          </a>
                        ))}
                      </div>
                    )}

                    {selectedPublication && (
                      <div className="category-list">
                        <button
                          className="home-button"
                          onClick={handleHomeClick}
                        >
                          <i className="fas fa-home"></i> Home
                        </button>
                        <div className="breadcrumb">
                          {selectedCounty.county} &gt;{" "}
                          {selectedPublication.name}
                        </div>
                        {selectedPublication.category.map((cat) => (
                          <a
                            key={cat.url}
                            className="dropdown-item"
                            href={generatePath(cat.url)}
                          >
                            {cat.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </li>
            ))}

            {/* Static items */}
            <li className="secondary-item">
              <div className="nav-item-single">
                <b className="nav-text">
                  <a href={generatePath("/arts-entertainment")}>A&E</a>
                </b>
              </div>
            </li>
            <li className="secondary-item">
              <div className="nav-item-single">
                <b className="nav-text">
                  <a href={generatePath("/newsletters")}>Newsletters</a>
                </b>
              </div>
            </li>
          </ul>

          <i className="fas fa-search search-icon"></i>
        </div>
      </div>
    </div>
  );
};

export default CountyHeader;
