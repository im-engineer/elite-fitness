import { Link, useLocation } from 'react-router';
import { GlassCard } from './GlassCard';
import { Home, Dumbbell, TrendingUp, ShoppingBag, Menu, X, Users, Activity, LayoutDashboard, QrCode } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export function MobileNav() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useAuth();

  // Role-based navigation items
  const getRoleNavItems = () => {
    switch (user?.role) {
      case 'admin':
        return [
          { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
          { path: '/progress', icon: TrendingUp, label: 'Reports' },
          { path: '/workout-builder', icon: Dumbbell, label: 'Workouts' },
          { path: '/store', icon: ShoppingBag, label: 'Store' },
        ];
      case 'trainer':
        return [
          { path: '/trainer', icon: LayoutDashboard, label: 'Dashboard' },
          { path: '/workout-builder', icon: Dumbbell, label: 'Workouts' },
          { path: '/progress', icon: TrendingUp, label: 'Progress' },
          { path: '/store', icon: ShoppingBag, label: 'Store' },
        ];
      case 'receptionist':
        return [
          { path: '/receptionist', icon: LayoutDashboard, label: 'Dashboard' },
          { path: '/member', icon: Users, label: 'Members' },
          { path: '/progress', icon: TrendingUp, label: 'Stats' },
          { path: '/store', icon: ShoppingBag, label: 'Store' },
        ];
      case 'member':
      default:
        return [
          { path: '/member', icon: LayoutDashboard, label: 'Dashboard' },
          { path: '/workout-builder', icon: Dumbbell, label: 'Workouts' },
          { path: '/progress', icon: TrendingUp, label: 'Progress' },
          { path: '/store', icon: ShoppingBag, label: 'Store' },
        ];
    }
  };

  const navItems = getRoleNavItems();

  return (
    <>
      {/* Mobile Bottom Navigation (visible on mobile only) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 pb-safe">
        <GlassCard className="m-4 p-2">
          <div className="grid grid-cols-4 gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex flex-col items-center gap-1 p-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-[#1e2a3a] text-white'
                      : 'text-[#5a6675] hover:bg-white/30'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </GlassCard>
      </div>

      {/* Hamburger Menu for Mobile (alternative navigation) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-6 right-6 z-50 w-12 h-12 rounded-full backdrop-blur-xl bg-white/40 border border-white/20 flex items-center justify-center"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/20 backdrop-blur-sm" onClick={() => setIsOpen(false)}>
          <GlassCard className="absolute top-20 right-6 left-6 p-6">
            <nav className="space-y-2">
              {user && (
                <div className="mb-4 pb-4 border-b border-white/20">
                  <p className="text-sm text-[#5a6675]">Signed in as</p>
                  <p className="font-semibold text-[#1e2a3a]">{user.name}</p>
                  <p className="text-xs text-[#8b95a5] capitalize">{user.role}</p>
                </div>
              )}
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block px-4 py-3 rounded-xl hover:bg-white/30 transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link to="/" className="block px-4 py-3 rounded-xl hover:bg-white/30 transition-all text-red-600" onClick={() => setIsOpen(false)}>
                Logout
              </Link>
            </nav>
          </GlassCard>
        </div>
      )}
    </>
  );
}