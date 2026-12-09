'use client';

import React, { useState } from 'react';
import { useVocab } from '../context/VocabContext';
import { DoodleSparkle } from './doodles/Doodles';

export default function ToolStep4Social() {
  const {
    channel,
    setChannel,
    avatar,
    setAvatar,
    caption,
    setCaption,
    captionStyle,
    setCaptionStyle,
    collapsedSections,
    toggleToolCard,
    showToast,
    lang,
    setActiveFormatTarget,
    isRegenerating,
    regenerateCaption
  } = useVocab();

  const isCollapsed = Boolean(collapsedSections['tool-sec-social']);
  const [copied, setCopied] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      setAvatar(event.target.result);
      showToast(lang === 'th' ? 'อัปโหลดรูปโปรไฟล์เรียบร้อย' : 'Profile photo updated');
    };
    reader.readAsDataURL(file);
  };

  const handleClearAvatar = () => {
    setAvatar('');
    showToast(lang === 'th' ? 'ลบรูปโปรไฟล์แล้ว' : 'Removed profile photo');
  };

  const copyCaption = async () => {
    if (!caption) return;
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      showToast(lang === 'th' ? 'คัดลอกแคปชั่นคำศัพท์เรียบร้อยแล้ว!' : 'Caption copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      showToast('Copy failed');
    }
  };

  return (
    <section
      id="tool-sec-social"
      data-tool-keywords="4 profile avatar channel handle caption hashtag โปรไฟล์ ช่อง แคปชั่น"
      className={`tool-section-card card-magical relative z-10 rounded-2xl p-4 ${
        isCollapsed ? 'is-collapsed' : ''
      }`}
    >
      <div
        className="tool-card-header flex items-center justify-between mb-3 pb-2.5 border-b border-[var(--border-subtle)] cursor-pointer select-none"
        onClick={() => toggleToolCard('tool-sec-social')}
      >
        <div className="flex items-center space-x-2.5 text-[var(--text-primary)] font-bold text-sm">
          <span className="w-6 h-6 rounded-lg bg-[var(--brand-violet)] text-white border border-[#0A0A0A] shadow-[1.5px_1.5px_0px_#0A0A0A] flex items-center justify-center text-[11px] font-mono font-bold">
            4
          </span>
          <span>{lang === 'th' ? '4. โปรไฟล์ & แคปชั่น' : '4. Profile & Caption'}</span>
          <DoodleSparkle className="w-4 h-4 hidden sm:block" color="var(--brand-violet)" secondaryColor="var(--brand-pink)" />
        </div>
        <button
          type="button"
          className="w-6 h-6 rounded-full hover:bg-[var(--bg-surface-muted)] text-[var(--text-muted)] hover:text-[var(--text-primary)] flex items-center justify-center transition"
          title={lang === 'th' ? 'ย่อ / ขยาย' : 'Collapse / Expand'}
        >
          <i className="fa-solid fa-chevron-down text-[10px] tool-collapse-chevron" />
        </button>
      </div>

      <div className="tool-card-body">
        <div className="tool-card-inner space-y-2.5">
          {/* Profile Avatar Upload + URL */}
          <div className="flex items-center gap-2.5 py-1">
            <div className="w-10 h-10 rounded-full bg-[var(--brand-ink)] text-white flex items-center justify-center overflow-hidden border-[1.5px] border-[var(--border-strong)] flex-shrink-0">
              {avatar ? (
                <img id="editor-avatar-preview" src={avatar} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <i id="editor-avatar-icon" className="fa-solid fa-user text-xs" />
              )}
            </div>

            <div className="flex-1 min-w-0 flex items-center gap-1.5">
              <label
                className="w-8 h-8 bg-[var(--brand-ink)] dark:bg-[#EFEFEF] hover:bg-[var(--brand-orange)] text-white dark:text-[#0A0A0A] dark:hover:text-white rounded-full cursor-pointer transition inline-flex items-center justify-center flex-shrink-0 t-btn-press"
                title={lang === 'th' ? 'อัปโหลดรูปโปรไฟล์' : 'Upload Avatar'}
                aria-label={lang === 'th' ? 'อัปโหลดรูปโปรไฟล์' : 'Upload Avatar'}
              >
                <i className="fa-solid fa-upload text-xs" />
                <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
              </label>

              <input
                type="text"
                id="social-avatar-url"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                placeholder={lang === 'th' ? 'หรือใส่ลิงก์รูป URL...' : 'Avatar image URL...'}
                className="flex-1 min-w-0 bg-[var(--input-bg)] border border-[var(--input-border)] rounded-xl px-2.5 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--input-focus)] focus:outline-none"
              />

              {avatar && (
                <button
                  type="button"
                  onClick={handleClearAvatar}
                  className="w-8 h-8 rounded-full bg-[var(--bg-surface-subtle)] border border-[var(--border-default)] text-[var(--text-muted)] hover:text-[var(--brand-orange)] hover:border-[var(--brand-orange)] transition flex items-center justify-center flex-shrink-0"
                  title={lang === 'th' ? 'ลบรูปโปรไฟล์' : 'Remove Avatar'}
                  aria-label={lang === 'th' ? 'ลบรูปโปรไฟล์' : 'Remove Avatar'}
                >
                  <i className="fa-solid fa-trash-can text-xs" />
                </button>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[11px] font-medium text-[var(--text-secondary)]">
                {lang === 'th' ? 'ชื่อช่อง (@username)' : 'Channel (@username)'}
              </label>
              <button
                type="button"
                onClick={() => setActiveFormatTarget?.('channel')}
                className="text-[10px] text-[var(--brand-blue)] dark:text-[var(--brand-pink)] font-bold flex items-center gap-1 hover:underline"
                title={lang === 'th' ? 'จัดรูปแบบสไตล์ชื่อช่อง' : 'Format Channel Style'}
              >
                <i className="fa-solid fa-font text-[9px]" />
                <span>{lang === 'th' ? 'Aa สไตล์' : 'Aa Style'}</span>
              </button>
            </div>
            <input
              type="text"
              id="social-handle"
              value={channel}
              onFocus={() => setActiveFormatTarget?.('channel')}
              onChange={(e) => setChannel(e.target.value)}
              placeholder="@username"
              className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-xl px-3 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--input-focus)] focus:outline-none"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[11px] font-medium text-[var(--text-secondary)]">
                {lang === 'th' ? 'ขั้นตอนที่ 4: แคปชั่นโซเชียลมีเดีย (ไม่มีอิโมจิ)' : 'Step 4: Social Caption (No Emojis)'}
              </label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  id="btn-regen-caption"
                  onClick={() => regenerateCaption?.(captionStyle)}
                  disabled={isRegenerating?.caption}
                  className="px-2 py-0.5 rounded-full bg-[var(--bg-surface-subtle)] hover:bg-[var(--brand-yellow)]/40 border border-[var(--border-subtle)] text-[var(--text-primary)] flex items-center gap-1 text-[10px] font-semibold transition disabled:opacity-50"
                  title={lang === 'th' ? 'สร้างแคปชั่นโซเชียลใหม่' : 'Regenerate Caption'}
                >
                  <i className={`fa-solid fa-arrows-rotate text-[9px] ${isRegenerating?.caption ? 'fa-spin text-[var(--brand-orange)]' : ''}`} />
                  <span>{lang === 'th' ? 'สร้างใหม่' : 'Regenerate'}</span>
                </button>
                <button
                  type="button"
                  onClick={copyCaption}
                  className="text-[10px] text-[var(--text-primary)] font-semibold flex items-center gap-1 hover:text-[var(--brand-orange)] transition ml-1"
                >
                  <i className={`fa-solid ${copied ? 'fa-check text-[var(--brand-mint)]' : 'fa-copy'}`} />
                  <span>{copied ? (lang === 'th' ? 'คัดลอกแล้ว' : 'Copied') : (lang === 'th' ? 'คัดลอก' : 'Copy')}</span>
                </button>
              </div>
            </div>

            {/* Caption Style Switcher (Educational vs Viral Movie Scene) */}
            <div className="grid grid-cols-2 gap-1.5 mb-2">
              <button
                type="button"
                onClick={() => {
                  setCaptionStyle?.('educational');
                  regenerateCaption?.('educational');
                }}
                className={`px-2 py-1.5 rounded-xl text-[10px] font-bold border transition truncate ${
                  (captionStyle || 'educational') === 'educational'
                    ? 'bg-[var(--brand-ink)] text-white border-[var(--brand-ink)] dark:bg-[#EFEFEF] dark:text-[#0A0A0A] dark:border-[#EFEFEF]'
                    : 'bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {lang === 'th' ? 'สายความรู้ / การศึกษา' : 'Educational / Study'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCaptionStyle?.('viral');
                  regenerateCaption?.('viral');
                }}
                className={`px-2 py-1.5 rounded-xl text-[10px] font-bold border transition truncate ${
                  captionStyle === 'viral'
                    ? 'bg-[var(--brand-ink)] text-white border-[var(--brand-ink)] dark:bg-[#EFEFEF] dark:text-[#0A0A0A] dark:border-[#EFEFEF]'
                    : 'bg-[var(--bg-surface-subtle)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {lang === 'th' ? 'สายบันเทิง / คลิปไวรัล' : 'Viral Movie Scene'}
              </button>
            </div>

            <textarea
              id="social-description"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows={3}
              placeholder={lang === 'th' ? 'แคปชั่น & แฮชแท็ก...' : 'Caption & hashtags...'}
              className="w-full bg-[var(--input-bg)] border border-[var(--input-border)] rounded-xl px-3 py-1.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--input-focus)] focus:outline-none leading-relaxed"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
