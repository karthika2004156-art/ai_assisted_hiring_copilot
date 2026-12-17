import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import SurgeLogo from '../components/common/SurgeLogo';
import { useAuth } from '../hooks/useAuth';
import { DASHBOARD_NAVIGATION } from '../data/navigationConfig';
import { ROLE_LABELS } from '../utils/constants';
import { notificationAPI } from '../services/api';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const navItems = DASHBOARD_NAVIGATION[user?.role] || DASHBOARD_NAVIGATION.Candidate;

  useEffect(() => {
    notificationAPI
      .list()
      .then((res) => {
        const list = res.data?.data || [];
        setUnreadCount(list.filter((n) => !n.isRead).length);
      })
      .catch(() => {});
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renderIcon = (name) => {
    const IconComp = Icons[name] || Icons.Circle;
    return <IconComp className="h-4 w-4 shrink-0" />;
  };

  const initials = (user?.name || 'SG')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');

  const SidebarContent = () => (
    <div className="relative flex h-full flex-col overflow-hidden border-r border-[#FF5A00]/20 bg-gradient-to-b from-[#171717] via-[#131313] to-[#0D0D0D] text-white shadow-[8px_0_35px_-10px_rgba(0,0,0,0.85)]">
      <div className="pointer-events-none absolute -left-16 top-20 h-44 w-44 rounded-full bg-[#FF5A00]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-12 bottom-24 h-36 w-36 rounded-full bg-[#FFB347]/10 blur-3xl" />

      <div className="relative flex items-center justify-between border-b border-white/10 px-5 py-4">
        <Link to="/">
          <SurgeLogo />
        </Link>
        <button onClick={() => setSidebarOpen(false)} className="rounded-lg p-1 text-neutral-300 hover:bg-white/10 lg:hidden">
          <Icons.X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative border-b border-white/10 px-5 py-3.5">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5A00]/40 bg-[#FF5A00]/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#FFB347] shadow-[0_0_15px_rgba(255,90,0,0.25)]">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF5A00]" />
          {ROLE_LABELS[user?.role] || user?.role}
        </span>
      </div>

      <nav className="relative flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'translate-x-0.5 bg-gradient-to-r from-[#FF5A00] to-[#FF7A1A] text-white shadow-[0_8px_20px_-4px_rgba(255,90,0,0.6),inset_0_1px_0_rgba(255,255,255,0.3)]'
                  : 'text-neutral-300 hover:translate-x-0.5 hover:bg-[#242424] hover:text-[#FFB347]'
              }`
            }
          >
            {renderIcon(item.icon)}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="relative border-t border-white/10 p-4">
        <div className="mb-3 flex items-center gap-3 rounded-xl border border-[#FF5A00]/25 bg-[#242424]/80 px-3 py-2.5 shadow-inner backdrop-blur-sm">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF5A00] to-[#FFB347] text-xs font-extrabold text-white shadow-[0_0_15px_rgba(255,90,0,0.45)]">
            {initials}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">{user?.name}</p>
            <p className="truncate text-[11px] text-neutral-400">{user?.email}</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#FF5A00]/30 bg-[#1B1B1B] px-3 py-2 text-xs font-semibold text-white transition hover:border-[#FF5A00] hover:bg-[#242424] hover:text-[#FFB347]"
        >
          <Icons.LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 shrink-0">
            <SidebarContent />
          </div>
          <div className="flex-1 bg-black/70 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#FF5A00]/20 bg-[#141414]/85 px-4 py-3 shadow-[0_8px_25px_-10px_rgba(0,0,0,0.8)] backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#FF5A00]/30 bg-[#242424] p-2 text-white shadow-sm lg:hidden"
              aria-label="Open sidebar"
            >
              <Icons.Menu className="h-5 w-5" />
            </button>
            <Link
              to="/careers"
              className="hidden items-center gap-1.5 rounded-full border border-[#FF5A00]/30 bg-[#242424]/90 px-3.5 py-1.5 text-xs font-semibold text-neutral-200 shadow-sm transition hover:-translate-y-0.5 hover:border-[#FF5A00] hover:text-[#FFB347] sm:inline-flex"
            >
              <Icons.Globe className="h-3.5 w-3.5 text-[#FF7A1A]" /> Public Careers Portal
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/notifications"
              className="relative rounded-xl border border-[#FF5A00]/30 bg-[#242424]/90 p-2.5 text-neutral-200 shadow-sm transition hover:-translate-y-0.5 hover:border-[#FF5A00] hover:text-[#FFB347]"
              title="Notifications"
            >
              <Icons.Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-gradient-to-r from-[#FF5A00] to-[#FFB347] px-1 text-[10px] font-bold text-white shadow-[0_0_10px_#FF5A00]">
                  {unreadCount}
                </span>
              )}
            </Link>
            <Link
              to="/account/security"
              className="flex items-center gap-2.5 rounded-xl border border-[#FF5A00]/30 bg-[#242424]/90 px-3 py-1.5 shadow-sm transition hover:-translate-y-0.5 hover:border-[#FF5A00]"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#FF5A00] to-[#FF7A1A] text-[11px] font-bold text-white shadow-[0_0_12px_rgba(255,90,0,0.45)]">
                {initials}
              </div>
              <div className="hidden text-left sm:block">
                <p className="text-xs font-bold text-white">{user?.name}</p>
                <p className="text-[10px] font-medium text-[#FFB347]">{ROLE_LABELS[user?.role] || user?.role}</p>
              </div>
            </Link>
          </div>
        </header>

        <main key={location.pathname} className="flex-1 animate-page-enter p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
