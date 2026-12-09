'use client';

import React from 'react';
import Link from 'next/link';
import ToolStep1AI from '../../components/ToolStep1AI';
import ToolStep2Vocab from '../../components/ToolStep2Vocab';
import ToolStep3Ratio from '../../components/ToolStep3Ratio';
import ToolStep4Social from '../../components/ToolStep4Social';
import MobileBottomNav from '../../components/MobileBottomNav';
import PhonePreview from '../../components/PhonePreview';
import { useVocab } from '../../context/VocabContext';

export default function MobileEditorPage() {
  const { toolSearch, setToolSearch, t, lang } = useVocab();

  return (
    <div className="w-full min-h-screen flex flex-col items-center pb-32 sm:pb-28 pt-0 sm:pt-4 px-3 sm:px-6 relative bg-[var(--bg-canvas)] editorial-dot-bg">
      {/* Top Sticky Header (Clean Playful Editorial Bar — Action buttons in bottom nav) */}
      <header className="w-full max-w-2xl sticky top-0 z-40 bg-[var(--bg-surface)] border-[1.5px] border-[var(--border-default)] rounded-b-2xl sm:rounded-2xl p-3 mb-4 shadow-[var(--card-shadow)] space-y-2.5 transition-all">
        <div className="flex items-center justify-between gap-3">
          {/* Back Button + Brand Logo & Title */}
          <div className="flex items-center space-x-2.5">
            <Link
              href="/"
              className="w-11 h-11 rounded-full bg-[var(--bg-surface-subtle)] border border-[var(--border-default)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-primary)] transition flex-shrink-0 t-btn-press"
              title={lang === 'th' ? 'กลับหน้าพรีวิว' : 'Back to Preview'}
              aria-label={lang === 'th' ? 'กลับหน้าพรีวิว' : 'Back to Preview'}
            >
              <i className="fa-solid fa-arrow-left text-xs" />
            </Link>

            {/* Frameless enlarged logo */}
            <img src="/icon.svg" alt="MoovyEng Logo" className="w-10 h-10 object-contain flex-shrink-0" />

            <div>
              <h1 className="editorial-display text-xl sm:text-2xl text-[var(--text-primary)] leading-none">
                MoovyEng
              </h1>
              <p className="text-[10px] text-[var(--text-muted)] font-medium mt-0.5 tracking-wide">CINEMA VOCAB STUDIO</p>
            </div>
          </div>

          <Link
            href="/about"
            className="px-3 py-1.5 rounded-full bg-[var(--bg-surface-subtle)] border border-[var(--border-default)] text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--brand-yellow)] hover:text-[#0A0A0A] transition"
          >
            {lang === 'th' ? 'เกี่ยวกับ' : 'About'}
          </Link>
        </div>

        {/* Mobile Tool Search Bar */}
        <div className="relative w-full">
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] text-xs" />
          <input
            type="text"
            id="mobile-tool-search"
            value={toolSearch}
            onChange={(e) => setToolSearch(e.target.value)}
            placeholder={t.searchToolsPlaceholder || 'Search tools (AI, Vocab, Ratio, Queue, Profile)...'}
            className="w-full bg-[var(--bg-surface-subtle)] border border-[var(--input-border)] rounded-full pl-8 pr-8 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:bg-[var(--bg-surface)] focus:border-[var(--input-focus)] focus:outline-none transition"
          />
          {toolSearch && (
            <button
              type="button"
              onClick={() => setToolSearch('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#a8a29e] hover:text-[#0c0a09] dark:hover:text-white text-xs"
              title={lang === 'th' ? 'ล้างการค้นหา' : 'Clear Search'}
            >
              <i className="fa-solid fa-xmark" />
            </button>
          )}
        </div>
      </header>

      {/* Main Container: 4 Modular Tool Steps */}
      <main className="w-full max-w-2xl relative z-10 space-y-4">
        <ToolStep1AI />
        <ToolStep2Vocab />
        <ToolStep3Ratio />
        <ToolStep4Social />
      </main>

      {/* Thumb-Friendly Floating Mobile Bottom Navigation Bar */}
      <MobileBottomNav />

      {/* Offscreen PhonePreview Canvas so ExportModal can capture #phone-container directly from /edit */}
      <div
        aria-hidden="true"
        className="fixed -left-[9999px] top-0 pointer-events-none opacity-0 overflow-hidden"
      >
        <PhonePreview isMobile />
      </div>
    </div>
  );
}
