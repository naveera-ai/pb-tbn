import { useEffect, useState } from "react";
import { useNavigation } from '../county-navigation/NavigationContext';
import { COUNTY_DATA } from '../../../../config/county-mapping/countyPublicationMapping';
// import "./CategoryHeader.scss";
import { ENVIRONMENT } from "fusion:environment";
import SvgHamburgerMenu from '../../../../resources/icons/SvgHamburgerMenu';
import SvgSearchIcon from "../../../../resources/icons/SvgSearchIcon";
import SvgDropdownArrow from "../../../../resources/icons/SvgDropdownArrow"; 

export default function CategoryHeader() {
  const { parsePath } = useNavigation();
  const { county, publication } = parsePath();
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  // Find the current county and publication
  const currentCounty = COUNTY_DATA.find((c) => c.url === `/${county}`) || {};
  const currentPublication = currentCounty.publication?.find((p) => p.url === `/${county}/${publication}`) || {};
  const categories = currentPublication.category || [];

  useEffect(() => {
    
  }, []);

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
    { id: "1", name: "A&E", href: "/arts-entertainment" }
    // { id: "2", name: "Newsletter", href: "/newsletter/" },
  ];

  const handleMoreToggle = () => {
    const newState = !isMoreOpen;
    console.log("Toggled isMoreOpen to:", newState); // Debug log
    setIsMoreOpen(newState);
  };

  // Split categories into first seven and the rest
  const visibleCategories = categories.slice(0, 7);
  const moreCategories = categories.slice(7);

  return (
    <div className="beacon-secondary-navigation">
      <div className="beacon-menu-container">
        <button
          className="hamburger-icon"
          onClick={handleMoreToggle}
          aria-label="Toggle navigation menu"
          aria-expanded={isMoreOpen}
        >
          <SvgHamburgerMenu className={isMoreOpen ? "open" : ""} />
        </button>
        <ul className="beacon-secondary-menu">
          {visibleCategories.map((cat) => (
            <li key={cat.url} className="beacon-nav-parent-menu">
              <a href={generatePath(cat.url)} className="beacon-nav-text">
                {cat.name}
              </a>
                <SvgDropdownArrow className="dropdown-arrow" />
            </li>
          ))}
          {moreCategories.length > 0 && (
            <li className="beacon-publication-item more-item">
              <div className="beacon-nav-parent-menu">
                <button
                  className="more-link"
                  onClick={handleMoreToggle}
                  aria-label="Toggle more categories"
                  aria-expanded={isMoreOpen}
                >
                  More <SvgDropdownArrow className="dropdown-arrow" />
                </button>
                <div className={`beacon-dropdown-wrapper ${isMoreOpen ? 'open' : ''}`}>
                  <ul className="beacon-sub-links-dropdown">
                    {moreCategories.map((cat) => (
                      <li key={cat.url}>
                        <a href={generatePath(cat.url)} className="beacon-nav-text">{cat.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          )}
          {/* Static Items */}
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
          <SvgSearchIcon className="search-svg" />{" "}
        </button>
      </div>
    </div>
  );
}