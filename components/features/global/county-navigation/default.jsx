import { useEffect, useState } from "react";
import { useNavigation } from './NavigationContext';
import { COUNTY_DATA } from '../../../../config/county-mapping/countyPublicationMapping';
import "./styles.scss";
import { ENVIRONMENT } from "fusion:environment";
import SvgHamburgerMenu from '../../../../resources/icons/SvgHamburgerMenu';
import SvgSearchIcon from "../../../../resources/icons/SvgSearchIcon";
import SvgDropdownArrow from "../../../../resources/icons/SvgDropdownArrow"; 

export default function CountyNavigation() {
  const { parsePath } = useNavigation();
  const { county } = parsePath();
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    console.log("COUNTY_DATA:", COUNTY_DATA); // Debug log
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

  const handleToggle = () => {
    const newState = !isPopupOpen;
    console.log("Toggled isPopupOpen to:", newState); // Debug log
    setIsPopupOpen(newState);
  };

   const staticItems = [
    { id: "1", name: "A&E", href: "/arts-entertainment" },
    { id: "2", name: "Newsletter", href: "/newsletter/" },
  ];

  return (
    <div className="beacon-secondary-navigation">
      <div className="beacon-menu-container">
        <button
          className="hamburger-icon"
          onClick={handleToggle}
          aria-label="Toggle navigation menu"
          aria-expanded={isPopupOpen}
        >
          <SvgHamburgerMenu className="beacon-hamburger-svg" />
        </button>

        <ul className="beacon-secondary-menu">
          {COUNTY_DATA.map((c) => (
            <li
              key={c.id || c.url}
              className={`beacon-secondary-item ${county === c.url ? 'active' : ''}`}
            >
              <div className="beacon-nav-parent-menu">
                <a href={generatePath(c.url)} className="beacon-nav-text">
                  {c.county}
                  <SvgDropdownArrow className="beacon-dropdown-arrow" />
                </a>
                {c.publication?.length > 0 && (
                  <div className="beacon-dropdown-wrapper">
                    <ul className="beacon-sub-links-dropdown">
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

      {/* <div className={`popup-overlay ${isPopupOpen ? 'open' : ''}`} onClick={() => setIsPopupOpen(false)}>
        <div className="popup-menu" onClick={(e) => e.stopPropagation()}>
          <button
            className="close-button"
            onClick={() => setIsPopupOpen(false)}
            aria-label="Close menu"
          >
            <i className="fas fa-times"></i>
          </button>
          <ul className="popup-menu-list">
            {COUNTY_DATA.map((c) => (
              <li key={c.id || c.url} className="popup-menu-item">
                <a href={generatePath(c.url)} className="popup-nav-text">
                  {c.county}
                </a>
                {c.publication?.length > 0 && (
                  <ul className="popup-sub-links">
                    {c.publication.map((pub) => (
                      <li key={pub.id || pub.url}>
                        <a href={generatePath(pub.url)}>{pub.name}</a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div> */}
    </div>
  );
}