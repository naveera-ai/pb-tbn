import React from "react";
import { ENVIRONMENT } from "fusion:environment";
import { useFusionContext } from "fusion:context";
import "./Header.css"; // Optional: for custom CSS tweaks
import BMLogo from "../../../../resources/images/logo.png";

// Function to generate correct path based on environment
const generatePath = (path, query = "") => {
  const basePath =
    ENVIRONMENT === "tbt-sandbox-1eb7f515" || ENVIRONMENT === "localhost"
      ? "/pf"
      : "";
  return `${basePath}${path}/?_website=tampa-bay-projects&mxId=${
    ENVIRONMENT === "localhost" ? "00000000" : "1eb7f515"
  }`;
};

const Header = () => {
  const { customFields } = useFusionContext();

  const headerBg = customFields?.headerBgColor || "#1B62B7";
  return (
    <header className="beacon-header">
      <div className="main-header" style={{ backgroundColor: headerBg }}>
        <div className="header-container">
          <div className="logo-section">
            <a href={generatePath("/")} className="main-logo">
              <img src={BMLogo} alt="test" />
            </a>
          </div>
          <nav className="primary-navigation">
            <ul className="nav-menu">
              <li className="nav-item"><a href={generatePath("/about")}>About Us</a></li>
              <li className="nav-item"><a href={generatePath("/contact")}>Contact Us</a></li>
              <li className="nav-item"><a href={generatePath("/e-edition")}>e-Edition</a></li>
              <li className="nav-item"><a href={generatePath("/delivery")}>Delivery</a></li>
            </ul>
          </nav>
        </div>
      </div>
</header>
  );
};

export default Header;
