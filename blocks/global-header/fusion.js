import GlobalHeader from './default.jsx';

export default {
  name: 'global-header-block',
  displayName: 'Global Header',
  description: 'Site-wide header with logo and navigation links.',
  render: GlobalHeader,
  customFields: {
    logoUrl: {
      type: 'image',
      label: 'Logo Image',
    },
    menuItems: {
      type: 'array',
      label: 'Menu Items',
      items: {
        type: 'object',
        label: 'Menu Item',
        properties: {
          label: {
            type: 'text',
            label: 'Link Label',
          },
          link: {
            type: 'text',
            label: 'Link URL',
          },
        },
      },
    },
  },
};
