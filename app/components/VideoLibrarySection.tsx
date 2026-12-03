'use client';

import React, { useEffect, useRef, useState } from 'react';
import { VideoModal } from './VideoModal';

type LangCode = 'en' | 'hi';

interface LanguageOption {
  code: LangCode;
  label: string;
}

const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'हिंदी (Hindi)' },
];

interface VideoEntry {
  id: string;
  title: string;
  duration: string;
}

interface VideoGroup {
  section: string;
  en: VideoEntry;
  hi?: VideoEntry;
}

const VIDEO_LIBRARY: VideoGroup[] = [
  {
    section: 'Onboarding',
    en: { id: 'TcK4ZOxaDyk', title: 'Become a Cred2Tech Sourcing Partner: Registration to First Login', duration: '2:31' },
    hi: { id: 'qTgEe84Z5ho', title: 'Cred2Tech का Sourcing Partner कैसे बनें — रजिस्ट्रेशन से लॉगिन तक', duration: '2:58' },
  },
  {
    section: 'Quick Overview',
    en: { id: '3kmDuFSyaEM', title: 'Cred2Tech: One Loan Case, Start to Disbursal', duration: '1:18' },
    hi: { id: 'bj5e5QpmRCQ', title: 'Cred2Tech: एक लोन केस, शुरू से Disbursal तक', duration: '1:23' },
  },
  {
    section: 'Self-Employed Journey, Through a Sourcing Partner',
    en: { id: 'jArb2TSHPzc', title: 'MSME Loan Journey Through a Sourcing Partner on the Cred2Tech Platform', duration: '6:34' },
    hi: { id: 'CPFESnzpQIE', title: 'Cred2Tech प्लेटफॉर्म पर सोर्सिंग पार्टनर के माध्यम से MSME लोन की प्रक्रिया', duration: '7:31' },
  },
  {
    section: 'Salaried Journey, Through a Sourcing Partner',
    en: { id: '7TdVctASGdc', title: 'Salaried Loan Journey Through a Sourcing Partner on the Cred2Tech Platform', duration: '5:00' },
    hi: { id: 'oVTlHs2P4t0', title: 'Cred2Tech पर सोर्सिंग पार्टनर के माध्यम से सैलरीड लोन प्रक्रिया', duration: '6:11' },
  },
  {
    section: 'Virtual Workspace',
    en: { id: 'BYADQeKFvqE', title: 'Cred2Tech Virtual Workspace | Complete Platform Overview & Walkthrough', duration: '9:22' },
    hi: { id: 'B_ErJXC-rMs', title: 'Cred2Tech वर्चुअल वर्कस्पेस | संपूर्ण प्लेटफॉर्म परिचय एवं विस्तृत जानकारी', duration: '11:13' },
  },
  {
    section: 'Direct MSME Journey',
    en: { id: '8u44URmKhtc', title: "MSME Loan Journey: Choose Your Lender & Apply Through Cred2Tech's Onboarded Sourcing Partners", duration: '6:32' },
    hi: { id: 'Uqf2J1Bx0E4', title: 'MSME लोन यात्रा: खुद चुनें अपना लेंडर और Cred2Tech से जुड़े सोर्सिंग पार्टनर्स की मदद से करें आवेदन', duration: '7:48' },
  },
];

function PlayGlyph() {
  return (
    <svg className="w-4 h-4 ml-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <polygon points="5 3 19 12 5 21 5 3" />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9.5 6 6 6-6" />
    </svg>
  );
}

