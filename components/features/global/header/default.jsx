import React, { useEffect } from "react";
import { ENVIRONMENT } from "fusion:environment";
import { useFusionContext } from "fusion:context";
import {
  getPublicationAndCategoryFromUrl,
  getSocialLinks,
} from "~/helpers/utils";
import "./header.scss"; // Optional: for custom CSS tweaks
import BeaconLogo from "~/resources/icons/BeaconLogoWhite";
import FacebookIcon from "~/resources/images/socialIcons/facebook.svg";
import YoutubeIcon from "~/resources/images/socialIcons/youtube.svg";
import InstagramIcon from "~/resources/images/socialIcons/instagram.svg";
import XIcon from "~/resources/images/socialIcons/twitter.svg";
import LinkedInIcon from "~/resources/images/socialIcons/linkedin.svg";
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
  const [showSocialIcons, setShowSocialIcons] = React.useState(false);
  const [socialLinks, setSocialLinks] = React.useState(null);
  const [publicationName, setPublicationName] = React.useState("");
  const [menuOpen, setMenuOpen] = React.useState(false);
  useEffect(() => {
    const pathName = getPublicationAndCategoryFromUrl();
    const rawSocialLinks = getSocialLinks(pathName?.publication);
    if (rawSocialLinks) {
      setSocialLinks(rawSocialLinks);
    }
    if (pathName !== null) {
      setPublicationName(pathName.publication ?? "");
      setShowSocialIcons(true);
    }
  }, []);
  const headerBg = customFields?.headerBgColor || "#1B62B7";
  return (
    <header className="beacon-header">
      <div className="btn-main-header " style={{ backgroundColor: headerBg }}>
        <div className="btn-header-container container">
          <div className="tbn-header-left">
            <div className="btn-logo-section">
              <a href={generatePath("")} className="btn-main-logo">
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
          <div className="btn-header-right">
            {showSocialIcons && (
              <div className="social-icons">
                <a
                  href={socialLinks && socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="social-icon fb"
                    alt="facebookIcon"
                    src={FacebookIcon}
                  />
                </a>
                <a
                  href={socialLinks && socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="social-icon yt"
                    alt="youtubeIcon"
                    src={YoutubeIcon}
                  />
                </a>
                <a
                  href={socialLinks && socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="social-icon in"
                    alt="instagramIcon"
                    src={InstagramIcon}
                  />
                </a>
                <a
                  href={socialLinks && socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img className="social-icon x" alt="xIcon" src={XIcon} />
                </a>
                <a
                  href={socialLinks && socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    className="social-icon other"
                    alt="otherIcon"
                    src={LinkedInIcon}
                  />
                </a>
              </div>
            )}
            {/* <div className="weather-section">
              <span className="weather-icon">☀️</span>
              <span className="weather-temp">37°C</span>
            </div> */}
          </div>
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
