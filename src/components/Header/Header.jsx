import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { HelpCircle, Home, Menu, Pin, X } from 'lucide-react';
import { siteConfig } from '../../data/siteConfig';

const navItems = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/memo-walls', label: 'Memo Walls', icon: Pin },
  { to: '/quiz', label: 'Q&A Quiz', icon: HelpCircle },
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  // Close mobile drawer whenever route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Allow closing mobile drawer with Escape key
  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const linkClassName = ({ isActive }) =>
    [
      'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors',
      isActive
        ? 'bg-royal-blue text-white shadow-sm'
        : 'text-royal-blue hover:bg-soft-blue',
    ].join(' ');

  return (
    <header className="sticky top-0 z-40 border-b border-soft-blue bg-white/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-royal-blue focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <NavLink
          to="/"
          end
          className="flex min-w-0 items-center gap-3 rounded-xl focus-visible:outline-offset-4"
        >
          {/* Official logo slot — replace with supplied fellowship logo unchanged */}
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-silver-blue bg-icy-blue text-[10px] font-bold uppercase tracking-tight text-royal-blue"
            aria-label="Official fellowship logo placeholder"
          >
            Logo
          </div>
          <div className="min-w-0 leading-tight">
            <p className="truncate font-display text-sm font-semibold text-royal-blue sm:text-base">
              {siteConfig.fellowshipName}
            </p>
            <p className="truncate text-xs font-medium text-royal-blue/70">
              {siteConfig.organizationName}
            </p>
          </div>
        </NavLink>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClassName}>
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-soft-blue bg-icy-blue text-royal-blue transition-colors hover:bg-soft-blue md:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-soft-blue bg-white px-4 py-3 shadow-sm md:hidden"
        >
          <div className="flex flex-col gap-2">
            {navItems.map(({ to, label, icon: Icon, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={linkClassName}
                onClick={() => setMenuOpen(false)}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
