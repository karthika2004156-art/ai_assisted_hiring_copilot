import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import SurgeLogo from '../components/common/SurgeLogo';
import { useAuth } from '../hooks/useAuth';
import { ROLE_DASHBOARD_MAP } from '../utils/constants';

const PublicLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Careers', to: '/careers' },
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Contact', to: '/contact' }
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F6F9]">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/">
            <SurgeLogo darkText />
          </Link>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive ? 'text-[#2563EB]' : 'text-slate-600 hover:text-[#102B46]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            {isAuthenticated ? (
              <>
                <Link to={ROLE_DASHBOARD_MAP[user?.role] || '/candidate/dashboard'} className="btn-primary">
                  Dashboard <ArrowRight className="h-4 w-4" />
                </Link>
                <button onClick={logout} className="btn-secondary">
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn-secondary">
                  Sign In
                </Link>
                <Link to="/register" className="btn-primary">
                  Candidate Sign Up
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-slate-100 pt-3">
                {isAuthenticated ? (
                  <Link
                    to={ROLE_DASHBOARD_MAP[user?.role] || '/candidate/dashboard'}
                    onClick={() => setMobileOpen(false)}
                    className="btn-primary w-full"
                  >
                    Go to Dashboard
                  </Link>
                ) : (
                  <>
                    <Link to="/login" onClick={() => setMobileOpen(false)} className="btn-secondary w-full">
                      Sign In
                    </Link>
                    <Link to="/register" onClick={() => setMobileOpen(false)} className="btn-primary w-full">
                      Candidate Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-[#102B46] text-slate-300">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <SurgeLogo />
            <p className="mt-3 text-xs leading-relaxed text-slate-300">
              Enterprise AI-Assisted Hiring Copilot empowering ethical, transparent, human-controlled talent acquisition.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Company</h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link to="/about" className="hover:text-white">About Surge Global</Link></li>
              <li><Link to="/careers" className="hover:text-white">Open Careers</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact Talent Team</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Trust & Governance</h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link to="/privacy" className="hover:text-white">Privacy & AI Ethics Policy</Link></li>
              <li><Link to="/login" className="hover:text-white">Employee Portal</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} Surge Global. Human-in-the-loop AI Hiring Platform.
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
