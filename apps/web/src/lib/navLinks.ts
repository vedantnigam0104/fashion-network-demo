export const authenticatedNavLinks = [
  {
    name: 'Discover',
    path: '/home/discover',
  },
  {
    name: 'Castings',
    path: '/castings/list',
  },
  {
    // Matches Angular's real logged-in header exactly: an external link
    // out to trendsap.io (Angular's separate marketing site), not an
    // internal route.
    name: 'Fashion Week',
    path: 'https://trendsap.io/fashion-week/',
    external: true,
  },
  {
    name: 'Events',
    path: '/events',
  },
  {
    name: 'Collaborations',
    path: '/collabs/collab-dashboard',
  },
  {
    name: 'Venues',
    path: '/venues',
  },
  {
    name: 'Jobs',
    path: '/jobs',
  },
  {
    name: 'Business',
    path: '/business/browse',
  },
  {
    name: 'Locker',
    path: '/locker/all',
  },
];
