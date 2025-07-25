import React from "react";
import { ENVIRONMENT } from "fusion:environment";
import { useFusionContext } from "fusion:context";
import "./header.css"; // Optional: for custom CSS tweaks
import BMLogo from "../../../../resources/images/Logo.png";
import Menu from "../../../../resources/images/listMenu.svg";
// Function to generate correct path based on environment
const generatePath = (path, query = "") => {
  const basePath =
    ENVIRONMENT === "tbt-sandbox-1eb7f515" || ENVIRONMENT === "localhost"
      ? "/pf"
      : "";
  return `${basePath}${path}/?_website=beacon-media&mxId=${
    ENVIRONMENT === "localhost" ? "00000000" : "1eb7f515"
  }`;
};

const Header = () => {
  const { customFields } = useFusionContext();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const headerBg = customFields?.headerBgColor || "#1B62B7";
  return (
    <header className="beacon-header">
      <div
        className="tbn-main-header "
        style={{ backgroundColor: headerBg, minHeight: "80px" }}
      >
        <div className="btn-header-container container">
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div className="btn-logo-section">
              <a href={generatePath("/")} className="btn-main-logo">
                <img src={BMLogo} alt="Logo" />
              </a>
            </div>
            {/* <a href={generatePath("/")} className="btn-main-logo">
              <h2
                className="btn-main-logo-header"
                style={{ margin: "0", color: "white" }}
              >
                BEACON MEDIA
              </h2>
            </a> */}
          </div>

          <nav className="btn-primary-navigation">
            <ul className="nav-menu">
              <li className="nav-item">
                <a href={generatePath("/about")}>About Us</a>
              </li>
              <li className="nav-item">
                <a href={generatePath("/contact")}>Contact Us</a>
              </li>
              <li className="nav-item">
                <a href={generatePath("/e-edition")}>
                  <span style={{ textTransform: "lowercase" }}>e</span>-Edition
                </a>
              </li>
              <li className="nav-item">
                <a href={generatePath("/beacon-delivery")}>Delivery</a>
              </li>
            </ul>
          </nav>
          <div>
            <img
              src={Menu}
              alt="Menu"
              className="hamburger-menu"
              onClick={() => setMenuOpen(true)}
            />
          </div>

          {menuOpen && (
            <div className="beacon-mobile-menu">
              <ul className="nav-menu">
                <li className="nav-item">
                  <a href={generatePath("/about")}>About Us</a>
                </li>
                <li className="nav-item">
                  <a href={generatePath("/contact")}>Contact Us</a>
                </li>
                <li className="nav-item">
                  <a href={generatePath("/e-edition")}>
                    <span style={{ textTransform: "lowercase" }}>e</span>
                    -Edition
                  </a>
                </li>
                <li className="nav-item">
                  <a href={generatePath("/beacon-delivery")}>Delivery</a>
                </li>

                <div
                  style={{
                    height: "2px",
                    backgroundColor: "white",
                    marginBottom: "20px",
                  }}
                >
                  {" "}
                </div>

                <li className="nav-item county-list">
                  <a href={generatePath("/")}>
                    Pinellas
                    <i className="fas fa-chevron-down dropdown-arrow"></i>
                  </a>
                </li>
                <li className="nav-item">
                  <a href={generatePath("/")}>
                    Pasco <i className="fas fa-chevron-down dropdown-arrow"></i>
                  </a>
                </li>
                <li className="nav-item">
                  <a href={generatePath("/")}>
                    Hernando{" "}
                    <i className="fas fa-chevron-down dropdown-arrow"></i>
                  </a>
                </li>
                <li className="nav-item">
                  <a href={generatePath("/")}>
                    Hillsborough{" "}
                    <i className="fas fa-chevron-down dropdown-arrow"></i>
                  </a>
                </li>

                <li className="nav-item">
                  <a href={generatePath("/")}>
                    More <i className="fas fa-chevron-down dropdown-arrow"></i>{" "}
                  </a>
                </li>

                <li className="nav-item">
                  <a href={generatePath("/")}>A&E</a>
                </li>
                <li className="nav-item">
                  <a href={generatePath("/")}>Newsletters</a>
                </li>

                <button
                  className="menu-close"
                  onClick={() => setMenuOpen(false)}
                >
                  X
                </button>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
