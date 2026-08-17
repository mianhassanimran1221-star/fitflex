import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { branches } from '@/data/branches';
import LocationSwitcher from './LocationSwitcher';

const navLinks = [
  { label: 'EXPERIENCE', to: '/about' },
  { label: 'LOCATIONS', to: '/locations' },
  { label: 'SPACE', to: '/space' },
  { label: 'REVIEWS', to: '/reviews' },
  { label: 'MEMBERSHIP', to: '/membership' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSwitcherOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-ink-bg/90 backdrop-blur-md border-b border-ink-border'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-fluid flex items-center justify-between h-16 md:h-20">
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group"
            aria-label="FlexFit Gym home"
          >
            <span className="font-display text-2xl md:text-3xl tracking-wide text-bone group-hover:text-red transition-colors duration-300">
              FLEXFIT
            </span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`link-underline text-sm font-medium tracking-wide transition-colors duration-300 ${
                  location.pathname === link.to ? 'text-red' : 'text-bone/80 hover:text-bone'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => setSwitcherOpen(true)}
              className="text-sm font-medium tracking-wide text-bone/60 hover:text-bone transition-colors"
            >
              LOCATIONS
            </button>
            <Link
              to="/book"
              className="px-6 py-2.5 bg-red text-bone text-sm font-semibold tracking-wide hover:bg-red-bright transition-colors duration-300"
            >
              BOOK VISIT
            </Link>
          </div>

          <button
            className="lg:hidden text-bone p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {mobileOpen && <MobileMenu />}

      {switcherOpen && (
        <LocationSwitcher onClose={() => setSwitcherOpen(false)} />
      )}
    </>
  );
}

function MobileMenu() {
  return (
    <div className="fixed inset-0 z-40 lg:hidden bg-ink-bg/98 backdrop-blur-lg animate-fade-in">
      <div className="flex flex-col h-full pt-24 pb-8 px-6">
        <div className="flex-1 flex flex-col gap-2">
          {navLinks.map((link, i) => (
            <Link
              key={link.to}
              to={link.to}
              className="font-display text-5xl tracking-wide text-bone hover:text-red transition-colors duration-300 py-2 animate-fade-up"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="border-t border-ink-border pt-6 space-y-4">
          <p className="label-text text-ash">TWO LOCATIONS</p>
          <div className="grid grid-cols-2 gap-3">
            {branches.map((b) => (
              <Link
                key={b.id}
                to={`/locations/${b.id}`}
                className="border border-ink-border p-4 hover:border-red transition-colors"
              >
                <p className="font-display text-xl text-bone">{b.area.toUpperCase()}</p>
                <p className="text-xs text-ash mt-1">{b.city}</p>
              </Link>
            ))}
          </div>
          <Link
            to="/book"
            className="block w-full py-4 bg-red text-bone text-center font-semibold tracking-wide"
          >
            BOOK VISIT
          </Link>
        </div>
      </div>
    </div>
  );
}
