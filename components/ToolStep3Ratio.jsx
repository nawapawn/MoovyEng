'use client';

import React, { useState } from 'react';
import { useVocab } from '../context/VocabContext';
import { RATIO_META, normalizeThumbUrl } from '../lib/utils';
import CanvaColorPicker from './CanvaColorPicker';
import { DoodleStar } from './doodles/Doodles';

export default function ToolStep3Ratio() {
  const {
    clipAspectRatio,
    setClipAspectRatio,
    bgColor,
    setBgColor,
    activeClipSequence,
    reorderClip,
    removeClip,
    playAllClipsWithPython,
    collapsedSections,
    toggleToolCard,
    lang,
    resetElementPositions,
    cleanCache,
    showCustomDialog,
    t
  } = useVocab();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [showBgColorPicker, setShowBgColorPicker] = useState(false);
  const isCollapsed = Boolean(collapsedSections['tool-sec-ratio']);
  const meta = RATIO_META[clipAspectRatio] || RATIO_META['9:16'];

  const handleRatioSelect = (ratio) => {
    setClipAspectRatio(ratio);
    setIsDropdownOpen(false);
  };

  const handleResetBgColor = () => {
    setBgColor('#ffffff');
  };

  return (
    <section
      id="tool-sec-ratio"
      data-tool-keywords="3 aspect ratio queue size tiktok reels shorts youtube สัดส่วน ขนาด คิวคลิป"
      className={`tool-section-card card-magical relative z-20 w-full max-w-full min-w-0 rounded-2xl p-4 ${
        isCollapsed ? 'is-collapsed' : ''
      }`}
    >
      <div
        className="tool-card-header flex items-center justify-between mb-3 pb-2.5 border-b border-[var(--border-subtle)] cursor-pointer select-none"
        onClick={() => toggleToolCard('tool-sec-ratio')}
      >
        <div className="flex items-center space-x-2.5 text-[var(--text-primary)] font-bold text-sm">
          <span className="w-6 h-6 rounded-lg bg-[var(--brand-yellow)] text-[#0A0A0A] border border-[#0A0A0A] shadow-[1.5px_1.5px_0px_#0A0A0A] flex items-center justify-center text-[11px] font-mono font-bold">
            3
          </span>
          <span>{lang === 'th' ? '3. สัดส่วนภาพ & คิวคลิป' : '3. Aspect Ratio & Queue'}</span>
          <DoodleStar className="w-4 h-4 hidden sm:block" fill="var(--brand-yellow)" />
        </div>
        <div className="flex items-center gap-2">
          <span
            id="selected-badge"
            className="text-[10px] px-2.5 py-0.5 rounded-full bg-[var(--brand-yellow)]/30 border border-[var(--brand-yellow)]/60 text-[var(--text-primary)] font-bold"
          >
            {activeClipSequence.length} {lang === 'th' ? 'คลิป' : 'clips'}
          </span>
          <button
            type="button"
            className="w-6 h-6 rounded-full hover:bg-[var(--bg-surface-muted)] text-[var(--text-muted)] hover:text-[var(--text-primary)] flex items-center justify-center transition"
            title={lang === 'th' ? 'ย่อ / ขยาย' : 'Collapse / Expand'}
          >
            <i className="fa-solid fa-chevron-down text-[10px] tool-collapse-chevron" />
          </button>
        </div>
      </div>

      <div className="tool-card-body">
        <div className="tool-card-inner space-y-3 w-full max-w-full min-w-0">
          {/* Aspect Ratio Dropdown Selector */}
          <div className="w-full min-w-0">
            <div className="relative w-full min-w-0" id="aspect-ratio-dropdown-wrap">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsDropdownOpen(!isDropdownOpen);
                }}
                id="btn-ratio-dropdown"
                className="w-full max-w-full min-w-0 px-3 py-2 rounded-xl border border-[var(--input-border)] hover:border-[var(--border-strong)] bg-[var(--bg-surface-subtle)] hover:bg-[var(--bg-surface)] transition flex items-center justify-between gap-2"
              >
                <div className="flex items-center gap-2.5 min-w-0 flex-1">
                  <div
                    id="current-ratio-brown-box"
                    className={`${meta.boxClass} rounded-[5px] bg-[var(--brand-ink)] dark:bg-[#EFEFEF] text-white dark:text-[#0A0A0A] flex items-center justify-center text-[10px] font-bold tracking-tight transition-all flex-shrink-0`}
                  >
                    {clipAspectRatio}
                  </div>
                  <span id="current-ratio-label-text" className="text-xs font-semibold text-[var(--text-primary)] truncate">
                    {meta.text}
                  </span>
                </div>
                <i
                  id="ratio-dropdown-chevron"
                  className={`fa-solid fa-chevron-down text-[10px] text-[var(--text-muted)] transition-transform ${
                    isDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Dropdown Menu with ONLY 9:16 and 16:9 */}
              {isDropdownOpen && (
                <div
                  id="aspect-ratio-dropdown-menu"
                  className="absolute left-0 right-0 mt-1.5 p-2 bg-[var(--bg-surface)] rounded-xl border-[1.5px] border-[var(--border-strong)] shadow-[3px_3px_0px_rgba(10,10,10,0.14)] z-40 grid grid-cols-2 gap-2 place-items-center"
                >
                  <button
                    type="button"
                    onClick={() => handleRatioSelect('9:16')}
                    data-ratio="9:16"
                    className="w-full ratio-opt-btn flex items-center justify-center p-2 rounded-lg hover:bg-[var(--bg-surface-muted)] transition"
                  >
                    <div className="flex items-center gap-2">
                      <div className={`ratio-brown-shape w-6 h-10 rounded-[5px] bg-[var(--brand-ink)] dark:bg-[#EFEFEF] text-white dark:text-[#0A0A0A] flex items-center justify-center text-[10px] font-bold ${
                        clipAspectRatio === '9:16' ? 'ring-2 ring-[var(--brand-orange)] ring-offset-2' : ''
                      }`}>
                        9:16
                      </div>
                      <span className="text-xs font-semibold text-[var(--text-primary)]">TikTok / Reels</span>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRatioSelect('16:9')}
                    data-ratio="16:9"
                    className="w-full ratio-opt-btn flex items-center justify-center p-2 rounded-lg hover:bg-[var(--bg-surface-muted)] transition"
                  >
                    <div className="flex items-center gap-2">
                      <div className={`ratio-brown-shape w-12 h-7 rounded-[5px] bg-[var(--brand-ink)] dark:bg-[#EFEFEF] text-white dark:text-[#0A0A0A] flex items-center justify-center text-[10px] font-bold ${
                        clipAspectRatio === '16:9' ? 'ring-2 ring-[var(--brand-orange)] ring-offset-2' : ''
                      }`}>
                        16:9
                      </div>
                      <span className="text-xs font-semibold text-[var(--text-primary)]">YouTube / X</span>
                    </div>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Studio Color Laboratory Background Selector */}
          <div className="pt-2.5 border-t border-[var(--border-subtle)] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold text-[var(--text-primary)]" id="bg-color-heading">
                {lang === 'th' ? 'สีพื้นหลัง (Background Color)' : 'Background Color'}
              </span>
              <button
                type="button"
                onClick={handleResetBgColor}
                className="text-[10px] text-[var(--text-muted)] hover:text-[var(--brand-orange)] font-medium transition"
              >
                {lang === 'th' ? 'รีเซ็ตเป็นสีขาว' : 'Reset White'}
              </button>
            </div>

            {/* Studio Color Box Trigger */}
            <div className="w-full">
              <button
                type="button"
                id="btn-bg-color-picker-trigger"
                onClick={() => setShowBgColorPicker(!showBgColorPicker)}
                className="w-full flex items-center justify-between p-2.5 bg-[var(--input-bg)] border border-[var(--input-border)] rounded-xl hover:border-[var(--border-strong)] transition-colors group text-left cursor-pointer"
                aria-label={lang === 'th' ? 'เลือกสีพื้นหลัง' : 'Background Color Picker'}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-7 h-7 rounded-lg border border-[var(--border-default)] flex-shrink-0 transition-colors duration-200"
                    style={{ backgroundColor: bgColor || '#FFFFFF' }}
                  />
                  <div className="flex flex-col">
                    <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase tracking-widest leading-none mb-1">
                      HEX CODE
                    </span>
                    <span
                      id="bg-color-hex"
                      className="text-xs font-mono font-bold text-[var(--text-primary)] uppercase tracking-wider"
                    >
                      {bgColor}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono tracking-wider uppercase text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition">
                    {showBgColorPicker ? (lang === 'th' ? 'ปิดถาดสี' : 'CLOSE') : (lang === 'th' ? 'เลือกสี' : 'PICK COLOR')}
                  </span>
                  <i className={`fa-solid ${showBgColorPicker ? 'fa-chevron-up' : 'fa-chevron-down'} text-[10px] text-[var(--text-muted)]`} />
                </div>
              </button>

              {/* Studio Color Laboratory Embedded Picker */}
              {showBgColorPicker && (
                <div className="mt-3 p-1 animate-in fade-in-50 zoom-in-98 duration-150">
                  <CanvaColorPicker
                    activeColor={bgColor}
                    onColorChange={(newColor) => setBgColor(newColor || '#ffffff')}
                    activeTargetLabel={lang === 'th' ? 'พื้นหลัง' : 'BACKGROUND'}
                    onClose={() => setShowBgColorPicker(false)}
                    lang={lang}
                  />
                </div>
              )}
            </div>
          </div>

          {/* Interactive Free Drag Layout & Guides Control */}
          <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-primary)]">
              <i className="fa-solid fa-arrows-up-down-left-right text-[var(--brand-blue)] text-[10px]" />
              <span>{lang === 'th' ? 'เลื่อนขยับอิสระในพรีวิว' : 'Free Drag & Guides'}</span>
            </div>
            <button
              type="button"
              onClick={resetElementPositions}
              className="text-[10px] px-2.5 py-1 rounded-lg bg-[var(--bg-surface-subtle)] border border-[var(--border-default)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition flex items-center gap-1 t-btn-press"
              title={lang === 'th' ? 'รีเซ็ตตำแหน่งทั้งหมดเป็นค่าเริ่มต้น' : 'Reset all element positions to default'}
            >
              <i className="fa-solid fa-rotate-left text-[9px]" />
              <span>{lang === 'th' ? 'รีเซ็ตตำแหน่ง' : 'Reset Positions'}</span>
            </button>
          </div>

          {/* Selected Clips Sequence & Python Play Queue Controls */}
          <div className="pt-2.5 border-t border-[var(--border-subtle)]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
                {lang === 'th' ? 'คิวคลิปเล่นต่อเนื่อง' : 'Play Queue'}
              </span>
              <button
                type="button"
                onClick={playAllClipsWithPython}
                className="w-7 h-7 bg-[var(--brand-orange)] hover:bg-[var(--action-primary-hover)] text-white border border-[#0A0A0A] shadow-[1.5px_1.5px_0px_#0A0A0A] rounded-full transition flex items-center justify-center t-btn-press"
                title={lang === 'th' ? 'เล่นคิวคลิปทั้งหมด' : 'Play Queue'}
                aria-label={lang === 'th' ? 'เล่นคิวคลิปทั้งหมด' : 'Play Queue'}
              >
                <i className="fa-solid fa-play text-[9px] ml-0.5" />
              </button>
            </div>
            <div id="sequence-list" className="space-y-1.5 w-full min-w-0">
              {activeClipSequence.length === 0 ? (
                <div className="text-center py-2.5 text-xs text-[var(--text-muted)] bg-[var(--bg-surface-subtle)] rounded-xl border border-dashed border-[var(--border-default)]">
                  {lang === 'th' ? 'ยังไม่มีคลิปในคิว' : 'No clips in queue'}
                </div>
              ) : (
                activeClipSequence.map((clip, index) => {
                  const thumb = normalizeThumbUrl(clip.thumb, clip.slug);
                  return (
                    <div
                      key={`${clip.id}-${index}`}
                      className="w-full min-w-0 flex items-center justify-between p-1.5 bg-[var(--bg-surface-subtle)] border border-[var(--border-subtle)] hover:border-[var(--border-default)] rounded-xl gap-2 transition"
                    >
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <span className="w-5 h-5 rounded-md bg-[var(--brand-ink)] dark:bg-[#EFEFEF] text-white dark:text-[#0A0A0A] flex items-center justify-center text-[10px] font-mono font-bold flex-shrink-0">
                          {index + 1}
                        </span>
                        {thumb && (
                          <img
                            src={thumb}
                            alt=""
                            className="w-10 h-7 rounded-md object-cover border border-[var(--border-subtle)] flex-shrink-0"
                          />
                        )}
                        <div className="flex items-center gap-1.5 min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[var(--text-primary)] truncate flex-1 min-w-0" title={clip.title}>
                            {clip.title}
                          </p>
                          {clip.duration && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)] font-mono font-semibold flex-shrink-0 flex items-center gap-0.5">
                              <i className="fa-regular fa-clock text-[8px]" />
                              {clip.duration}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center space-x-1 flex-shrink-0">
                        <button
                          type="button"
                          onClick={() => reorderClip(index, -1)}
                          disabled={index === 0}
                          className="w-6 h-6 rounded-full hover:bg-[var(--bg-surface)] flex items-center justify-center text-[var(--text-secondary)] disabled:opacity-20 flex-shrink-0"
                          title={lang === 'th' ? 'เลื่อนขึ้น' : 'Move Up'}
                        >
                          <i className="fa-solid fa-arrow-up text-[10px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => reorderClip(index, 1)}
                          disabled={index === activeClipSequence.length - 1}
                          className="w-6 h-6 rounded-full hover:bg-[var(--bg-surface)] flex items-center justify-center text-[var(--text-secondary)] disabled:opacity-20 flex-shrink-0"
                          title={lang === 'th' ? 'เลื่อนลง' : 'Move Down'}
                        >
                          <i className="fa-solid fa-arrow-down text-[10px]" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeClip(index)}
                          className="w-6 h-6 rounded-full hover:bg-[var(--brand-orange)]/10 text-[var(--brand-orange)] flex items-center justify-center flex-shrink-0"
                          title={lang === 'th' ? 'ลบออกจากคิว' : 'Remove'}
                        >
                          <i className="fa-solid fa-trash-can text-[10px]" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Storage Cache Management Action */}
          <div className="pt-2.5 border-t border-[var(--border-subtle)] flex items-center justify-between">
            <span className="text-[10px] text-[var(--text-muted)] flex items-center gap-1.5 font-medium">
              <i className="fa-solid fa-hard-drive text-[9px]" />
              <span>{lang === 'th' ? 'พื้นที่จัดเก็บและแคชชั่วคราว' : 'Storage & Intermediate Cache'}</span>
            </span>
            <button
              type="button"
              onClick={() => {
                showCustomDialog({
                  title: t.cleanCacheConfirmTitle || 'Clean Cache',
                  message: t.cleanCacheConfirmMsg || 'Delete temporary intermediate files to free disk space?',
                  icon: 'fa-broom',
                  onConfirm: () => cleanCache()
                });
              }}
              className="px-2.5 py-1 rounded-lg bg-[var(--bg-surface-subtle)] hover:bg-[var(--brand-orange)]/10 text-[var(--brand-orange)] border border-[var(--border-default)] hover:border-[var(--brand-orange)] text-[10px] font-semibold transition flex items-center gap-1.5 t-btn-press"
              title={lang === 'th' ? 'ล้างไฟล์แคชชั่วคราวเพื่อคืนพื้นที่' : 'Clean Temporary Intermediate Cache'}
            >
              <i className="fa-solid fa-broom text-[9px]" />
              <span>{t.cleanCacheBtn || (lang === 'th' ? 'ล้างแคช' : 'Clean Cache')}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
