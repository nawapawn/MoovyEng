'use client';

import React from 'react';
import { useVocab } from '../context/VocabContext';

export default function StudioHeader() {
  const {
    theme,
    toggleTheme,
    lang,
    toggleLanguage,
    toolSearch,
    setToolSearch,
    jumpToToolSection,
    toggleAllToolSections,
    resetToInitialState,
    setIsExportModalOpen,
    undo,
    redo,
    canUndo,
    canRedo,
    t
  } = useVocab();

  return (
    <header className="w-full bg-white/90 dark:bg-[#2B2B2B]/95 backdrop-blur-md border border-[#90C9CB]/50 dark:border-[#90C9CB]/25 rounded-2xl px-4 py-3 shadow-[0_4px_20px_rgba(55,55,55,0.08)] flex flex-wrap items-center justify-between gap-3 sticky top-3 z-40 transition-all">
      <div className="flex items-center gap-3">
        {/* Frameless Enlarged Brand Logo */}
        <img src="/icon.svg" alt="MoovyEng Logo" className="w-11 h-11 object-contain drop-shadow-sm flex-shrink-0" />
        <div>
          <h2 className="editorial-display text-2xl text-[#373737] dark:text-[#EAF8F9] leading-none">
            MoovyEng
          </h2>
          <p className="text-[10px] text-[#5A6B6C] dark:text-[#90C9CB] mt-0.5" id="brand-tagline">
            {lang === 'th' ? 'สตูดิโอคำศัพท์ AI & คลิปหนัง • MoovyEng' : 'AI Vocab & Movie Studio • MoovyEng'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-1 min-w-0 justify-end">
        {/* Language Switcher (EN / TH) */}
        <button
          type="button"
          onClick={toggleLanguage}
          id="btn-lang-toggle"
          className="px-2.5 py-1 rounded-full bg-[#EAF8F9] dark:bg-[#373737] text-[#373737] dark:text-[#EAF8F9] text-xs font-semibold border border-[#90C9CB] dark:border-[#90C9CB]/40 hover:border-[#D9282D] transition t-btn-press flex-shrink-0"
          title={lang === 'th' ? 'สลับเป็นภาษาอังกฤษ (Switch to English)' : 'สลับเป็นภาษาไทย (Switch to Thai)'}
        >
          <span id="lang-badge-text">{lang.toUpperCase()}</span>
        </button>

        {/* Theme Switcher (Dark / Light) */}
        <button
          type="button"
          onClick={toggleTheme}
          id="btn-theme-toggle"
          className="w-9 h-9 rounded-full bg-[#EAF8F9] dark:bg-[#373737] text-[#373737] dark:text-[#90C9CB] border border-[#90C9CB] dark:border-[#90C9CB]/40 hover:border-[#D9282D] transition flex items-center justify-center t-btn-press flex-shrink-0"
          title={lang === 'th' ? (theme === 'dark' ? 'เปิดโหมดสว่าง' : 'เปิดโหมดมืด') : (theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode')}
        >
          <i
            id="theme-toggle-icon"
            className={`fa-solid ${theme === 'dark' ? 'fa-sun text-[#90C9CB]' : 'fa-moon text-[#373737]'} text-xs`}
          />
        </button>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-[240px] min-w-[110px]">
          <i className="fa-solid fa-magnifying-glass text-[11px] text-[#5A6B6C] dark:text-[#90C9CB] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            id="desktop-tool-search"
            value={toolSearch}
            onChange={(e) => setToolSearch(e.target.value)}
            placeholder={t.searchToolsPlaceholder}
            className="w-full bg-[#EAF8F9]/60 dark:bg-[#373737] border border-[#90C9CB]/70 dark:border-[#90C9CB]/35 rounded-full pl-8 pr-4 py-1.5 text-xs text-[#373737] dark:text-[#EAF8F9] focus:border-[#D9282D] focus:outline-none transition"
          />
        </div>

        {/* Link to Personal Website / About Page */}
        <a
          href="/about"
          className="w-9 h-9 rounded-full bg-[#EAF8F9] dark:bg-[#373737] hover:bg-[#90C9CB]/30 dark:hover:bg-[#474747] text-[#373737] dark:text-[#EAF8F9] border border-[#90C9CB] dark:border-[#90C9CB]/40 transition flex items-center justify-center flex-shrink-0 t-btn-press"
          title={lang === 'th' ? 'เกี่ยวกับ MoovyEng & คู่มือการใช้งาน' : 'About MoovyEng & User Guide'}
          aria-label="About"
        >
          <i className="fa-solid fa-circle-info text-xs" />
        </a>

        {/* Undo Button */}
        <button
          type="button"
          onClick={undo}
          disabled={!canUndo}
          id="btn-desktop-undo"
          className={`w-9 h-9 rounded-full border transition flex items-center justify-center flex-shrink-0 ${
            canUndo
              ? 'bg-[#EAF8F9] dark:bg-[#373737] text-[#373737] dark:text-[#EAF8F9] border-[#90C9CB] dark:border-[#90C9CB]/40 hover:bg-[#90C9CB]/30 t-btn-press'
              : 'bg-[#EAF8F9]/50 dark:bg-[#2B2B2B] text-[#90C9CB] dark:text-[#555555] border-transparent opacity-40 cursor-not-allowed'
          }`}
          title={t.undoBtn || 'Undo (Ctrl+Z)'}
          aria-label="Undo"
        >
          <i className="fa-solid fa-rotate-left text-xs" />
        </button>

        {/* Redo Button */}
        <button
          type="button"
          onClick={redo}
          disabled={!canRedo}
          id="btn-desktop-redo"
          className={`w-9 h-9 rounded-full border transition flex items-center justify-center flex-shrink-0 ${
            canRedo
              ? 'bg-[#EAF8F9] dark:bg-[#373737] text-[#373737] dark:text-[#EAF8F9] border-[#90C9CB] dark:border-[#90C9CB]/40 hover:bg-[#90C9CB]/30 t-btn-press'
              : 'bg-[#EAF8F9]/50 dark:bg-[#2B2B2B] text-[#90C9CB] dark:text-[#555555] border-transparent opacity-40 cursor-not-allowed'
          }`}
          title={t.redoBtn || 'Redo (Ctrl+Y)'}
          aria-label="Redo"
        >
          <i className="fa-solid fa-rotate-right text-xs" />
        </button>

        {/* Reset / Clear All Data (Trash Can) */}
        <button
          type="button"
          id="btn-trash-reset"
          onClick={resetToInitialState}
          className="w-9 h-9 rounded-full bg-[#EAF8F9] dark:bg-[#373737] hover:bg-[#D9282D]/15 dark:hover:bg-[#D9282D]/25 text-[#5A6B6C] hover:text-[#D9282D] dark:text-[#90C9CB] dark:hover:text-[#D9282D] border border-[#90C9CB] dark:border-[#90C9CB]/40 transition flex items-center justify-center flex-shrink-0 t-btn-press"
          title={lang === 'th' ? 'ล้างข้อมูลทั้งหมด (Clear / Reset All)' : 'Reset All Data'}
          aria-label="Clear All Data"
        >
          <i className="fa-solid fa-trash-can text-xs" />
        </button>

        {/* Export Button */}
        <button
          type="button"
          id="btn-export-studio"
          onClick={() => setIsExportModalOpen(true)}
          className="w-9 h-9 bg-[#D9282D] hover:bg-[#b81f24] text-white rounded-full shadow-xs transition flex items-center justify-center flex-shrink-0 t-btn-press"
          title={lang === 'th' ? 'ส่งออกวิดีโอ (Export MP4)' : 'Export Video (MP4)'}
          aria-label="Export"
        >
          <i className="fa-solid fa-cloud-arrow-down text-xs" />
        </button>
      </div>
    </header>
  );
}
