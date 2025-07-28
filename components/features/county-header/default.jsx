import React, { useState, useEffect } from "react";
import { ENVIRONMENT } from "fusion:environment";
import { useFusionContext } from "fusion:context";
import "./header.scss";
import countyData from "../global/county-navigation/county-publication-mapping.json";

const generatePath = (path, countyName = null, isPublication = false) => {
  const cleanPath = path.replace(/\/+$/, '');
    const website = isPublication 
      ? 'beacon-media-projects' 
      : ["pinellas", "pasco", "hillsborough", "hernando", "more"].includes(countyName?.toLowerCase()) 
        ? 'beacon-media' 
        : 'tampa-bay-projects';

    return `${cleanPath}?_website=${website}&mxId=${
    ENVIRONMENT === "localhost" ? "00000000" : "2a693e6d"
  }`;
};

const CountyHeader = () => {
  const [currentCounty, setCurrentCounty] = useState(null);
  const [currentPublication, setCurrentPublication] = useState(null);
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

  const handleCountyClick = (county) => {
    setCurrentCounty(county);
    setCurrentPublication(null);
  };

  const handlePublicationClick = (publication) => {
    setCurrentPublication(publication);
  };

  const handleBackToCounties = () => {
    setCurrentCounty(null);
  };

  const handleBackToPublications = () => {
    setCurrentPublication(null);
  };

  // Static items for different levels
  const staticItems = {
    county: [
      { name: "A&E", path: "/arts-entertainment" },
      { name: "Newsletters", path: "/newsletters" }
    ],
    publication: [
      { name: "A&E", path: "/arts-entertainment" },
      { name: "Classifieds", path: "/classifieds" }
    ],
    category: [
      { name: "A&E", path: "/arts-entertainment" }
    ]
  };

  const renderStaticItems = (level) => (
    staticItems[level].map((item) => (
      <li className="secondary-item" key={item.name}>
        <div className="nav-item-single">
          <b className="nav-text">
            <a href={generatePath(item.path)}>{item.name}</a>
          </b>
        </div>
      </li>
    ))
  );

  const renderCountyLevel = () => (
    <>
      {countyData.map((county) => (
        <li className="secondary-item" key={county.county}>
          <div className="nav-item-group">
            <b className="nav-text">
              <a 
                href={generatePath(county.url, county.county)} 
                onClick={(e) => {
                  e.preventDefault();
                  handleCountyClick(county.county);
                }}
              >
                {county.county}
              </a>
            </b>
            <i className="fas fa-chevron-down dropdown-arrow"></i>
          </div>
        </li>
      ))}
      {renderStaticItems('county')}
    </>
  );

  const renderPublicationLevel = () => {
    const publications = countyData.find(c => c.county === currentCounty)?.publication || [];
    
    return (
      <>
        <li className="secondary-item">
          <div className="nav-item-group">
            <b className="nav-text">
              <a 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  handleBackToCounties();
                }}
              >
              County
              </a>
            </b>
          </div>
        </li>
        {publications.map((pub) => (
          <li className="secondary-item" key={pub.name}>
            <div className="nav-item-group">
              <b className="nav-text">
                <a 
                  href={generatePath(pub.url, currentCounty, true)}
                  onClick={(e) => {
                    e.preventDefault();
                    handlePublicationClick(pub);
                  }}
                >
                  {pub.name}
                </a>
              </b>
            </div>
          </li>
        ))}
        {renderStaticItems('publication')}
      </>
    );
  };

  const renderCategoryLevel = () => {
    const categories = ['News', 'Sports', 'Business', 'Food', 'Multimedia','A&E'];
    
    return (
      <>
        <li className="secondary-item">
          <div className="nav-item-group">
            <b className="nav-text">
              <a 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  handleBackToPublications();
                }}
              >
              Home
              </a>
            </b>
          </div>
        </li>
        {categories.map((category) => (
          <li className="secondary-item" key={category}>
            <div className="nav-item-group">
              <b className="nav-text">
                <a href={generatePath(
                  `${currentCounty?.url}${currentPublication?.url}/${category.toLowerCase().replace('&', '-')}`,
                  currentCounty,
                  true
                )}>
                  {category}<i className="fas fa-chevron-down dropdown-arrow"></i>
                </a>
              </b>
            </div>
          </li>
        ))}
      </>
    );
  };

  return (
    <div className="secondary-navigation" style={{ backgroundColor: secondaryBg }}>
      <div className="nav-container">
        <div className="menu-container">
          <i className="fas fa-bars hamburger-icon"></i>
          
          <ul className="secondary-menu">
            {!currentCounty ? renderCountyLevel() : 
             !currentPublication ? renderPublicationLevel() : 
             renderCategoryLevel()}
          </ul>
          
          <i className="fas fa-search search-icon"></i>
        </div>
      </div>
    </div>
  );
};

export default CountyHeader;