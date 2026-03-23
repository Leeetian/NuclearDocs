import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  // Main documentation landing
  docs: [
    'introduction',
  ],

  // User Guides sidebar
  userGuides: [
    {
      type: 'category',
      label: 'Getting Started',
      items: ['user-guides/getting-started'],
    },
    {
      type: 'category',
      label: 'Taking Orders',
      items: [
        'user-guides/table-service',
        'user-guides/express-orders',
        'user-guides/menu-navigation',
      ],
    },
    {
      type: 'category',
      label: 'Payments & Closing',
      items: [
        'user-guides/payments',
        'user-guides/kitchen-printing',
        'user-guides/receipts',
        'user-guides/end-of-day',
      ],
    },
  ],

  // Admin Panel sidebar
  adminPanel: [
    {
      type: 'category',
      label: 'Overview',
      items: ['admin-panel/overview'],
    },
    {
      type: 'category',
      label: 'Configuration',
      items: [
        'admin-panel/menu-management',
        'admin-panel/employees-and-roles',
        'admin-panel/restaurant-settings',
        'admin-panel/payment-configuration',
        'admin-panel/express-configuration',
      ],
    },
    {
      type: 'category',
      label: 'Programs & Analytics',
      items: [
        'admin-panel/incentives-and-loyalty',
        'admin-panel/reports',
      ],
    },
  ],

  // FAQ sidebar
  faq: [
    'faq/tier-1',
    'faq/tier-2',
    'faq/tier-3',
  ],

  // Developer Docs sidebar
  developerDocs: [
    {
      type: 'category',
      label: 'Fundamentals',
      items: [
        'developer/architecture',
        'developer/project-structure',
        'developer/data-flow',
      ],
    },
    {
      type: 'category',
      label: 'Core Systems',
      items: [
        'developer/order-lifecycle',
        'developer/payment-system',
        'developer/kitchen-printing',
      ],
    },
    {
      type: 'category',
      label: 'Internals',
      items: [
        'developer/state-management',
        'developer/services-reference',
        'developer/testing',
      ],
    },
  ],
};

export default sidebars;
