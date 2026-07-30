'use client';

import DemoMessenger from '@/src/components/dashboard-demo/DemoMessenger';

/**
 * Messenger now runs entirely on local mock data (no WebSocket, no
 * backend) -- no demo/production branch, the mock version is the only
 * Messenger experience now.
 */
const MessengerDashboard: React.FC = () => {
  return <DemoMessenger />;
};

export default MessengerDashboard;
