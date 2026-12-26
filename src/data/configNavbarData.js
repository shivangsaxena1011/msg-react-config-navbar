export const brandConfig = {
  name: 'Kitebase',
  to: '/',
  action: {
    label: 'Get started',
    to: '/pricing',
  },
  labels: {
    navAria: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
}

const configNavbarData = [
  {
    label: 'Home',
    to: '/',
  },
  {
    label: 'Product',
    to: '/product',
    children: [
      {
        label: 'Analytics',
        to: '/product/analytics',
        badge: 'New',
        children: [
          {
            label: 'Funnel Reports',
            to: '/product/analytics/funnels',
          },
          {
            label: 'Cohort Retention',
            to: '/product/analytics/cohorts',
            children: [
              {
                label: 'Weekly Cohorts',
                to: '/product/analytics/cohorts/weekly',
              },
              {
                label: 'Revenue Cohorts',
                to: '/product/analytics/cohorts/revenue',
                badge: 'Beta',
              },
            ],
          },
          {
            label: 'Live Events',
            to: '/product/analytics/events',
          },
        ],
      },
      {
        label: 'Feature Flags',
        to: '/product/flags',
        children: [
          {
            label: 'Rollout Rules',
            to: '/product/flags/rules',
          },
          {
            label: 'A/B Experiments',
            to: '/product/flags/experiments',
          },
        ],
      },
      {
        label: 'Session Replay',
        to: '/product/replay',
      },
    ],
  },
  {
    label: 'Solutions',
    to: '/solutions',
    children: [
      {
        label: 'Engineering',
        to: '/solutions/engineering',
      },
      {
        label: 'Product Teams',
        to: '/solutions/product',
      },
      {
        label: 'Growth',
        to: '/solutions/growth',
      },
    ],
  },
  {
    label: 'Docs',
    to: '/docs',
    children: [
      {
        label: 'Quickstart',
        to: '/docs/quickstart',
      },
      {
        label: 'SDK Reference',
        to: '/docs/sdk',
        children: [
          {
            label: 'JavaScript',
            to: '/docs/sdk/javascript',
          },
          {
            label: 'React',
            to: '/docs/sdk/react',
            badge: 'Updated',
          },
          {
            label: 'Node.js',
            to: '/docs/sdk/node',
          },
        ],
      },
      {
        label: 'Changelog',
        to: '/docs/changelog',
      },
    ],
  },
  {
    label: 'Pricing',
    to: '/pricing',
  },
  {
    label: 'Company',
    to: '/company',
    children: [
      {
        label: 'About Us',
        to: '/company/about',
      },
      {
        label: 'Resources',
        to: '/company/resources',
        children: [
          {
            label: 'Engineering Blog',
            to: '/company/resources/blog',
          },
          {
            label: 'Case Studies',
            to: '/company/resources/cases',
            children: [
              {
                label: 'FinTech',
                to: '/company/resources/cases/fintech',
              },
              {
                label: 'SaaS',
                to: '/company/resources/cases/saas',
              },
            ],
          },
        ],
      },
      {
        label: 'Careers',
        to: '/company/careers',
        badge: 'Hiring',
      },
    ],
  },
]

export default configNavbarData
