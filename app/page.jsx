'use client';

import React from 'react';
import PhonePreview from '../components/PhonePreview';
import StudioHeader from '../components/StudioHeader';
import ToolStep1AI from '../components/ToolStep1AI';
import ToolStep2Vocab from '../components/ToolStep2Vocab';
import ToolStep3Ratio from '../components/ToolStep3Ratio';
import ToolStep4Social from '../components/ToolStep4Social';
import { DoodleSparkle, DoodleFilm, DoodleStar } from '../components/doodles/Doodles';

export default function HomePage() {
  return (
    <div className="w-full min-h-[100dvh] flex justify-start items-start lg:py-5 lg:px-6 relative bg-[var(--bg-canvas)] editorial-dot-bg overflow-x-clip">
      {/* Subtle, non-intrusive decorative cinema doodles in empty workspace corners (desktop only, never over Preview or inputs) */}
      <DoodleFilm
        className="hidden 2xl:block fixed bottom-5 right-6 w-20 h-12 opacity-60 z-0"
        accent="var(--brand-pink)"
      />
      <DoodleStar
        className="hidden 2xl:block fixed top-24 right-4 w-5 h-5 opacity-75 z-0"
        fill="var(--brand-yellow)"
      />
      <DoodleSparkle
        className="hidden 2xl:block fixed bottom-20 right-5 w-6 h-6 opacity-70 z-0"
        color="var(--brand-orange)"
        secondaryColor="var(--brand-lime)"
      />

      {/* Responsive Master Container:
           - Mobile (< lg): Displays Phone Preview full-screen, with 'Studio' button to navigate to /edit.
           - Desktop / PC (>= lg): Pins Phone Preview on the FAR LEFT (100% visually unchanged) + 2-Column Playful Editorial Studio Workspace on the right! */}
      <div className="relative z-10 w-full flex flex-col lg:flex-row items-center lg:items-start justify-start gap-6">
        {/* LEFT COLUMN: Phone Canvas (Pinned Far Left & Sticky on Desktop, Fullscreen on Mobile) — UNCHANGED */}
        <div className="w-full lg:w-auto flex justify-center lg:justify-start lg:sticky lg:top-5 flex-shrink-0">
          <PhonePreview />
        </div>

        {/* RIGHT COLUMN: Playful Editorial Studio Workspace on #EFEFEF canvas (hidden on mobile, visible on lg+) */}
        <div className="hidden lg:flex flex-col flex-1 min-w-0 w-full space-y-4 pb-10">
          {/* Creative SaaS Studio Header + Quick Tool Search Bar */}
          <StudioHeader />

          {/* Responsive 2-Column Tool Grid on Desktop for Logical Workflow Hierarchy */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start w-full min-w-0">
            {/* LEFT TOOL SUB-COLUMN (7 cols on xl): Step 1 (AI Model) + Step 2 (Vocab & Clips) */}
            <div className="xl:col-span-7 space-y-4 w-full min-w-0">
              <ToolStep1AI />
              <ToolStep2Vocab />
            </div>

            {/* RIGHT TOOL SUB-COLUMN (5 cols on xl): Step 3 (Aspect Ratio & Queue) + Step 4 (Profile & Caption) */}
            <div className="xl:col-span-5 space-y-4 w-full min-w-0">
              <ToolStep3Ratio />
              <ToolStep4Social />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
