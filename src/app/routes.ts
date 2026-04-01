import { createBrowserRouter } from 'react-router';
import { Dashboard } from './pages/dashboard';
import { RefundDetail } from './pages/refund-detail';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Dashboard,
  },
  {
    path: '/refund/:id',
    Component: RefundDetail,
  },
  {
    path: '*',
    Component: () => (
      <div className="min-h-screen bg-[#0B0B0F] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">404</h1>
          <p className="text-[#A0A0B0]">Page not found</p>
        </div>
      </div>
    ),
  },
]);
