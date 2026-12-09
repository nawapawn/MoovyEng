'use client';

import React, { useState, useRef, useEffect } from 'react';

export default function ElevenLabsDropdown({
  id,
  value,
  onChange,
  options = [],
  placeholder = 'Select option...',
  className = '',
  triggerClassName = '',
  menuClassName = '',
  renderLabel,
  disabled = false
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const selectedOption = options.find((opt) => opt.id === value || opt.value === value);

  const displayLabel = selectedOption
    ? renderLabel
      ? renderLabel(selectedOption)
      : selectedOption.label || selectedOption.name || selectedOption.id || selectedOption.value
    : placeholder;

  const handleSelect = (opt) => {
    const val = opt.id !== undefined ? opt.id : opt.value;
    onChange(val);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative w-full text-left select-none ${isOpen ? 'z-50' : ''} ${className}`}>
      {/* ElevenLabs Style Trigger Button */}
      <button
        type="button"
        id={id}
        disabled={disabled}
        onClick={() => !disabled && setIsOpen(!isOpen)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        className={`w-full h-9 px-3 bg-[var(--input-bg)] hover:bg-[var(--bg-surface-subtle)] border border-[var(--input-border)] hover:border-[var(--border-strong)] rounded-xl flex items-center justify-between gap-2 transition-all duration-150 outline-none focus:ring-2 focus:ring-[var(--brand-ink)]/10 dark:focus:ring-white/15 ${
          disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
        } ${isOpen ? 'ring-2 ring-[var(--brand-orange)]/25 border-[var(--border-strong)]' : ''} ${triggerClassName}`}
      >
        <span className="text-xs font-medium text-[var(--text-primary)] truncate">
          {displayLabel}
        </span>
        <i
          className={`fa-solid fa-chevron-down text-[10px] text-[var(--text-muted)] transition-transform duration-200 flex-shrink-0 ${
            isOpen ? 'rotate-180 text-[var(--text-primary)]' : ''
          }`}
        />
      </button>

      {/* Clean Editorial Dropdown Menu Panel */}
      {isOpen && (
        <div
          role="listbox"
          tabIndex={-1}
          className={`absolute left-0 right-0 top-full mt-1.5 z-50 bg-[var(--bg-surface)] border-[1.5px] border-[var(--border-strong)] rounded-xl shadow-[3px_3px_0px_rgba(10,10,10,0.14)] p-1 space-y-0.5 max-h-64 overflow-y-auto no-scrollbar animate-in fade-in-0 zoom-in-95 duration-100 ${menuClassName}`}
        >
          {options.length === 0 ? (
            <div className="py-2.5 px-3 text-xs text-[var(--text-muted)] text-center">
              No options available
            </div>
          ) : (
            options.map((opt) => {
              const optVal = opt.id !== undefined ? opt.id : opt.value;
              const isSelected = optVal === value;
              const label = opt.label || opt.name || optVal;

              return (
                <div
                  key={optVal}
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(opt)}
                  className={`w-full px-2.5 py-1.5 rounded-lg text-xs cursor-pointer transition flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-[var(--brand-lime)]/35 dark:bg-[var(--brand-orange)]/25 text-[var(--text-primary)] font-semibold'
                      : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span className="truncate">{renderLabel ? renderLabel(opt) : label}</span>
                  {isSelected && (
                    <i className="fa-solid fa-check text-[10px] text-[var(--brand-orange)] flex-shrink-0 ml-1" />
                  )}
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
