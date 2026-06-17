import { useState } from "react";
import { categoryMenuStatic, sections } from "~/config/section-data";
import { generatePath } from "~/helpers/utils";
import BeaconHamburgerMenu from "~/resources/icons/BeaconHamburgerMenu";
import BeaconDropdownArrow from "~/resources/icons/BeaconDropdownArrow";
import BeaconSearchIcon from "~/resources/icons/BeaconSearchIcon";
import "../county-header/styles.scss";
import HamburgerMenu from "../hamburger-menu/HamburgerMenu";
import useSlideOutNav from "~/hooks/useSlideOutNav";
import { getPublicationAndCategoryFromUrl } from "~/helpers/utils";
import { useFusionContext } from "fusion:context";
import "./style.scss";
import { truncateByCharacters } from "~/helpers/utils";
import PointOnMapIcon from "~/resources/icons/PointOnMap";

export default function CategoryHeader({ headerMenus, url, isArticle }) {
  const {
    isNavOpen,
    currentView,
    selectedCounty,
    toggleNav,
    closeNav,
    onViewChange,
  } = useSlideOutNav();

  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const visibleCategories = headerMenus.slice(0, 5);
  const moreCategories = headerMenus.slice(5);
  const fusionContext = useFusionContext();
  const [isToggle, setToggle] = useState(false);
  const isMobile = typeof window !== "undefined" ? window.innerWidth <= 768 : false;

  const togglePublication = () => {
    if (isMobile) {
      setToggle(!isToggle);
      setTimeout(() => {
        if (!isToggle) setToggle(false);
      }, 2000);
    }
  };

  const handleMoreToggle = () => {
    const newState = !isMoreOpen;
    setIsMoreOpen(newState);
  };

  const pathName = fusionContext?.requestUri
    ? getPublicationAndCategoryFromUrl(fusionContext.requestUri, isArticle)
    : null;
  const countyUrl = pathName?.county ? `/${pathName.county}` : "";
  const publicationUrl = pathName?.publication
    ? `${countyUrl}/${pathName.publication}`
    : "";
  const county = sections.find((c) => c.url === countyUrl);
  const publicationName =
    county?.publication?.find((p) => p.url === publicationUrl)?.name ?? null;

  const currentPath = isArticle
    ? sessionStorage.getItem("previousUrl") || "/"
    : fusionContext?.requestUri || url?.split("?")[0];
  const isCategoryActive = (categoryUrl) => {
    if (!currentPath || !categoryUrl) return false;

    const cleanCurrent = (currentPath || "").split("?")[0].replace(/\/+$/, "");
    const cleanCategory = (categoryUrl || "").replace(/\/+$/, "");
    const publicationBasePath = (publicationUrl || "").replace(/\/+$/, "");

    // Highlight Home only
    if (cleanCategory === publicationBasePath) {
      return (
        cleanCurrent === publicationBasePath ||
        cleanCurrent === `${publicationBasePath}/`
      );
    }

    return (
      cleanCurrent === cleanCategory ||
      cleanCurrent.startsWith(cleanCategory + "/")
    );
  };

  return (
    <div>
      <HamburgerMenu
        isOpen={isNavOpen}
        onClose={closeNav}
        currentView={currentView}
        selectedCounty={selectedCounty}
        onViewChange={onViewChange}
      />
      <div className="beacon-secondary-navigation">
        <div className="beacon-menu-container">
          <button
            className="hamburger-icon"
            onClick={toggleNav}
            aria-label="Toggle navigation menu"
            aria-expanded={isNavOpen}>
            <BeaconHamburgerMenu className="hamburger-icon" />
          </button>

          <ul className="beacon-secondary-menu">
            {visibleCategories.map((cat, index) => {
              return (
                <li
                  key={cat.url}
                  className={`nav-parent-menu ${isCategoryActive(cat.url) ? "active" : ""
                    }`}>
                  <a href={generatePath(cat.url)} className="nav-text">
                    {cat.name}
                  </a>

                  {/* Subcategories dropdown (desktop) */}
                  {cat.subcategory?.length > 0 && (
                    <div className="beacon-dropdown-wrapper">
                      <BeaconDropdownArrow className="dropdown-arrow" />
                      <ul className="sub-links-dropdown">
                        {cat.subcategory.map((sub) => (
                          <li
                            key={sub.url}
                            className={`${isCategoryActive(sub.url) ? "active" : ""
                              }`}>
                            <a href={generatePath(sub.url)}>{sub.name}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}

            {/* More Categories Dropdown - FIXED */}
            {moreCategories.length > 0 && (
              <li
                className={`nav-parent-menu more-item ${moreCategories.some(
                  (cat) =>
                    url.startsWith(cat.url) ||
                    cat.subcategory?.some((sub) => url.startsWith(sub.url))
                )
                  ? "active"
                  : ""
                  }`}
                onMouseEnter={() => setIsMoreOpen(true)}
                onMouseLeave={() => setIsMoreOpen(false)}>
                <span
                  className="nav-text more-link"
                  onClick={handleMoreToggle}
                  role="button"
                  tabIndex={0}
                  aria-label="Toggle more categories"
                  aria-expanded={isMoreOpen}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      handleMoreToggle();
                    }
                  }}>
                  More
                </span>

                <div
                  className={`beacon-dropdown-wrapper ${isMoreOpen ? "open" : ""
                    }`}>
                  <BeaconDropdownArrow
                    className={`dropdown-arrow ${isMoreOpen ? "open" : ""}`}
                  />
                  <ul className="sub-links-dropdown">
                    {moreCategories.map((cat) => (
                      <li
                        key={cat.url}
                        className={`nav-parent-menu ${url.startsWith(cat.url) ||
                          cat.subcategory?.some((sub) =>
                            url.startsWith(sub.url)
                          )
                          ? "active"
                          : ""
                          }`}>
                        <a href={generatePath(cat.url)}>{cat.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )}

            {/* Static Items */}
            {categoryMenuStatic.map((item) => (
              <li
                key={item.id}
                className={`beacon-secondary-item ${url.startsWith(item.url) ? "active" : ""
                  }`}>
                <div className="nav-parent-menu">
                  <a
                    href={
                      item.id == "centro-tampa"
                        ? item.url
                        : generatePath(item.url)
                    }
                    target={item.id === "centro-tampa" ? "_blank" : "_self"}
                    className="nav-text">
                    {item.name}
                  </a>
                  {item.subItems?.length > 0 && (
                    <div className="beacon-dropdown-wrapper">
                      <BeaconDropdownArrow className="dropdown-arrow" />
                      <ul className="sub-links-dropdown">
                        {item.subItems.map((sub) => (
                          <li
                            key={sub.id || sub.url}
                            className={isCategoryActive(sub.url) ? "active" : ""}>
                            <a href={generatePath(sub.url)}>{sub.name}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <button className="search-icon" aria-label="Search">
            <BeaconSearchIcon className="search-icon" />
          </button>

          {/* Publication Name */}
          <div
            className="beacon-publication-pills-card"
            onClick={togglePublication}>
            <PointOnMapIcon />
            <div
              style={{
                overflow: "hidden",
                maxWidth: !isToggle && isMobile ? "0" : "150px",
                padding: !isToggle && isMobile ? "0" : "",
                opacity: !isToggle && isMobile ? "0" : "1",
                transition:
                  "max-width 0.6s ease, opacity 0.4s ease, padding 0.3s ease",
                whiteSpace: "nowrap",
                display: "inline-block",
              }}
              className="beacon-publication-name"
              title={publicationName}>
              <p>{truncateByCharacters(publicationName, 23)}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
