'use client';

import React from 'react';
import Link from 'next/link';
import { useVocab } from '../context/VocabContext';
import { DoodleSparkle } from './doodles/Doodles';

export default function StudioHeader() {
  const {
    theme,
    toggleTheme,
    lang,
    toggleLanguage,
    toolSearch,
    setToolSearch,
    resetToInitialState,
    setIsExportModalOpen,
    undo,
    redo,
    canUndo,
    canRedo,
    t
  } = useVocab();

  return (
    <header className="w-full bg-[var(--bg-surface)] border-[1.5px] border-[var(--border-default)] rounded-2xl px-4 py-2.5 shadow-[var(--card-shadow)] flex flex-wrap items-center justify-between gap-3 sticky top-3 z-40 transition-all">
      {/* Left: Brand Identity + Primary Studio/About Navigation */}
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative flex-shrink-0">
            <img
              src="/icon.svg"
              alt="MoovyEng Logo"
              className="w-10 h-10 object-contain transition-transform duration-200 group-hover:-rotate-3"
            />
            <DoodleSparkle
              className="w-3.5 h-3.5 absolute -top-1 -right-1"
              color="var(--brand-orange)"
              secondaryColor="var(--brand-yellow)"
            />
          </div>
          <div>
            <h2 className="editorial-display text-xl text-[var(--text-primary)] leading-none">
              MoovyEng
            </h2>
            <p className="text-[10px] text-[var(--text-muted)] font-medium mt-0.5 tracking-wide" id="brand-tagline">
              {lang === 'th' ? 'CINEMA VOCAB STUDIO' : 'CINEMA VOCAB STUDIO'}
            </p>
          </div>
        </Link>

        {/* Studio / About Pill Navigation */}
        <nav className="hidden xl:flex items-center gap-1.5 pl-2 border-l border-[var(--border-subtle)]" aria-label="Studio Navigation">
          <span className="px-3 py-1 rounded-full bg-[var(--brand-orange)] text-white text-xs font-semibold flex items-center gap-1.5 border border-[#0A0A0A] shadow-[1.5px_1.5px_0px_#0A0A0A]">
            <i className="fa-solid fa-clapperboard text-[10px]" />
            <span>{lang === 'th' ? 'สตูดิโอ' : 'Studio'}</span>
          </span>
          <Link
            href="/about"
            className="px-3 py-1 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] text-xs font-medium flex items-center gap-1.5 transition"
          >
            <i className="fa-solid fa-circle-info text-[11px]" />
            <span>{lang === 'th' ? 'เกี่ยวกับ' : 'About'}</span>
          </Link>
        </nav>
      </div>

      {/* Right: Language, Theme, Search, Utility & Primary Orange Export */}
      <div className="flex items-center gap-1.5 flex-1 min-w-0 justify-end">
        {/* Language Switcher (EN / TH) */}
        <button
          type="button"
          onClick={toggleLanguage}
          id="btn-lang-toggle"
          className="px-2.5 h-8 rounded-full bg-[var(--bg-surface-subtle)] hover:bg-[var(--brand-yellow)] text-[var(--text-primary)] hover:text-[#0A0A0A] text-xs font-bold border border-[var(--border-default)] transition t-btn-press flex-shrink-0"
          title={lang === 'th' ? 'สลับเป็นภาษาอังกฤษ (Switch to English)' : 'สลับเป็นภาษาไทย (Switch to Thai)'}
        >
          <span id="lang-badge-text">{lang.toUpperCase()}</span>
        </button>

        {/* Theme Switcher (Dark / Light) */}
        <button
          type="button"
          onClick={toggleTheme}
          id="btn-theme-toggle"
          className="w-8 h-8 rounded-full bg-[var(--bg-surface-subtle)] hover:bg-[var(--brand-ink)] text-[var(--text-primary)] hover:text-white dark:hover:bg-[var(--brand-yellow)] dark:hover:text-[#0A0A0A] border border-[var(--border-default)] transition flex items-center justify-center t-btn-press flex-shrink-0"
          title={lang === 'th' ? (theme === 'dark' ? 'เปิดโหมดสว่าง' : 'เปิดโหมดมืด') : (theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode')}
        >
          <i
            id="theme-toggle-icon"
            className={`fa-solid ${theme === 'dark' ? 'fa-sun text-[var(--brand-yellow)]' : 'fa-moon'} text-xs`}
          />
        </button>

        {/* Search Bar */}
        <div className="relative flex-1 max-w-[220px] min-w-[110px]">
          <i className="fa-solid fa-magnifying-glass text-[11px] text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            id="desktop-tool-search"
            value={toolSearch}
            onChange={(e) => setToolSearch(e.target.value)}
            placeholder={t.searchToolsPlaceholder}
            className="w-full bg-[var(--bg-surface-subtle)] border border-[var(--border-default)] rounded-full pl-8 pr-3 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:bg-[var(--bg-surface)] focus:border-[var(--border-strong)] focus:outline-none transition"
          />
        </div>

        {/* About Icon Link (visible when xl nav pill is hidden) */}
        <a
          href="/about"
          className="xl:hidden w-8 h-8 rounded-full bg-[var(--bg-surface-subtle)] hover:bg-[var(--brand-pink)] text-[var(--text-primary)] hover:text-[#0A0A0A] border border-[var(--border-default)] transition flex items-center justify-center flex-shrink-0 t-btn-press"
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
          className={`w-8 h-8 rounded-full border transition flex items-center justify-center flex-shrink-0 ${
            canUndo
              ? 'bg-[var(--bg-surface-subtle)] text-[var(--text-primary)] border-[var(--border-default)] hover:border-[var(--border-strong)] t-btn-press'
              : 'bg-[var(--bg-surface-muted)] text-[var(--text-muted)] border-transparent opacity-40 cursor-not-allowed'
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
          className={`w-8 h-8 rounded-full border transition flex items-center justify-center flex-shrink-0 ${
            canRedo
              ? 'bg-[var(--bg-surface-subtle)] text-[var(--text-primary)] border-[var(--border-default)] hover:border-[var(--border-strong)] t-btn-press'
              : 'bg-[var(--bg-surface-muted)] text-[var(--text-muted)] border-transparent opacity-40 cursor-not-allowed'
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
          className="w-8 h-8 rounded-full bg-[var(--bg-surface-subtle)] hover:bg-[var(--brand-orange)]/10 text-[var(--text-secondary)] hover:text-[var(--brand-orange)] border border-[var(--border-default)] hover:border-[var(--brand-orange)] transition flex items-center justify-center flex-shrink-0 t-btn-press"
          title={lang === 'th' ? 'ล้างข้อมูลทั้งหมด (Clear / Reset All)' : 'Reset All Data'}
          aria-label="Clear All Data"
        >
          <i className="fa-solid fa-trash-can text-xs" />
        </button>

        {/* Primary Export Button — Vibrant Orange (#F44E2B) */}
        <button
          type="button"
          id="btn-export-studio"
          onClick={() => setIsExportModalOpen(true)}
          className="btn-ink-outline h-8 px-3.5 bg-[var(--brand-orange)] hover:bg-[var(--action-primary-hover)] text-white rounded-full text-xs font-bold flex items-center justify-center gap-1.5 flex-shrink-0"
          title={lang === 'th' ? 'ส่งออกวิดีโอ (Export MP4)' : 'Export Video (MP4)'}
          aria-label="Export"
        >
          <i className="fa-solid fa-cloud-arrow-down text-xs" />
          <span className="hidden 2xl:inline">{lang === 'th' ? 'ส่งออก' : 'Export'}</span>
        </button>
      </div>
    </header>
  );
}
