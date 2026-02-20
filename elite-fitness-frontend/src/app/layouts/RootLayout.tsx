import { Outlet, useLocation } from 'react-router';
import { MobileNav } from '../components/MobileNav';

export function RootLayout() {
  const location = useLocation();
  const hideNav = ['/', '/login'].includes(location.pathname);

  return (
    <div className="min-h-screen w-full">
      <Outlet />
      {!hideNav && <MobileNav />}
    </div>
  );
}