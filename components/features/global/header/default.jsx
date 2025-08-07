import React from "react";
import { ENVIRONMENT } from "fusion:environment";
import { useFusionContext } from "fusion:context";
import "./header.scss"; // Optional: for custom CSS tweaks
import BeaconLogo from "~/resources/icons/BeaconLogoWhite";
import Menu from "~/resources/images/listMenu.svg";
// Function to generate correct path based on environment
const generatePath = (path, query = "") => {
  const basePath =
    ENVIRONMENT === "tbt-sandbox-2a693e6d" || ENVIRONMENT === "localhost"
      ? "/pf"
      : "";
  return `${basePath}${path}/?_website=beacon-media&mxId=${
    ENVIRONMENT === "localhost" ? "00000000" : "2a693e6d"
  }`;
};

const Header = () => {
  const { customFields } = useFusionContext();
  const [menuOpen, setMenuOpen] = React.useState(false);

  const headerBg = customFields?.headerBgColor || "#1B62B7";
  return (
    <header className="beacon-header">
      <div
        className="btn-main-header "
        style={{ backgroundColor: headerBg, marginBottom: "3px" }}
      >
        <div className="btn-header-container container">
          <div className="tbn-header-left">
            <div className="btn-logo-section">
              <a href={generatePath("/")} className="btn-main-logo">
                <BeaconLogo />
              </a>
            </div>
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
                ></div>

                <button
                  className="menu-close"
                  onClick={() => setMenuOpen(false)}
                >
                  &#x2716;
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
