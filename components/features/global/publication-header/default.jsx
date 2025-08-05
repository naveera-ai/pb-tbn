import { useState } from "react";
import "../county-header/styles.scss";
import {staticItems} from "../../../../config/section-data";
import { generatePath } from "../../../../helpers/utils";

export default function PublicationHeader({ headerMenus ,url }) {
  const [isMoreHovered, setIsMoreHovered] = useState(false);

  const visiblePublications = headerMenus.slice(0, 3);
  const morePublications = headerMenus.slice(3);

  return (
    <div className="secondary-navigation">
      <div className="menu-container">
        <ul className="secondary-menu">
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
              <span className="nav-text">
                More <i className="fas fa-chevron-down"></i>
              </span>
              <div
                className={`dropdown-wrapper ${isMoreHovered ? "open" : ""}`}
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
      </div>
    </div>
  );
}
