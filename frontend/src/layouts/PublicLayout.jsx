import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import SurgeLogo from '../components/common/SurgeLogo';
import { useAuth } from '../hooks/useAuth';
import { ROLE_DASHBOARD_MAP } from '../utils/constants';

const PublicLayout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Careers', to: '/careers' },
    { label: 'Privacy Policy', to: '/privacy' },
    { label: 'Contact', to: '/contact' }
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-40 border-b border-[#FF5A00]/20 bg-[#111111]/85 shadow-[0_10px_35px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/">
            <SurgeLogo />
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-[#FF5A00]/25 bg-[#1B1B1B]/90 p-1 shadow-[inset_0_1px_2px_rgba(0,0,0,0.6)] md:flex">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-[#FF5A00] to-[#FF7A1A] font-semibold text-white shadow-[0_0_18px_-2px_rgba(255,90,0,0.65)]'
                      : 'text-neutral-300 hover:bg-white/5 hover:text-[#FFB347]'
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
            className="rounded-xl border border-[#FF5A00]/30 bg-[#242424] p-2 text-white shadow-sm hover:border-[#FF5A00] md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-[#FF5A00]/20 bg-[#181818]/95 px-4 py-4 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-2">
              {navLinks.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3.5 py-2.5 text-sm font-medium ${
                      isActive
                        ? 'bg-gradient-to-r from-[#FF5A00] to-[#FF7A1A] font-semibold text-white'
                        : 'text-neutral-300 hover:bg-white/5'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-white/10 pt-3">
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

      <main key={location.pathname} className="flex-1 animate-page-enter">
        <Outlet />
      </main>

      <footer className="relative overflow-hidden border-t border-[#FF5A00]/25 bg-gradient-to-b from-[#161616] to-[#0D0D0D] text-neutral-300">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#FF5A00] to-transparent" />
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <SurgeLogo />
            <p className="mt-3 text-xs leading-relaxed text-neutral-400">
              Enterprise AI-Assisted Hiring Copilot empowering ethical, transparent, human-controlled talent acquisition.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#FFB347]">Company</h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link to="/about" className="transition hover:text-[#FF7A1A]">About Surge Global</Link></li>
              <li><Link to="/careers" className="transition hover:text-[#FF7A1A]">Open Careers</Link></li>
              <li><Link to="/contact" className="transition hover:text-[#FF7A1A]">Contact Talent Team</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-[#FFB347]">Trust & Governance</h4>
            <ul className="mt-3 space-y-2 text-xs">
              <li><Link to="/privacy" className="transition hover:text-[#FF7A1A]">Privacy & AI Ethics Policy</Link></li>
              <li><Link to="/login" className="transition hover:text-[#FF7A1A]">Employee Portal</Link></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-neutral-500">
          © {new Date().getFullYear()} Surge Global. Human-in-the-loop AI Hiring Platform.
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
