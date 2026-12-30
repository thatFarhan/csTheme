import { useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import AppHeader from './components/AppHeader.jsx';
import ThemeCard from './components/ThemeCard.jsx';
import LoginPage from './components/LoginPage.jsx';
import ThemeSubmissionPage from './components/ThemeSubmissionPage.jsx';
import { starterThemes } from './data/themes.js';

function HomePage({ themes, onAddTheme }) {
  return (
    <main className="mx-auto max-w-[1240px] px-5 pb-20 pt-12 sm:px-8 sm:pt-[68px]">
      <section className="mb-10 flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
        <div className="max-w-[650px]">
          <h1 className="font-display text-[42px] font-semibold leading-[1.08] tracking-[-2.4px] sm:text-[56px]">Bringing <span className="text-moss">whimsy</span><br className="hidden sm:block" /> back into <span className="text-moss">cubing.</span></h1>
          <p className="mt-4 max-w-[490px] text-[14px] leading-6 text-[#77786f]">Find a color scheme that feels like yours. Browse community-made csTimer themes and pick your next favorite.</p>
        </div>
      </section>

      <section aria-labelledby="gallery-heading">
        <div className="mb-5 flex items-center justify-between border-b border-[#e9e7e0] pb-3">
          <div className="flex items-center gap-3"><h2 id="gallery-heading" className="font-display text-[16px] font-semibold tracking-[-.35px]">Color schemes</h2><span className="rounded-full bg-[#eeede7] px-2 py-1 text-[10px] font-semibold text-[#77786f]">{String(themes.length).padStart(2, '0')} themes</span></div>
        </div>
        {themes.length === 0 ? (
          <p className="rounded-[14px] border border-dashed border-[#dcdacf] bg-white/60 px-5 py-12 text-center text-sm text-[#77786f]">Belum ada data tema warna.</p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
            {themes.map((theme) => <ThemeCard key={theme.id} theme={theme} />)}
          </div>
        )}
      </section>

      <section id="generator" className="mt-16 scroll-mt-24 rounded-[22px] border border-[#e9e7e0] bg-white px-7 py-6 sm:px-9">
        <p className="mb-1 text-[10px] font-bold uppercase tracking-[.15em] text-moss">On the way</p>
        <h2 className="font-display text-[20px] font-semibold tracking-[-.5px]">Theme Generator</h2>
        <p className="mt-1.5 text-[12px] leading-5 text-[#77786f]">Build a csTimer palette from scratch — this feature is coming in a later project milestone.</p>
      </section>

      <section className="mt-16 flex flex-col items-start justify-between gap-5 rounded-[22px] border border-[#e9e7e0] bg-[#f2f0e9] p-7 sm:flex-row sm:items-center sm:p-9">
        <div><p className="mb-2 text-[10px] font-bold uppercase tracking-[.15em] text-moss">Your timer, your colors</p><h2 className="font-display text-[23px] font-semibold tracking-[-.8px]">Have a palette in mind?</h2><p className="mt-2 text-[13px] text-[#77786f]">Build a live preview and share your theme with the community.</p></div>
        <Link to="/submission" className="shrink-0 rounded-full bg-ink px-5 py-3 text-[12px] font-semibold text-white transition hover:bg-[#394038]">Submit a theme</Link>
      </section>
    </main>
  );
}

export default function App() {
  const [themes, setThemes] = useState(starterThemes);
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== '/' || !location.hash) return undefined;
    const frame = requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }));
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  function addTheme(theme) {
    setThemes((currentThemes) => [theme, ...currentThemes]);
  }

  return (
    <div className="min-h-screen bg-paper font-sans text-ink antialiased">
      <AppHeader />
      <Routes>
        <Route path="/" element={<HomePage themes={themes} onAddTheme={addTheme} />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/submission" element={<ThemeSubmissionPage onSubmit={addTheme} />} />
        <Route path="*" element={<HomePage themes={themes} onAddTheme={addTheme} />} />
      </Routes>
      {location.pathname !== '/submission' && <footer className="border-t border-[#e9e7e0]"><div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-5 py-6 text-[11px] text-[#8c8d84] sm:flex-row sm:items-center sm:justify-between sm:px-8"><span className="font-display font-semibold text-[#55574f]">csTheme</span><span>An unofficial community project for cubers, by a cuber.</span></div></footer>}
    </div>
  );
}
