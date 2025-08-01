import { useEffect, useState } from "react";
import { useNavigation } from './NavigationContext';
import { COUNTY_DATA } from '../../../../config/county-mapping/countyPublicationMapping';
import "./styles.scss";
import { ENVIRONMENT } from "fusion:environment";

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
          {COUNTY_DATA.map((c) => (
            <li
              key={c.id || c.url}
              className={`secondary-item ${county === c.url ? 'active' : ''}`}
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