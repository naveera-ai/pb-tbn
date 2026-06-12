import { useState } from "react";
import "./styles.scss";
import { generatePath } from "~/helpers/utils";
import { countyMenuStatic } from "~/config/section-data";
import BeaconHamburgerMenu from "~/resources/icons/BeaconHamburgerMenu";
import BeaconDropdownArrow from "~/resources/icons/BeaconDropdownArrow";
import BeaconSearchIcon from "~/resources/icons/BeaconSearchIcon";
import HamburgerMenu from "../hamburger-menu/HamburgerMenu";
import useSlideOutNav from "~/hooks/useSlideOutNav";

export default function CountyHeader({ headerMenus, url }) {
  const {
    isNavOpen,
    currentView,
    selectedCounty,
    toggleNav,
    closeNav,
    onViewChange,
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
            {headerMenus.map((c) => (
              <li
                key={c.id || c.url}
                className={`beacon-secondary-item ${
                  url.startsWith(c.url) ? "active" : ""
                }`}>
                <div className="nav-parent-menu">
                  <a href={generatePath(c.url)} className="nav-text">
                    {c.name}
                  </a>
                  {c.publication?.length > 0 && (
                    <div className="beacon-dropdown-wrapper">
                      <BeaconDropdownArrow className="dropdown-arrow" />
                      <ul className="sub-links-dropdown">
                        {c.publication.map((pub) => (
                          <li
                            key={pub.id || pub.url}
                            className={url.startsWith(pub.url) ? "active" : ""}>
                            <a href={generatePath(pub.url)}>{pub.name}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </li>
            ))}
            {countyMenuStatic.map((item) => (
              <li
                key={item.id}
                className={`beacon-secondary-item ${
                  url.startsWith(item.url) ? "active" : ""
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
                            className={url.startsWith(sub.url) ? "active" : ""}>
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
        </div>
      </div>
    </div>
  );
}
