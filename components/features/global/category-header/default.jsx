import { useEffect, useState } from "react";
import { useNavigation } from "../county-navigation/NavigationContext";
import { sections } from "../../../../config/section-data";
// import "./CategoryHeader.scss";
import { ENVIRONMENT } from "fusion:environment";

export default function CategoryHeader() {
  const { parsePath } = useNavigation();
  const { county, publication } = parsePath();
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  // Find the current county and publication
  const currentCounty = sections.find((c) => c.url === `/${county}`) || {};
  const currentPublication =
    currentCounty.publication?.find(
      (p) => p.url === `/${county}/${publication}`
    ) || {};
  const categories = currentPublication.category || [];

  useEffect(() => {}, []);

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
    <div className="secondary-navigation">
      <div className="menu-container">
        <ul className="secondary-menu">
          {visibleCategories.map((cat) => (
            <li key={cat.url} className="nav-parent-menu">
              <a href={generatePath(cat.url)} className="nav-text">
                {cat.name}
              </a>
            </li>
          ))}
          {moreCategories.length > 0 && (
            <li className="publication-item more-item">
              <div className="nav-parent-menu">
                <button
                  className="more-link"
                  onClick={handleMoreToggle}
                  aria-label="Toggle more categories"
                  aria-expanded={isMoreOpen}
                >
                  More <i className="fas fa-chevron-down"></i>
                </button>
                <div className={`dropdown-wrapper ${isMoreOpen ? "open" : ""}`}>
                  <ul className="sub-links-dropdown">
                    {moreCategories.map((cat) => (
                      <li key={cat.url}>
                        <a href={generatePath(cat.url)} className="nav-text">
                          {cat.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          )}
          {/* Static Items */}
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
