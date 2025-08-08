import { useState } from "react";
import "./styles.scss";
import { generatePath } from "../../../../helpers/utils";
import { staticItems } from "../../../../config/section-data";
import BeaconHamburgerMenu from "../../../../resources/icons/BeaconHamburgerMenu";
import BeaconDropdownArrow from "../../../../resources/icons/BeaconDropdownArrow";
import BeaconSearchIcon from "../../../../resources/icons/BeaconSearchIcon";
import HamburgerMenu from "../hamburger-menu/hamburgerMenu";
import useSlideOutNav from "../../../../hooks/useSlideOutNav";

export default function CountyHeader({ headerMenus ,url}) {

    const { 
    isNavOpen, 
    currentView,
    selectedCounty,
    toggleNav, 
    closeNav,
    onViewChange
  } = useSlideOutNav();

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleToggle = () => {
    const newState = !isPopupOpen;
    setIsPopupOpen(newState);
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
      
      <div className="secondary-navigation">
        <div className="menu-container">
          <button
            className="hamburger-icon"
            onClick={toggleNav}
            aria-label="Toggle navigation menu"
            aria-expanded={isNavOpen}
          >
            <BeaconHamburgerMenu className="hamburger-icon" />
          </button>

          <ul className="secondary-menu">
            {headerMenus.map((c) => (
              <li
                key={c.id || c.url}
                className={`secondary-item ${url === c.url ? "active" : ""}`}
              >
                <div className="nav-parent-menu">
                  <a href={generatePath(c.url)} className="nav-text">
                    {c.name}
                  </a>
                  {c.publication?.length > 0 && (
                    <div className="dropdown-wrapper">
                      <BeaconDropdownArrow className="dropdown-icon" />
                      <ul className="sub-links-dropdown">
                        {c.publication.map((pub) => (
                          <li key={pub.id || pub.url}>
                            <a href={generatePath(pub.url)}>{pub.name}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </li>
            ))}
            {staticItems.map((item) => (
              <li key={item.id} className="secondary-item">
                <div className="nav-parent-menu">
                  <a href={generatePath(item.url)} className="nav-text">
                    {item.name}
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <button className="search-icon" aria-label="Search">
            <BeaconSearchIcon className="search-icon-svg" />
          </button>
        </div>
      </div>
    </div>
  );
}
