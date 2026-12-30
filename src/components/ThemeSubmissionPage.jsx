import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ThemePreview from './ThemePreview.jsx';
import { defaultPalette } from '../data/themes.js';

const colorFields = [
  { key: 'fontColor', label: 'Font color' },
  { key: 'backgroundColor', label: 'Background color' },
  { key: 'boardColor', label: 'Board color' },
  { key: 'buttonColor', label: 'Button color' },
  { key: 'linkColor', label: 'Link color' },
  { key: 'logoColor', label: 'Logo color' },
  { key: 'logoBackgroundColor', label: 'Logo background color' },
  { key: 'pbColor', label: 'PB color' },
];

export default function ThemeSubmissionPage({ onSubmit }) {
  const [palette, setPalette] = useState(() => ({ ...defaultPalette }));
  const [name, setName] = useState('');
  const navigate = useNavigate();

  function updateColor(key, value) {
    setPalette((currentPalette) => ({ ...currentPalette, [key]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const cleanName = name.trim();
    if (!cleanName) return;
    onSubmit({
      id: `theme-${Date.now()}`,
      name: cleanName,
      tag: 'Community',
      palette: { ...palette },
    });
    navigate('/');
  }

  return (
    <main className="mx-auto grid min-h-[calc(100dvh-72px)] max-w-[1600px] grid-cols-1 lg:grid-cols-[minmax(0,1.2fr)_minmax(390px,.8fr)]">
      <section className="flex flex-col justify-center border-b border-[#e9e7e0] px-5 py-9 sm:px-8 lg:border-b-0 lg:border-r lg:px-10 xl:px-14" aria-labelledby="preview-heading">
        <div className="mx-auto mb-6 w-full max-w-[880px]">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[.17em] text-moss">Live preview</p>
          <h1 id="preview-heading" className="font-display text-[30px] font-semibold leading-tight tracking-[-1.4px] sm:text-[38px]">See your colors <span className="text-moss">in action.</span></h1>
          <p className="mt-2 text-[13px] leading-6 text-[#77786f]">Change any swatch and the timer preview updates right away.</p>
        </div>
        <ThemePreview palette={palette} className="mx-auto w-full max-w-[880px]" />
        <p className="mx-auto mt-4 w-full max-w-[880px] text-right text-[10px] text-[#919188]">csTimer theme preview · 4:3</p>
      </section>

      <section className="flex flex-col px-5 py-8 sm:px-8 lg:px-9 xl:px-12" aria-labelledby="controls-heading">
        <div className="mb-6">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[.17em] text-moss">Make it yours</p>
          <h2 id="controls-heading" className="font-display text-[25px] font-semibold tracking-[-.8px]">Submit a theme</h2>
          <p className="mt-1.5 text-[12px] leading-5 text-[#77786f]">Give your palette a name, then tune each part of the timer.</p>
          <Link to="/" className="mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-[#77786f] transition hover:text-ink">
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" /></svg>
            Back to themes
          </Link>
        </div>

        <form className="flex flex-1 flex-col" onSubmit={handleSubmit}>
          <label className="mb-5 block">
            <span className="mb-1.5 block text-[11px] font-semibold">Theme name</span>
            <input value={name} onChange={(event) => setName(event.target.value)} required maxLength={32} placeholder="e.g. Forest Study" className="h-11 w-full rounded-[9px] border border-[#e5e4dd] bg-white px-3.5 text-[12px] outline-none transition placeholder:text-[#a0a097] focus:border-moss focus:ring-2 focus:ring-moss/10" />
          </label>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:gap-3">
            {colorFields.map(({ key, label }) => (
              <label key={key} className="flex min-h-[58px] cursor-pointer items-center justify-between gap-3 rounded-[11px] border border-[#e9e7e0] bg-white px-3.5 py-2.5 transition hover:border-[#d5d4c9]">
                <span className="min-w-0">
                  <span className="block truncate text-[11px] font-semibold">{label}</span>
                  <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-wide text-[#898a81]">{palette[key]}</span>
                </span>
                <input aria-label={label} type="color" value={palette[key]} onChange={(event) => updateColor(key, event.target.value)} className="h-9 w-10 shrink-0 cursor-pointer rounded-md border-0 bg-transparent p-0" />
              </label>
            ))}
          </div>

          <div className="mt-auto flex justify-end pt-6">
            <button type="submit" className="inline-flex h-11 items-center justify-center rounded-full bg-ink px-6 text-[12px] font-semibold text-white transition hover:bg-[#394038] focus:outline-none focus:ring-2 focus:ring-moss focus:ring-offset-2">
              Submit theme
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
