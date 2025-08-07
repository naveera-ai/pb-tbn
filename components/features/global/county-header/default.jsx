import { useState } from "react";
import "./styles.scss";
import { generatePath } from "../../../../helpers/utils";
import { staticItems } from "../../../../config/section-data";
import HamburgerIcon from "../../../../resources/icons/HamburgerIcon";
import ArrowDownIcon from "../../../../resources/icons/ArrowDownIcon";
import SearchIcon from "../../../../resources/icons/SearchIcon";

export default function CountyHeader({ headerMenus, url }) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleToggle = () => {
    const newState = !isPopupOpen;
    setIsPopupOpen(newState);
  };

  return (
    <div className="main-county-header">
      <div className="container">
        <div className="secondary-navigation">
          <div className="menu-container">
            <button
              className="hamburger-icon"
              onClick={handleToggle}
              aria-label="Toggle navigation menu"
              aria-expanded={isPopupOpen}
            >
              <HamburgerIcon />
            </button>

            <ul className="secondary-menu">
              {headerMenus.map((c) => (
                <li
                  key={c.id || c.url}
                  className={`secondary-item ${url === c.url ? "active" : ""}`}
                >
                  <div className="nav-parent-menu">
                    <a href={generatePath(c.url)} className="nav-text">
                      {c.county}
                    </a>
                    {c.publication?.length > 0 && (
                      <div className="dropdown-wrapper">
                        <ArrowDownIcon />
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
                    <a href={generatePath(item.href)} className="nav-text">
                      {item.name}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
            <button className="search-icon" aria-label="Search">
              <SearchIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
