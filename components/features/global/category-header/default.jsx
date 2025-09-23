import { useState } from "react";
import { staticItemscat, sections } from "~/config/section-data";
import { generatePath } from "~/helpers/utils";
import BeaconHamburgerMenu from "~/resources/icons/BeaconHamburgerMenu";
import BeaconDropdownArrow from "~/resources/icons/BeaconDropdownArrow";
import BeaconSearchIcon from "~/resources/icons/BeaconSearchIcon";
import "../county-header/styles.scss";
import HamburgerMenu from "../hamburger-menu/HamburgerMenu";
import useSlideOutNav from "~/hooks/useSlideOutNav";
import { getPublicationAndCategoryFromUrl } from "~/helpers/utils";
import { useFusionContext } from "fusion:context";
import PointOnMap from "~/resources/images/icons/pointOnMap.svg";
import './style.scss';

export default function CategoryHeader({ headerMenus, url }) {
  const {
    isNavOpen,
    currentView,
    selectedCounty,
    toggleNav,
    closeNav,
    onViewChange,
  } = useSlideOutNav();

  const [isMoreOpen, setIsMoreOpen] = useState(false);
  // const [publicationName, setPublicationName] = useState("");
  const visibleCategories = headerMenus.slice(0, 5);
  const moreCategories = headerMenus.slice(5);
  const fusionContext = useFusionContext();
  const handleMoreToggle = () => {
    const newState = !isMoreOpen;
    setIsMoreOpen(newState);
  };
  const pathName = fusionContext?.requestUri ? getPublicationAndCategoryFromUrl(fusionContext.requestUri) : null;
  const countyUrl = pathName?.county ? `/${pathName.county}` : "";
  const publicationUrl = pathName?.publication ? `${countyUrl}/${pathName.publication}` : "";
  const county = sections.find(c => c.url === countyUrl);
  const publicationName = county?.publication?.find(p => p.url === publicationUrl)?.name ?? null;

  const currentPath = fusionContext?.requestUri || url?.split("?")[0];

const isCategoryActive = (categoryUrl) => {
  if (!currentPath || !categoryUrl) return false;
  
  const cleanCurrent = currentPath.replace(/\/+$/, '');
  const cleanCategory = categoryUrl.replace(/\/+$/, '');
  const publicationBasePath = publicationUrl?.replace(/\/+$/, '');
  
  // NEVER highlight Home category
  if (cleanCategory === publicationBasePath) {
    return false; // Home is never active
  }
  
  // If we're on home page, highlight Sports instead
  if (cleanCurrent === publicationBasePath) {
    return cleanCategory === `${publicationBasePath}/sports`;
  }
  
  // Normal logic for other categories
  return cleanCurrent === cleanCategory || cleanCurrent.startsWith(cleanCategory + '/');
};

  // For subcategories
  const isSubcategoryActive = (subcategoryUrl) => {
    if (!currentPath || !subcategoryUrl) return false;
    
    const cleanCurrent = currentPath.replace(/\/+$/, '');
    const cleanSubcategory = subcategoryUrl.replace(/\/+$/, '');
    
    return cleanCurrent === cleanSubcategory || 
    cleanCurrent.startsWith(cleanSubcategory + '/');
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
            aria-expanded={isNavOpen}
          >
            <BeaconHamburgerMenu className="hamburger-icon" />
          </button>
          
          <ul className="beacon-secondary-menu">
            {visibleCategories.map((cat) => {
               const isActive = isCategoryActive(cat.url);
              
              // DEBUG for each category
              console.log(`Category: ${cat.name}, URL: ${cat.url}, Active: ${isActive}`);
              
              return (
              <li key={cat.url} className={`nav-parent-menu ${isActive ? "active" : ""}`}>
                <a href={generatePath(cat.url)} className="nav-text">
                  {cat.name}
                </a>

                {/* Subcategories dropdown (desktop) */}
                  {cat.subcategory?.length > 0 && (
                    <div className="beacon-dropdown-wrapper">
                      <BeaconDropdownArrow className="dropdown-arrow" />
                      <ul className="sub-links-dropdown">
                        {cat.subcategory.map((sub) => {
                           const isSubActive = isSubcategoryActive(sub.url);
                          return (
                          <li key={sub.url} className={isSubActive ? "active" : ""}>
                            <a href={generatePath(sub.url)}>{sub.name}</a>
                          </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
              </li>
             );
            })}
            {moreCategories.length > 0 && (
              <li
                className="nav-parent-menu more-item"
                onMouseEnter={() => setIsMoreOpen(true)}
                onMouseLeave={() => setIsMoreOpen(false)}
              >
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
                    }}
                  >
                    More
                    <BeaconDropdownArrow
                      className={`dropdown-arrow ${isMoreOpen ? "open" : ""}`}
                    />
                  </span>
                  <div
                    className={`beacon-dropdown-wrapper ${
                      isMoreOpen ? "open" : ""
                    }`}
                  >
                    <ul className="sub-links-dropdown">
                      {moreCategories.map((cat) => {
                        const isActive = cat.url !== "/" && cat.url !== "/news" && currentPath.startsWith(cat.url);
                      return (
                        <li key={cat.url} className={isActive ? "active" : ""}>
                          <a href={generatePath(cat.url)} className="nav-text">
                            {cat.name}
                          </a>
                        </li>
                      );
                    })}
                    </ul>
                  </div>
              </li>
            )}
            {/* Static Items */}
            {staticItemscat.map((item) => (
              <li key={item.id} className="beacon-secondary-item">
                <div className="nav-parent-menu">
                  <a href={generatePath(item.href)} className="nav-text">
                    {item.name}
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <button className="search-icon" aria-label="Search">
            <BeaconSearchIcon className="search-icon" />
          </button>
          {/* Publication Name */}
          <div className="beacon-publication-pills-card">
            <img src={PointOnMap} alt="Pointing Map Icon" />
            <div className="beacon-publication-name" title={publicationName}>
              <p>{publicationName}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
