import React, { useState, useMemo } from "react";
import PropTypes from "prop-types";
import { useFusionContext } from "fusion:context";
import { sections, hamburgerAdditionalData } from "~/config/section-data";
import { generatePath } from "~/helpers/utils";
import "./HamburgerMenu.scss";

const PublicationList = ({ publications }) => (
  <ul>
    {publications.map((pub) => (
      <MenuLink
        key={pub.url}
        label={pub.name}
        url={pub.url}
        className="publication-link"
      />
    ))}
  </ul>
);

const MenuLink = ({ label, url, className = "" }) => {
  const handleNavigate = () => {
    if (url) window.location.href = generatePath(url);
  };

  return (
    <li>
      <div
        className="menu-item"
        role="button"
        tabIndex={0}
        onClick={handleNavigate}
        onKeyDown={(e) => e.key === "Enter" && handleNavigate()}>
        <a href={url ? generatePath(url) : "#"} className={className}>
          {label}
        </a>
      </div>
    </li>
  );
};

// ===========================
// Menu Content
// ===========================
const MenuContent = ({
  viewType,
  onViewChange,
  selectedCounty,
  onBack,
  onClose,
}) => {
  const { requestUri } = useFusionContext();
  const currentPath = requestUri || (typeof window !== "undefined" ? window.location.pathname : "/");

  const sortedMenu = useMemo(
    () =>
      [...sections, ...hamburgerAdditionalData].sort(
        (a, b) => a.order - b.order
      ),
    []
  );

  const [openDropdown, setOpenDropdown] = useState(null);
  const isActive = (url) => currentPath.includes(url);

  const handleItemClick = (section) => {
    if (section.publication) {
      setOpenDropdown(openDropdown === section.name ? null : section.name);
    } else if (section.type === "county") {
      onViewChange("county", section.name);
    } else if (section.url) {
      window.location.href = generatePath(section.url);
    } else {
      onViewChange(section.name.toLowerCase());
    }
  };

  // Sub-view (county / additional sections)
  let menuData = null;
  let title = "";

  if (viewType === "county" && selectedCounty) {
    menuData = sortedMenu.find(
      (item) =>
        item.type === "county" &&
        item.name.toLowerCase() === selectedCounty.toLowerCase()
    );
    title = menuData ? `${menuData.name} County` : "";
  } else if (viewType !== "main" && viewType !== "county") {
    menuData = sortedMenu.find(
      (item) =>
        item.type === "additional" &&
        item.name.toLowerCase() === viewType.toLowerCase()
    );
    title = menuData ? menuData.name : "";
  }

  if (menuData) {
    return (
      <div className="menu-section">
        <div className="menu-header">
          <button onClick={onBack} className="back-button">
            ‹
          </button>
          <span className="menu-title">{title}</span>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>
        <PublicationList publications={menuData.publication} />
      </div>
    );
  }

  // Hidden on desktop, shown only on mobile
  const hiddenDesktopLinks = [
    "/about",
    "/contact",
    "/beacon-delivery",
  ];

  return (
    <ul>
      <li className="menu-header">
        News
        <button className="close-btn" onClick={onClose}>
          ✕
        </button>
      </li>

      {sortedMenu
        .filter(
          (section) =>
            !(
              hiddenDesktopLinks.includes(section.url) &&
              typeof window !== "undefined" &&
              window.innerWidth > 768
            )
        )
        .map((section) => {
          const active = isActive(section.url);
          const showChevron =
            section.publication ||
            section.type === "county" ||
            (hiddenDesktopLinks.includes(section.url) &&
              typeof window !== "undefined" &&
              window.innerWidth <= 768);

          return (
            <li key={section.name} className={active ? "active" : ""}>
              <div
                className={`menu-item ${active ? "active" : ""}`}
                role="button"
                tabIndex={0}
                onClick={() => handleItemClick(section)}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleItemClick(section)
                }>
                <a href={section.url ? generatePath(section.url) : "#"}>
                  {section.type === "county"
                    ? `${section.name} County`
                    : section.name}
                </a>
                {showChevron && (
                  <span
                    className={`chevron ${openDropdown === section.name ? "open" : ""
                      }`}>
                    ›
                  </span>
                )}
              </div>

              {openDropdown === section.name && section.publication && (
                <ul className="dropdown">
                  {section.publication.map((pub) => (
                    <li
                      key={pub.url}
                      className={isActive(pub.url) ? "active" : ""}>
                      <a
                        href={
                          section.name === "Advertise"
                            ? pub.url
                            : generatePath(pub.url)
                        }
                        className="dropdown-link">
                        {pub.name}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
    </ul>
  );
};

const HamburgerMenu = ({
  isOpen,
  onClose,
  currentView = "main",
  selectedCounty = null,
  onViewChange,
}) => (
  <>
    <nav className={`global-slide-out-nav ${isOpen ? "open" : ""}`}>
      <MenuContent
        viewType={currentView}
        selectedCounty={selectedCounty}
        onBack={() => onViewChange("main")}
        onViewChange={onViewChange}
        onClose={onClose}
      />
    </nav>
    {isOpen && <div className="global-nav-overlay" onClick={onClose} />}
  </>
);

const currentViewOptions = [
  "main",
  ...sections.map((s) => s.name.toLowerCase()),
  ...hamburgerAdditionalData.map((a) => a.name.toLowerCase()),
  "county",
];

HamburgerMenu.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  currentView: PropTypes.oneOf(currentViewOptions),
  selectedCounty: PropTypes.string,
  onViewChange: PropTypes.func.isRequired,
};

export default HamburgerMenu;
