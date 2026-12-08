import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import * as Icons from 'lucide-react';
import SurgeLogo from '../components/common/SurgeLogo';
import { useAuth } from '../hooks/useAuth';
import { DASHBOARD_NAVIGATION } from '../data/navigationConfig';
import { ROLE_LABELS } from '../utils/constants';
import { notificationAPI } from '../services/api';

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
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
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renderIcon = (name) => {
    const IconComp = Icons[name] || Icons.Circle;
    return <IconComp className="h-4 w-4 shrink-0" />;
  };

  const SidebarContent = () => (
    <div className="flex h-full flex-col bg-[#102B46] text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <Link to="/">
          <SurgeLogo />
        </Link>
        <button onClick={() => setSidebarOpen(false)} className="rounded p-1 text-slate-300 lg:hidden">
          <Icons.X className="h-5 w-5" />
        </button>
      </div>

      <div className="border-b border-white/10 px-5 py-3">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-blue-300">Workspace</p>
        <p className="text-sm font-semibold text-white">{ROLE_LABELS[user?.role] || user?.role}</p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={() => setSidebarOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-[#2563EB] text-white shadow-sm'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            {renderIcon(item.icon)}
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="mb-3 rounded-lg bg-white/5 px-3 py-2">
          <p className="truncate text-sm font-semibold text-white">{user?.name}</p>
          <p className="truncate text-xs text-slate-300">{user?.email}</p>
        </div>
        <button
          onClick={handleLogout}
          className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
        >
          <Icons.LogOut className="h-4 w-4" /> Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#F4F6F9]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">
        <div className="sticky top-0 h-screen">
          <SidebarContent />
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 shrink-0">
            <SidebarContent />
          </div>
          <div className="flex-1 bg-slate-900/50" onClick={() => setSidebarOpen(false)} />
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 lg:hidden"
              aria-label="Open sidebar"
            >
              <Icons.Menu className="h-5 w-5" />
            </button>
            <Link to="/careers" className="hidden text-xs font-semibold text-[#2563EB] hover:underline sm:inline">
              View Public Careers Portal →
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/candidate/notifications"
              className="relative rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
              title="Notifications"
            >
              <Icons.Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#16A078] px-1 text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </Link>
            <div className="text-right">
              <p className="text-xs font-bold text-[#102B46]">{user?.name}</p>
              <p className="text-[11px] text-slate-500">{ROLE_LABELS[user?.role] || user?.role}</p>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
