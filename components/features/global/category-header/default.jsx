import { useState } from "react";
import { staticItemscat, sections } from "~/config/section-data";
import { generatePath } from "~/helpers/utils";
import BeaconHamburgerMenu from "~/resources/icons/BeaconHamburgerMenu";
import BeaconDropdownArrow from "~/resources/icons/BeaconDropdownArrow";
import BeaconSearchIcon from "~/resources/icons/BeaconSearchIcon";
import "../county-header/styles.scss";
import HamburgerMenu from "../hamburger-menu/HamburgerMenu";
import useSlideOutNav from "~/hooks/useSlideOutNav";
// import { getPublicationAndCategoryFromUrl } from "~/helpers/utils";
import { useFusionContext } from "fusion:context";
import PointOnMap from "~/resources/images/icons/pointOnMap.svg";
import './style.scss';

export default function CategoryHeader({ headerMenus = [], url, publicationName }) {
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
  
  const isActive = (catUrl) => {
  if (!url || !catUrl) return false;

  const cleanCurrent = url.split("?")[0].replace(/\/+$/, "").toLowerCase();
  const cleanCat = catUrl.replace(/\/+$/, "").toLowerCase();

  // Case 1: Exact match
  if (cleanCurrent === cleanCat) return true;

  // Case 2: Current path starts with category (for subpages)
  if (cleanCurrent.startsWith(cleanCat + "/")) return true;

  // Case 3: Home → only active when you're at the publication base
  if (headerMenus.length > 0 && cleanCat === headerMenus[0].url.replace(/\/+$/, "").toLowerCase()) {
    return headerMenus.some(c => cleanCurrent.startsWith(c.url.toLowerCase())) === false;
  }

  return false;
};
  
  
  const handleMoreToggle = () => {
    const newState = !isMoreOpen;
    setIsMoreOpen(newState);
  };

  const renderCategoryItem = (cat, isSub = false) => (
    <li key={cat.url} className={`nav-parent-menu ${isActive(cat.url) ? "active" : ""}`}>
      <a href={generatePath(cat.url)} className="nav-text">
        {cat.name}
      </a>

      {cat.subcategory?.length > 0 && !isSub && (
        <div className="beacon-dropdown-wrapper">
          <BeaconDropdownArrow className="dropdown-arrow" />
          <ul className="sub-links-dropdown">
            {cat.subcategory.map((sub) => renderCategoryItem(sub, true))}
          </ul>
        </div>
      )}
    </li>
  );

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
          {visibleCategories.map((cat) => renderCategoryItem(cat))}
            
            {/* More Categories */}
            {moreCategories.length > 0 && (
              <li
                  className={`nav-parent-menu more-item ${
                    moreCategories.some((c) => isActive(c.url)) ? "active" : ""
                  }`}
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
                
                  {isMoreOpen && (
                    <div className="beacon-dropdown-wrapper open">
                      <ul className="sub-links-dropdown">
                        {moreCategories.map((cat) => renderCategoryItem(cat))}
                      </ul>
                    </div>
                  )}
                </li>
              )}

            {/* Inline items for mobile */}
             {moreCategories.map(cat => (
              <li key={`inline-${cat.url}`} className="beacon-secondary-item more-inline-item">
                <a href={generatePath(cat.url)} className="nav-text">{cat.name}</a>
              </li>
            ))}

            {/* Static Items */}
            {staticItemscat.map((item) => (
              <li key={item.id} className={`beacon-secondary-item ${isActive(item.url) ? "active" : ""}`}>
                <div className="nav-parent-menu">
                  <a href={generatePath(item.url)} className="nav-text">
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
          {publicationName && (
          <div className="beacon-publication-pills-card">
            <img src={PointOnMap} alt="Pointing Map Icon" />
            <div className="beacon-publication-name" title={publicationName}>
              <p>{publicationName}</p>
            </div>
          </div>
          )}
        </div>
      </div>
    </div>
  );
}