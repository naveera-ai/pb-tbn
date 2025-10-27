import React, { useEffect, useState } from "react";
import { ENVIRONMENT } from "fusion:environment";
import { useFusionContext } from "fusion:context";
import PropTypes from "prop-types";
import Weather from "~/components/features/global/weather/default.jsx";
import { useContent } from "fusion:content"; // <-- import this
import {
  getPublicationAndCategoryFromUrl,
  getSocialLinks,
  bindMxIdwithUrl,
} from "~/helpers/utils";
import "./header.scss";
import BeaconLogo from "~/resources/icons/BeaconLogoWhite";
import BeaconSearchIcon from "~/resources/icons/BeaconSearchIcon";
import Menu from "~/resources/images/listMenu.svg";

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
  const { customFields, deployment, contextPath } = useFusionContext();

  const [showSocialIcons, setShowSocialIcons] = useState(false);
  const [socialLinks, setSocialLinks] = useState(null);
  const [publicationName, setPublicationName] = useState("");
  const [weatherData, setWeatherData] = useState({});

  // Fetch weather with useContent
  const county = "hillsborough";

  const fusionContext = useFusionContext();
  const currentPath = fusionContext?.requestUri || "";

  useEffect(() => {
    const requestUri = fusionContext && fusionContext.requestUri;
    const pathName = requestUri
      ? getPublicationAndCategoryFromUrl(requestUri, customFields.isArticle)
      : null;

    // const rawSocialLinks = getSocialLinks(pathName?.publication);
    // if (rawSocialLinks) {
    //   setSocialLinks(rawSocialLinks);
    // }
    // if (pathName !== null) {
    //   setPublicationName(pathName.publication ?? "");
    //   setShowSocialIcons(true);
    // }

  if (pathName?.publication) {
    const links = getSocialLinks(pathName.publication);
    setSocialLinks(links);
    setShowSocialIcons(!!links);
  }
}, []);

  return (
    <header className="beacon-header">
      <div className="btn-main-header ">
        <div className="btn-header-container container">
          <div className="tbn-header-left">
            <div className="btn-logo-section">
              <a href={generatePath("")} className="btn-main-logo">
                <BeaconLogo />
              </a>
            </div>
          </div>

          <button className="beacon-global-search" aria-label="Search">
            <BeaconSearchIcon className="beacon-global-search" />
          </button>

          <nav className="btn-primary-navigation">
            <ul className="nav-menu">
              <li
                className={`nav-item ${
                  currentPath.includes("/about") ? "active" : ""
                }`}>
                <a href={generatePath("/about")}>About Us</a>
              </li>
              <li
                className={`nav-item ${
                  currentPath.includes("/contact") ? "active" : ""
                }`}>
                <a href={generatePath("/contact")}>Contact Us</a>
              </li>
              <li
                className={`nav-item ${
                  currentPath.includes("/e-edition") ? "active" : ""
                }`}>
                <a href={generatePath("/e-edition")}>
                  <span style={{ textTransform: "lowercase" }}>e</span>-Edition
                </a>
              </li>
              <li
                className={`nav-item ${
                  currentPath.includes("/beacon-delivery") ? "active" : ""
                }`}>
                <a href={generatePath("/beacon-delivery")}>Delivery</a>
              </li>
            </ul>
          </nav>

          <div className="beacon-large-rightside btn-header-right">
            {showSocialIcons && (
              <>
                <div className="social-icons">
                   {socialLinks?.facebook && (
                  <a
                    href={socialLinks.facebook}
                    target="_blank"
                    rel="noopener noreferrer">
                    <img
                      className="social-icon fb"
                      alt="facebookIcon"
                      src={bindMxIdwithUrl(
                        deployment(
                          `${contextPath}/resources/images/socialIcons/facebook.svg`
                        )
                      )}
                    />
                  </a>
                  )}
                  {socialLinks?.youtube && (
                  <a
                    href={socialLinks.youtube}
                    target="_blank"
                    rel="noopener noreferrer">
                    <img
                      className="social-icon yt"
                      alt="youtubeIcon"
                      src={bindMxIdwithUrl(
                        deployment(
                          `${contextPath}/resources/images/socialIcons/youtube.svg`
                        )
                      )}
                    />
                  </a>
                  )}
                  {socialLinks?.instagram && (
                  <a
                    href={socialLinks.instagram}
                    target="_blank"
                    rel="noopener noreferrer">
                    <img
                      className="social-icon in"
                      alt="instagramIcon"
                      src={bindMxIdwithUrl(
                        deployment(
                          `${contextPath}/resources/images/socialIcons/instagram.svg`
                        )
                      )}
                    />
                  </a>
                  )}
                  {socialLinks?.twitter && (
                  <a
                    href={socialLinks.twitter}
                    target="_blank"
                    rel="noopener noreferrer">
                    <img
                      className="social-icon x"
                      alt="xIcon"
                      src={bindMxIdwithUrl(
                        deployment(
                          `${contextPath}/resources/images/socialIcons/twitter.svg`
                        )
                      )}
                    />
                  </a>
                  )}
                  {socialLinks?.linkedin && (
                  <a
                    href={socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer">
                    <img
                      className="social-icon other"
                      alt="otherIcon"
                      src={bindMxIdwithUrl(
                        deployment(
                          `${contextPath}/resources/images/socialIcons/linkedin.svg`
                        )
                      )}
                    />
                  </a>
                  )}
                </div>

                <Weather isArticle={customFields?.isArticle} />
              </>
            )}
          </div>
        </div>
      </div>
      <div className="beacon-medium-rightside btn-header-right">
        {showSocialIcons && (
          <>
            <div className="social-icons">
              {socialLinks?.facebook && (
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer">
                <img
                  className="social-icon fb"
                  alt="facebookIcon"
                  src={bindMxIdwithUrl(
                    deployment(
                      `${contextPath}/resources/images/socialIcons/facebook.svg`
                    )
                  )}
                />
              </a>
              )}
              {socialLinks?.youtube && (
              <a
                href={socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer">
                <img
                  className="social-icon yt"
                  alt="youtubeIcon"
                  src={bindMxIdwithUrl(
                    deployment(
                      `${contextPath}/resources/images/socialIcons/youtube.svg`
                    )
                  )}
                />
              </a>
              )}
              {socialLinks?.instagram && (
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer">
                <img
                  className="social-icon in"
                  alt="instagramIcon"
                  src={bindMxIdwithUrl(
                    deployment(
                      `${contextPath}/resources/images/socialIcons/instagram.svg`
                    )
                  )}
                />
              </a>
              )}  
              {socialLinks?.twitter && (
              <a
                href={socialLinks?.twitter}
                target="_blank"
                rel="noopener noreferrer">
                <img
                  className="social-icon x"
                  alt="xIcon"
                  src={bindMxIdwithUrl(
                    deployment(
                      `${contextPath}/resources/images/socialIcons/twitter.svg`
                    )
                  )}
                />
              </a>
              )}
              {socialLinks?.linkedin && (
              <a
                href={socialLinks?.linkedin}
                target="_blank"
                rel="noopener noreferrer">
                <img
                  className="social-icon other"
                  alt="otherIcon"
                  src={bindMxIdwithUrl(
                    deployment(
                      `${contextPath}/resources/images/socialIcons/linkedin.svg`
                    )
                  )}
                />
              </a>
              )}
            </div>

            <Weather isArticle={customFields?.isArticle} />
          </>
        )}
      </div>
    </header>
  );
};

Header.propTypes = {
  customFields: PropTypes.shape({
    isArticle: PropTypes.bool.tag({
      label: "Article",
      defaultValue: false,
    }),
  }),
};

export default Header;
