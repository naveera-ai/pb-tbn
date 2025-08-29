import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { useFusionContext } from "fusion:context";
import { sections, hamburgerAdditionalData } from '~/config/section-data';
import { generatePath } from '~/helpers/utils';
import './HamburgerMenu.scss';

const PublicationList = ({ publications }) => (
  <ul>
    {publications.map(pub => (
      <li key={pub.url}>
        <div
        className="menu-item"
        tabIndex={0}
        role="button"
        onClick={() => window.location.href = generatePath(pub.url)}
        onKeyDown={(e) => {
    if (e.key === 'Enter') {
      window.location.href = generatePath(pub.url);
    }
  }}
>
        <a href={generatePath(pub.url)} className="publication-link">
          {pub.name}
        </a>
        </div>
      </li>
    ))}
  </ul>
);

const MenuContent = ({ viewType, onViewChange, selectedCounty, onBack, onClose }) => {

  const { requestUri } = useFusionContext();
  const currentPath = requestUri || window.location.pathname;

  // Combine and sort menu data by order
  const combinedMenu = [...sections, ...hamburgerAdditionalData];
  const sortedMenu = combinedMenu.slice().sort((a, b) => a.order - b.order);

  const [openDropdown, setOpenDropdown] = useState(null);
  const isActive = (url) => currentPath.includes(url);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  let menuData = null;
  let title = '';

  if (viewType === 'county' && selectedCounty) {
    menuData = sortedMenu.find(
      item => item.type === 'county' && item.name.toLowerCase() === selectedCounty.toLowerCase()
    );
    title = menuData ? `${menuData.name} County` : '';
  } else if (viewType !== 'main' && viewType !== 'county') {
    menuData = sortedMenu.find(
      item => item.type === 'additional' && item.name.toLowerCase() === viewType.toLowerCase()
    );
    title = menuData ? menuData.name : '';
  }

  if (menuData) {
    return (
      <div className="menu-section">
        <div className="menu-header">
        <button onClick={onBack} className="back-button">‹</button>
        <span className="menu-title">{title}</span>
        <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <PublicationList publications={menuData.publication} />
      </div>
    );
  }

  const hiddenDesktopLinks = ["/about", "/contact", "/e-edition", "/beacon-delivery"];

    // Main menu view: Render combined and sorted menu
  return (
    <ul>
      <li className="menu-header">
        News
        <button className="close-btn" onClick={onClose}>✕</button>
      </li>

      {sortedMenu
      .filter(section => !(hiddenDesktopLinks.includes(section.url) && window.innerWidth > 768))
      .map(section => (
        <li key={section.name} className={isActive(section.url) ? "active" : ""}>
          <div
            className={`menu-item ${isActive(section.url) ? "active" : ""}`}
            role="button"
            tabIndex={0}
            onClick={() => {
              if (section.publication) {
                toggleDropdown(section.name);
              } else if (section.type === 'county') {
                onViewChange('county', section.name);
              } else if (section.url) {
                window.location.href = generatePath(section.url);
              } else {
                onViewChange(section.name.toLowerCase());
              }
            }}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                if (section.publication) {
                  toggleDropdown(section.name);
                } else if (section.type === 'county') {
                  onViewChange('county', section.name);
                } else if (section.url) {
                window.location.href = generatePath(section.url);
                } else {
                  onViewChange(section.name.toLowerCase());
                }
              }
            }}
          >
            <a href={generatePath(section.url)}>
              {section.type === 'county' ? `${section.name} County` : section.name}
            </a>
          {(section.publication || section.type === 'county' ||
          (hiddenDesktopLinks.includes(section.url) && window.innerWidth <= 768)) && (
          <span
            className={`chevron ${openDropdown === section.name ? "open" : ""}`}
          >›</span>
          )}
          </div>

          {openDropdown === section.name && section.publication && (
            <ul className="dropdown">
              {section.publication.map(pub => (
                <li key={pub.url} className={isActive(pub.url) ? "active" : ""}>
                  <a href={generatePath(pub.url)} className="dropdown-link">
                    {pub.name}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
};

const HamburgerMenu = ({ isOpen, onClose, currentView = 'main', selectedCounty = null, onViewChange }) => (
  <>
    <nav className={`global-slide-out-nav ${isOpen ? 'open' : ''}`}>
      <MenuContent
        viewType={currentView}
        selectedCounty={selectedCounty}
        onBack={() => onViewChange('main')}
        onViewChange={onViewChange}
        onClose={onClose}
      />
    </nav>
    {isOpen && <div className="global-nav-overlay" onClick={onClose} />}
  </>
);

const currentViewOptions = ['main', ...sections.map(s => s.name.toLowerCase()), ...hamburgerAdditionalData.map(a => a.name.toLowerCase()), 'county'];

HamburgerMenu.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  currentView: PropTypes.oneOf(currentViewOptions),
  selectedCounty: PropTypes.string,
  onViewChange: PropTypes.func.isRequired,
};

export default HamburgerMenu;