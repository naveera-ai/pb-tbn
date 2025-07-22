import React from 'react';
import PropTypes from 'prop-types';

const GlobalHeader = ({ customFields }) => {
  const { menuItems, logoUrl } = customFields;

  return (
    <header style={{ padding: '20px', background: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      <div>
        {logoUrl && <img src={logoUrl} alt="Site Logo" style={{ height: '40px' }} />}
      </div>
      <nav>
        <ul style={{ listStyle: 'none', display: 'flex', gap: '20px' }}>
          {menuItems &&
            menuItems.map((item, index) => (
              <li key={index}>
                <a href={item.link}>{item.label}</a>
              </li>
            ))}
        </ul>
      </nav>
    </header>
  );
};

GlobalHeader.propTypes = {
  customFields: PropTypes.shape({
    logoUrl: PropTypes.string,
    menuItems: PropTypes.arrayOf(
      PropTypes.shape({
        label: PropTypes.string,
        link: PropTypes.string,
      })
    ),
  }),
};

GlobalHeader.label = 'Global Header';

export default GlobalHeader;
