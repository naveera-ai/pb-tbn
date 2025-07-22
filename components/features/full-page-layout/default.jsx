import React from 'react';
import PropTypes from 'prop-types';
import { useEditableContent } from 'fusion:content';

const FullPageLayout = (props) => {
    const {
        footerNavItems,
        containerContent,
    } = props.customFields || {};

    const safeFooterNavItems = Array.isArray(footerNavItems) ? footerNavItems : [];
    const { editableField } = useEditableContent();

    // Static header nav menus
    const staticHeaderMenus = [
        { label: 'Home', url: '/' },
        { label: 'Sports', url: '/sports' },
        { label: 'Entertainment', url: '/entertainment' },
        { label: 'Economy', url: '/economy' },
        { label: 'Politics', url: '/politics' },
    ];

    return (
        <div style={{ fontFamily: 'Arial, sans-serif', color: '#333' }}>
            {/* Header */}
            <header style={{ borderBottom: '1px solid #ddd', padding: '15px 0' }}>
                <nav>
                    <ul style={{
                        listStyle: 'none',
                        margin: 0,
                        padding: 0,
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '20px'
                    }}>
                        {staticHeaderMenus.map((item, index) => (
                            <li key={index}>
                                <a href={item.url} style={{ textDecoration: 'none', color: '#000' }}>
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </header>

            {/* Container */}
            <main style={{ padding: '40px 20px', minHeight: '300px', textAlign: 'center' }}>
                <div {...editableField('containerContent')}>
                    {containerContent || 'Main content goes here.'}
                </div>
            </main>

            {/* Footer */}
            <footer style={{ borderTop: '1px solid #ddd', padding: '15px 0', marginTop: '40px' }}>
                <nav>
                    <ul style={{
                        listStyle: 'none',
                        margin: 0,
                        padding: 0,
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '20px'
                    }}>
                        {safeFooterNavItems.map((item, index) => (
                            <li key={index}>
                                <a href={item.footerMenuURL} style={{ textDecoration: 'none', color: '#666' }}>
                                    {item.footerMenuLabel}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </footer>
        </div>
    );
};

FullPageLayout.propTypes = {
    customFields: PropTypes.shape({
        containerContent: PropTypes.string
            .tag({ label: 'Container Content' })
            .isRequired,
        footerNavItems: PropTypes.arrayOf(
            PropTypes.shape({
                footerMenuLabel: PropTypes.string.tag({ label: 'Footer Menu Label' }),
                footerMenuURL: PropTypes.string.tag({ label: 'Footer Menu URL' }),
            })
        ).tag({
            label: 'Footer Navigation Menus',
            group: 'Footer',
            repeatable: true,
        }),
    }),
};

FullPageLayout.static = true;
FullPageLayout.label = 'Full Page Layout with Static Header';

export default FullPageLayout;