function LanguageDropdown({ value, onChange }: { value: LangCode; onChange: (code: LangCode) => void }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const selected = LANGUAGE_OPTIONS.find((o) => o.code === value) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="inline-flex items-center gap-2.5 rounded-full border border-[var(--outline)] bg-[var(--surface)] text-[var(--on-surface)] text-sm font-bold pl-4 pr-3.5 py-2.5 transition-colors hover:border-[var(--on-surface)]/40 focus:outline-none focus:ring-2 focus:ring-[var(--on-surface)]"
      >
        {selected.label}
        <span className={`text-[var(--on-muted)] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          <ChevronDown />
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute right-0 z-20 mt-2 w-44 overflow-hidden rounded-xl border border-[var(--outline)] bg-[var(--surface)] shadow-[0_18px_40px_rgba(11,33,71,0.18)]"
        >
          {LANGUAGE_OPTIONS.map((opt) => (
            <li key={opt.code} role="option" aria-selected={opt.code === value}>
              <button
                type="button"
                onClick={() => {
                  onChange(opt.code);
                  setOpen(false);
                }}
                className={`w-full px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                  opt.code === value
                    ? 'bg-[var(--on-surface)] text-[var(--bg)]'
                    : 'text-[var(--on-surface)] hover:bg-[var(--bg)]'
                }`}
              >
                {opt.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function VideoLibrarySection() {
  const [lang, setLang] = useState<LangCode>('en');
  const [active, setActive] = useState<VideoEntry | null>(null);

  return (
    <section
      id="video-library"
      className="py-12 sm:py-16 lg:py-20 bg-[var(--bg)] border-b border-[var(--outline)] relative overflow-hidden transition-colors duration-500"
    >
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(var(--on-surface) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
        aria-hidden="true"
      />

      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 sm:mb-14 text-center sm:text-left">
          <div className="mx-auto sm:mx-0">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--on-surface)]/5 border border-[var(--outline)] text-[var(--on-surface)] font-(family-name:--font-jb-mono) text-xs font-bold tracking-[0.18em] uppercase">
              Video Library
            </span>
            <h2 className="mt-4 font-(family-name:--font-outfit) text-[1.9rem] sm:text-[2.3rem] font-bold text-[var(--on-surface)] tracking-tight">
              EXPLORE MORE WALKTHROUGHS
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[var(--on-muted)] max-w-xl mx-auto sm:mx-0">
              Real walkthroughs of every journey on the platform, in English or Hindi.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 mx-auto sm:mx-0 shrink-0">
            <span className="text-xs font-bold uppercase tracking-wide text-[var(--on-muted)]">Language</span>
            <LanguageDropdown value={lang} onChange={setLang} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {VIDEO_LIBRARY.map((group) => {
            const entry = lang === 'hi' && group.hi ? group.hi : group.en;
            const isFallback = lang === 'hi' && !group.hi;

            return (
              <button
                key={group.section}
                type="button"
                onClick={() => setActive(entry)}
                aria-label={`Play video: ${entry.title}`}
                className="group text-left rounded-2xl border border-[var(--outline)] bg-[var(--surface)] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[var(--on-surface)]/30 hover:shadow-[0_20px_50px_rgba(11,33,71,0.12)] focus:outline-none focus:ring-2 focus:ring-[var(--on-surface)]"
              >
                <div className="relative aspect-video overflow-hidden bg-black">
                  <img
                    src={`https://img.youtube.com/vi/${entry.id}/mqdefault.jpg`}
                    alt={entry.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-11 h-11 rounded-full bg-white/95 text-slate-900 flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:scale-110">
                      <PlayGlyph />
                    </div>
                  </div>
                  <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded-md bg-black/80 text-white text-[11px] font-bold">
                    {entry.duration}
                  </span>
                </div>

                <div className="p-4 sm:p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wide text-[var(--on-surface)]">
                    {group.section}
                    {isFallback && <span className="text-[var(--on-muted)]"> &middot; English only</span>}
                  </p>
                  <p className="mt-1.5 text-sm sm:text-[15px] font-semibold text-[var(--on-surface)] leading-snug line-clamp-2">
                    {entry.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <VideoModal
        isOpen={!!active}
        onClose={() => setActive(null)}
        videoId={active?.id ?? ''}
        title={active?.title ?? ''}
      />
    </section>
  );
}
