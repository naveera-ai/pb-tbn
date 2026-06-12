import React, { useEffect, useState } from "react";
import Consumer from "fusion:consumer";
import { useFusionContext } from "fusion:context";
import PropTypes from "prop-types";
import {
  getPublicationAndCategoryFromUrl,
  getSocialLinks,
} from "~/helpers/utils";
import "./header.scss";
import { generatePath } from "../../../../helpers/utils";
import { sections, countyMenuStatic } from "~/config/section-data";
import HomeIcon from "~/resources/icons/HomeIcon";
import SquareInstagram from "~/resources/icons/SquareInstagram";
import SquareFacebook from "~/resources/icons/SquareFacebook";
import Nextdoor from "~/resources/images/nextdoor.svg";
import BeaconLogoWhite from "~/resources/icons/BeaconLogoWhite";
import HamburgerMenu from "~/components/global/hamburger-menu/HamburgerMenu";
import BeaconHamburgerMenu from "~/resources/icons/BeaconHamburgerMenu";
import BeaconLogo from "~/resources/images/logo/beaconLogo.png";
import { INSTA_URL, FB_URL, NEXTDOOR_URL } from "fusion:environment";

const Header = (props) => {
  const { deployment, contextPath } = props;
  const fusionContext = useFusionContext();
  const { customFields } = fusionContext || {};
  const currentPath = fusionContext?.requestUri || "";

  const [socialLinks, setSocialLinks] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentView, setCurrentView] = useState("main");
  const [selectedCounty, setSelectedCounty] = useState(null);

  const handleViewChange = (view, county = null) => {
    setCurrentView(view);
    setSelectedCounty(county);
  };

  // Get A&E and CENTRO from countyMenuStatic
  const aeItem = countyMenuStatic.find((item) => item.id === "A&E");
  const centroItem = countyMenuStatic.find(
    (item) => item.id === "centro-tampa",
  );

  useEffect(() => {
    if (!fusionContext) return;

    const requestUri = fusionContext.requestUri;
    const pathName = requestUri
      ? getPublicationAndCategoryFromUrl(requestUri, customFields?.isArticle)
      : null;

    if (pathName?.publication) {
      const links = getSocialLinks(pathName.publication);
      setSocialLinks(links);
    }
  }, [fusionContext, customFields?.isArticle]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const searchPath = generatePath("/search");
      const separator = searchPath.includes("?") ? "&" : "?";
      window.location.href = `${searchPath}${separator}q=${encodeURIComponent(
        searchQuery,
      )}`;
    }
  };

  // Filter sections to only include counties (prevents crash on items without URL)
  const countySections = sections.filter((s) => s.type === "county");

  // Determine active community from current path
  const getActiveCommunity = () => {
    if (!currentPath || currentPath === "/") return null;
    return (
      countySections.find((section) => currentPath.includes(section.url)) ||
      null
    );
  };

  const activeCommunity = getActiveCommunity();

  return (
    <header className="beacon-header-new">
      {/* Top Navigation Bar */}
      <div className="top-nav-bar">
        <div className="top-nav-container">
          <a href={generatePath("/about/")} className="top-nav-link">
            About Us
          </a>
          <a href={generatePath("/contact/")} className="top-nav-link">
            Contact Us
          </a>
          <a href={generatePath("/beacon-delivery/")} className="top-nav-link">
            Delivery
          </a>
          <a href={generatePath("/e-edition/")} className="top-nav-link">
            e-Editions
          </a>
          <a href={generatePath("/advertise/")} className="top-nav-link">
            Advertising
          </a>
          <a href={generatePath("/newsletter/")} className="top-nav-link">
            Newsletters
          </a>
        </div>
      </div>

      <div className="header-container">
        {/* Left Section - Blue with Logo */}
        <div className="header-left-section">
          {/* Mobile Hamburger Trigger */}
          <div
            className="hamburger-trigger-mobile"
            onClick={() => setIsMobileMenuOpen(true)}>
            <BeaconHamburgerMenu width={24} height={24} />
          </div>
          <div className="logo-content">
            <a href={generatePath("")} className="logo-link">
              <div className="text-logo-container">
                <span className="logo-top-text">Tampa Bay</span>
                <h1 className="logo-main-text">BEACONS</h1>
                <span className="logo-sub-text">COVERING YOUR COMMUNITY</span>
              </div>
            </a>
          </div>
        </div>

        {/* Right Section - Orange */}
        <div className="header-right-section">
          {/* Top Row - Icons, Search */}
          <div className="header-top-row">
            {/* Home Icon */}
            <a href={generatePath("")} className="icon-button home-icon">
              <HomeIcon />
            </a>

            {/* Hardcoded Social Icons for Design Match */}
            <a
              href={INSTA_URL}
              target="_blank"
              className="icon-button instagram-icon">
              <SquareInstagram />
            </a>
            <a
              href={FB_URL}
              target="_blank"
              className="icon-button facebook-icon">
              <SquareFacebook />
            </a>
            <a
              href={NEXTDOOR_URL}
              target="_blank"
              className="icon-button twitter-icon">
              <img
                src={Nextdoor}
                onClick={() => handleRedirect(requestUri, newPath)}
                className="redirect-link"
                alt={"Nextdoor"}
              />
            </a>

            {/* Search Input with Button Inside */}
            <form onSubmit={handleSearch} className="search-container">
              <div className="search-input-wrapper">
                <input
                  type="text"
                  className="search-input"
                  placeholder=""
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button
                  type="submit"
                  className="search-button"
                  aria-label="Search">
                  Search
                </button>
              </div>
            </form>
          </div>

          {/* Middle Section - Find your Community with Double Lines */}
          {/* <div className="header-middle-section">
            <div className="community-divider-left">
              <div className="divider-line"></div>
              <div className="divider-line"></div>
            </div>
            <span className="find-community-text">Find your Community</span>
            <div className="community-divider-right">
              <div className="divider-line"></div>
              <div className="divider-line"></div>
            </div>
          </div> */}

          {/* Bottom Row - Community Navigation */}
          <div className="header-bottom-row">
            <div
              className="hamburger-trigger-desktop"
              onClick={() => setIsMobileMenuOpen(true)}
              style={{
                cursor: "pointer",
                marginRight: "10px",
                display: "flex",
                alignItems: "center",
              }}>
              <BeaconHamburgerMenu width={24} height={24} />
            </div>
            {(() => {
              // 1. Resolve Context Logic
              // Determine active publication (City/Community under County)
              const activePublication = activeCommunity?.publication?.find(
                (p) => currentPath.includes(p.url),
              );

              let navItems = countySections; // Default Level 1 (Global)
              let contextLevel = "global"; // global | county | publication
              let dropdownKey = "publication";

              if (
                activePublication &&
                activePublication.category &&
                activePublication.category.length > 0
              ) {
                navItems = activePublication.category;
                navItems = navItems.filter((cat) => cat.order && cat.order > 0); // Ensure URL exists
                contextLevel = "publication";
                dropdownKey = "subcategory";
              } else if (activeCommunity && activeCommunity.publication) {
                navItems = activeCommunity.publication;
                contextLevel = "county";
                dropdownKey = "category";
              }

              // Calculate Best Match Active Item
              const activeNavItem = navItems.reduce((best, item) => {
                if (currentPath.includes(item.url)) {
                  if (!best || item.url.length > best.url.length) return item;
                }
                return best;
              }, null);

              const showMore = navItems.length > 4;
              const PREVIEW_COUNT = 3;

              const visibleItems = showMore
                ? navItems.slice(0, PREVIEW_COUNT)
                : navItems;
              const moreItems = showMore ? navItems.slice(PREVIEW_COUNT) : [];
              const isMoreActive = moreItems.includes(activeNavItem);

              const isGlobal = contextLevel === "global";

              return (
                <>
                  {visibleItems.map((section, index) => {
                    const subItems = section[dropdownKey];
                    const showSeparator =
                      index < visibleItems.length - 1 || showMore;

                    return (
                      <div key={section.url} className="community-link-wrapper">
                        <a
                          href={generatePath(section.url)}
                          className={`community-link ${
                            section === activeNavItem ? "active" : ""
                          }`}>
                          {section.name}
                        </a>
                        {/* Dropdown Menu */}
                        {subItems && subItems.length > 0 && (
                          <div className="community-dropdown">
                            {subItems.map((subItem) => (
                              <a
                                key={subItem.url}
                                href={generatePath(subItem.url)}
                                className="dropdown-item">
                                {subItem.name}
                              </a>
                            ))}
                          </div>
                        )}
                        {showSeparator && (
                          <span className="community-separator">|</span>
                        )}
                      </div>
                    );
                  })}

                  {/* More Menu */}
                  {showMore && (
                    <div className="community-link-wrapper">
                      <span
                        className={`community-link ${
                          isMoreActive ? "active" : ""
                        }`}
                        style={{ cursor: "pointer" }}>
                        More
                      </span>
                      {/* More Dropdown */}
                      <div className="community-dropdown">
                        {moreItems.map((item) => (
                          <a
                            key={item.url}
                            href={generatePath(item.url)}
                            className="dropdown-item">
                            {item.name}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Always show A&E at the end (User Request) */}
                  {aeItem && (
                    <>
                      <span className="community-separator">|</span>
                      <div className="community-link-wrapper">
                        <a
                          href={generatePath(aeItem.url)}
                          className={`community-link ${
                            currentPath.includes(aeItem.url) ? "active" : ""
                          }`}>
                          {aeItem.name}
                        </a>
                        {aeItem.subItems && aeItem.subItems.length > 0 && (
                          <div className="community-dropdown">
                            {aeItem.subItems.map((subItem) => (
                              <a
                                key={subItem.id || subItem.url}
                                href={generatePath(subItem.url)}
                                className="dropdown-item">
                                {subItem.name}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {isGlobal && centroItem && (
                    <>
                      <span className="community-separator">|</span>
                      <div className="community-link-wrapper">
                        <a
                          href={centroItem.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="community-link centro-button">
                          {centroItem.name}
                        </a>
                      </div>
                    </>
                  )}
                </>
              );
            })()}
          </div>
        </div>
      </div>
      <HamburgerMenu
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
        currentView={currentView}
        selectedCounty={selectedCounty}
        onViewChange={handleViewChange}
      />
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

Header.label = "Header";

export default Consumer(Header);