import { useState } from "react";
import { useNavigation } from '../county-navigation/NavigationContext';
import { COUNTY_DATA } from '../../../../config/county-mapping/countyPublicationMapping';
import "../county-navigation/styles.scss";
import { ENVIRONMENT } from "fusion:environment";
import SvgHamburgerMenu from '../../../../resources/icons/SvgHamburgerMenu';
import SvgSearchIcon from "../../../../resources/icons/SvgSearchIcon";
import SvgDropdownArrow from "../../../../resources/icons/SvgDropdownArrow"; 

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
    <div className="beacon-secondary-navigation">
      <div className="beacon-menu-container">
         <button
          className="hamburger-icon"
          onClick={() => setIsMoreHovered(!isMoreHovered)}
          aria-label="Toggle navigation menu"
          aria-expanded={isMoreHovered}
        >
          <SvgHamburgerMenu className="hamburger-svg" />
        </button>
        <ul className="beacon-secondary-menu">
          {visiblePublications.map((pub) => (
            <li key={pub.url} className="beacon-nav-parent-menu">
              <a href={generatePath(pub.url)} className="beacon-nav-text">
                {pub.name}
              </a>
            </li>
          ))}

          {morePublications.length > 0 && (
            <li
              className="beacon-nav-parent-menu more-item"
              onMouseEnter={() => setIsMoreHovered(true)}
              onMouseLeave={() => setIsMoreHovered(false)}
            >
                <span className="beacon-nav-text">
                  More
                  <SvgDropdownArrow className={`beacon-dropdown-arrow ${isMoreHovered ? "rotate" : ""}`} />
                </span>
              <div className={`beacon-dropdown-wrapper ${isMoreHovered ? "open" : ""}`}>
                <ul className="beacon-sub-links-dropdown">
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
            <li key={item.id} className="beacon-secondary-item">
              <div className="beacon-nav-parent-menu">
                <a href={generatePath(item.href)} className="beacon-nav-text">
                  {item.name}
                </a>
              </div>
            </li>
          ))}
        </ul>
        <button className="search-icon" aria-label="Search">
          <SvgSearchIcon className="search-svg" />
        </button>
      </div>
    </div>
  );
}
