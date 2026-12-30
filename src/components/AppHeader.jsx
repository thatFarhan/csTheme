import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="csTheme home">
      <span className="grid h-9 w-9 grid-cols-2 overflow-hidden rounded-[11px] border border-ink/10" aria-hidden="true">
        <i className="bg-[#8eaa76]" /><i className="bg-[#e7a49c]" /><i className="bg-[#e6c878]" /><i className="bg-[#343d35]" />
      </span>
      <span className="font-display text-[21px] font-bold tracking-[-1.1px]">cs<span className="text-moss">Theme</span></span>
    </Link>
  );
}

export default function AppHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    document.body.classList.remove('overflow-hidden');
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => { if (event.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onKeyDown);
    document.body.classList.add('overflow-hidden');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('overflow-hidden');
    };
  }, [menuOpen]);

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Generator', to: '/#generator'  },
    { label: 'Submission', to: '/submission' },
  ];

  const navLinkClass = ({ isActive }) => `transition hover:text-ink ${isActive ? 'text-ink' : ''}`;

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-[#e9e7e0] bg-paper/95 backdrop-blur">
        <nav className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
          <Brand />
          <div className="hidden items-center gap-8 text-[13px] font-semibold text-[#73746b] md:flex">
            {navItems.map((item) => (
              <NavLink key={item.label} to={item.to} end={item.to === '/'} className={navLinkClass}>
                {item.label}{item.soon && <span className="ml-1 rounded-full bg-[#eeede7] px-1.5 py-0.5 text-[9px] uppercase tracking-wide">Soon</span>}
              </NavLink>
            ))}
          </div>
          <Link to="/login" className="hidden items-center rounded-full bg-ink px-5 py-2.5 text-[12px] font-semibold text-white transition hover:bg-[#394038] md:inline-flex">
            Log in <span className="ml-1"></span>
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-[#e5e3dc] text-ink transition hover:bg-[#f0efe9] md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="mobile-navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="m6 6 12 12M18 6 6 18" /></svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
            )}
          </button>
        </nav>
      </header>

      <div className={`fixed inset-0 z-30 bg-ink/30 transition-opacity md:hidden ${menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`} aria-hidden="true" onClick={() => setMenuOpen(false)} />
      <aside
        id="mobile-navigation"
        className={`fixed inset-y-0 right-0 z-40 flex w-[min(84vw,340px)] flex-col border-l border-[#e9e7e0] bg-paper p-6 shadow-2xl transition-transform duration-200 md:hidden ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mb-9 flex items-center justify-between">
          <span className="font-display text-sm font-semibold text-[#77786f]">Navigation</span>
          <button type="button" onClick={() => setMenuOpen(false)} className="grid h-9 w-9 place-items-center rounded-full border border-[#e5e3dc] text-[#77786f] transition hover:bg-[#f0efe9]" aria-label="Close navigation menu">
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="m6 6 12 12M18 6 6 18" /></svg>
          </button>
        </div>
        <nav className="flex flex-col gap-1 text-sm font-semibold" aria-label="Mobile menu">
          {navItems.map((item) => (
            <NavLink key={item.label} to={item.to} end={item.to === '/'} onClick={() => setMenuOpen(false)} className={({ isActive }) => `rounded-xl px-4 py-3 transition hover:bg-[#f0efe9] ${isActive ? 'bg-[#eeede7] text-ink' : 'text-[#73746b] hover:text-ink'}`}>
              {item.label}{item.soon && <span className="ml-1 text-[10px] font-medium text-[#999a91]">Soon</span>}
            </NavLink>
          ))}
        </nav>
        <Link to="/login" onClick={() => setMenuOpen(false)} className="mt-auto flex items-center justify-center rounded-full bg-ink px-5 py-3 text-[12px] font-semibold text-white transition hover:bg-[#394038]">
          Log in <span className="ml-1.5"></span>
        </Link>
      </aside>
    </>
  );
}
