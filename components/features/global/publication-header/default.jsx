import { useState } from "react";
import "../county-header/styles.scss";
import {staticItemspub} from "~/config/section-data";
import { generatePath } from "~/helpers/utils";
import BeaconHamburgerMenu from "~/resources/icons/BeaconHamburgerMenu";
import BeaconDropdownArrow from "~/resources/icons/BeaconDropdownArrow";
import BeaconSearchIcon from "~/resources/icons/BeaconSearchIcon";

export default function PublicationHeader({ headerMenus ,url }) {
  const [isMoreHovered, setIsMoreHovered] = useState(false);

  const visiblePublications = headerMenus.slice(0, 3);
  const morePublications = headerMenus.slice(3);

  return (
    <div className="beacon-secondary-navigation">
      <div className="beacon-menu-container">
        <button
          className="hamburger-icon"
          onClick={() => setIsMoreHovered(!isMoreHovered)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMoreHovered}
        >
          <BeaconHamburgerMenu className="hamburger-icon" />
        </button>
        <ul className="beacon-secondary-menu">
          {visiblePublications.map((pub) => (
            <li key={pub.url} className="nav-parent-menu">
              <a href={generatePath(pub.url)} className="nav-text">
                {pub.name}
              </a>
            </li>
          ))}

          {morePublications.length > 0 && (
            <li
              className="nav-parent-menu more-item"
              onMouseEnter={() => setIsMoreHovered(true)}
              onMouseLeave={() => setIsMoreHovered(false)}
            >
              <span className="nav-text more-link">
                More 
                <BeaconDropdownArrow className="dropdown-arrow" />
              </span>
              <div
                className={`beacon-dropdown-wrapper ${isMoreHovered ? "open" : ""}`}
              >
                <ul className="sub-links-dropdown">
                  {morePublications.map((pub) => (
                    <li key={pub.url}>
                      <a href={generatePath(pub.url)}>{pub.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          )}

          {staticItemspub.map((item) => (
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
      </div>
    </div>
  );
}
