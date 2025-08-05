import {useState } from "react";
import "./styles.scss";
import { generatePath } from "../../../../helpers/utils";
import { staticItems } from "../../../../config/section-data";

export default function CountyHeader({ headerMenus ,url}) {

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleToggle = () => {
    const newState = !isPopupOpen;
    setIsPopupOpen(newState);
  };

  return (
    <div className="secondary-navigation">
      <div className="menu-container">
        <button
          className="hamburger-icon"
          onClick={handleToggle}
          aria-label="Toggle navigation menu"
          aria-expanded={isPopupOpen}
        >
          <i className="fas fa-bars"></i>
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
                    <i className="fas fa-chevron-down dropdown-arrow"></i>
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
          <i className="fas fa-search"></i>
        </button>
      </div>
    </div>
  );
}
