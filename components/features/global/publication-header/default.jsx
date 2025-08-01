import { useState } from "react";
import { useNavigation } from '../county-navigation/NavigationContext';
import { COUNTY_DATA } from '../../../../config/county-mapping/countyPublicationMapping';
import "../county-navigation/styles.scss";
import { ENVIRONMENT } from "fusion:environment";

export default function PublicationHeader() {
  const { parsePath } = useNavigation();
  const { county } = parsePath();
  const [isMoreHovered, setIsMoreHovered] = useState(false);

  const currentCounty = COUNTY_DATA.find((c) => c.url === `/${county}`) || {};
  const publications = currentCounty.publication || [];

  const generatePath = (path) => {
    const basePath =
      ENVIRONMENT === "tbt-sandbox-2a693e6d" || ENVIRONMENT === "localhost"
        ? "/pf"
        : "";
    return `${basePath}${path}/?_website=beacon-media&mxId=${
      ENVIRONMENT === "localhost" ? "00000000" : "2a693e6d"
    }`;
  };

  const staticItems = [
    { id: "1", name: "A&E", href: "/arts-entertainment" },
    { id: "2", name: "Newsletter", href: "/newsletter/" },
  ];

  const visiblePublications = publications.slice(0, 3);
  const morePublications = publications.slice(3);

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
              <div className={`dropdown-wrapper ${isMoreHovered ? "open" : ""}`}>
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
