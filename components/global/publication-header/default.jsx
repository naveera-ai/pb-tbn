import { useState } from "react";
import "../county-header/styles.scss";
import { publicationMenuStatic } from "~/config/section-data";
import { generatePath } from "~/helpers/utils";
import BeaconHamburgerMenu from "~/resources/icons/BeaconHamburgerMenu";
import BeaconDropdownArrow from "~/resources/icons/BeaconDropdownArrow";
import BeaconSearchIcon from "~/resources/icons/BeaconSearchIcon";
import HamburgerMenu from "../hamburger-menu/HamburgerMenu";
import useSlideOutNav from "~/hooks/useSlideOutNav";

export default function PublicationHeader({ headerMenus, url }) {
  const {
    isNavOpen,
    currentView,
    selectedCounty,
    toggleNav,
    closeNav,
    onViewChange,
  } = useSlideOutNav();

  const [isMoreHovered, setIsMoreHovered] = useState(false);

  const visiblePublications = headerMenus.slice(0, 3);
  const morePublications = headerMenus.slice(3);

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
            {visiblePublications.map((pub) => (
              <li
                key={pub.url}
                className={`beacon-secondary-item ${
                  url.startsWith(pub.url) ? "active" : ""
                }`}>
                <div className="nav-parent-menu">
                  <a href={generatePath(pub.url)} className="nav-text">
                    {pub.name}
                  </a>
                </div>
              </li>
            ))}

            {morePublications.length > 0 && (
              <li
                className="beacon-secondary-item more-item"
                onMouseEnter={() => setIsMoreHovered(true)}
                onMouseLeave={() => setIsMoreHovered(false)}>
                <div className="nav-parent-menu">
                  <span className="nav-text more-link">More</span>
                  <div
                    className={`beacon-dropdown-wrapper ${
                      isMoreHovered ? "open" : ""
                    }`}>
                    <BeaconDropdownArrow className="dropdown-arrow" />
                    <ul className="sub-links-dropdown">
                      {morePublications.map((pub) => (
                        <li
                          key={pub.url}
                          className={url.startsWith(pub.url) ? "active" : ""}>
                          <a href={generatePath(pub.url)}>{pub.name}</a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </li>
            )}

            {publicationMenuStatic.map((item) => (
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
