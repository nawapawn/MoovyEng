'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useVocab } from '../../context/VocabContext';

export default function AboutLandingPage() {
  const { theme, toggleTheme } = useVocab();
  const [lang, setLang] = useState('th');
  const [scrolled, setScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [carouselIndex, setCarouselIndex] = useState(0);

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('movy_lang') || 'th';
      setLang(savedLang);
    } catch (e) {}
  }, []);

  const toggleLanguage = () => {
    const nextLang = lang === 'th' ? 'en' : 'th';
    setLang(nextLang);
    try {
      localStorage.setItem('movy_lang', nextLang);
    } catch (e) {}
  };

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12 || 12;
      setCurrentTime(`${hours}:${minutes} ${ampm}`);
    };
    updateTime();
    const timer = setInterval(updateTime, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isTh = lang === 'th';

  const workflowSteps = [
    {
      num: '1',
      badgeClass: 'bg-[#D9282D] text-white',
      title: isTh ? 'โมเดล AI & API Key' : 'AI Model & API Key',
      desc: isTh
        ? 'รองรับ AI 7 ค่ายชั้นนำ ตรวจจับคีย์และดึงโมเดลอัตโนมัติ'
        : '7 leading AI providers with auto key detection & live models.',
    },
    {
      num: '2',
      badgeClass: 'bg-[#90C9CB] text-[#373737]',
      title: isTh ? 'คำศัพท์และคลิปหนัง' : 'Vocab & Movie Clips',
      desc: isTh
        ? 'ค้นหาคลิปเสียงภาษาอังกฤษแท้ พร้อมแต่งประโยคตัวอย่างจำง่าย'
        : 'Fetch real English movie scenes and craft memorable examples.',
    },
    {
      num: '3',
      badgeClass: 'bg-[#EAF8F9] text-[#373737] border border-[#373737]/30',
      title: isTh ? 'สัดส่วนภาพ & คิวคลิป' : 'Aspect Ratio & Queue',
      desc: isTh
        ? 'สลับ 9:16 / 16:9 ปรับสีพื้นหลัง และจัดลำดับคิวคลิปต่อเนื่อง'
        : 'Toggle 9:16 or 16:9, style backdrop colors, and queue clips.',
    },
    {
      num: '4',
      badgeClass: 'bg-[#373737] text-white dark:bg-[#D9282D]',
      title: isTh ? 'โปรไฟล์ & แคปชั่น' : 'Profile & Caption',
      desc: isTh
        ? 'ตั้งค่าชื่อช่อง สร้างแคปชั่นไวรัล และส่งออกวิดีโอ MP4 ทันที'
        : 'Customize channel branding, generate captions, and export MP4.',
    },
  ];

  const slides = [
    {
      id: 'studio_overview',
      num: '01',
      tag: isTh ? '01 / ภาพรวมสตูดิโอ' : '01 / STUDIO OVERVIEW',
      title: isTh ? 'สตูดิโอ 2 คอลัมน์ ออกแบบพร้อมพรีวิวสด' : 'Two-Column Realtime Creative Workspace',
      desc: isTh
        ? 'จัดวาง Phone Canvas ด้านซ้ายตรึงตำแหน่ง และเครื่องมือ 4 สเต็ปด้านขวาอย่างเป็นระเบียบ เห็นผลลัพธ์ทันทีทุกครั้งที่แก้ไข'
        : 'Sticky vertical canvas on the left paired with 4 synchronized workflow modules on the right for zero-latency authoring.',
      img: '/screenshots/hero_studio_1440.png',
    },
    {
      id: 'step1_ai',
      num: '02',
      tag: isTh ? '02 / สมองกล AI 7 ค่าย' : '02 / MULTI-PROVIDER AI',
      title: isTh ? 'รองรับ Gemini, OpenAI, Claude, Groq และอีกมากมาย' : '7 Leading AI Providers with Auto-Detection',
      desc: isTh
        ? 'วาง API Key แล้วระบบตรวจจับค่ายและดึงรายชื่อโมเดลให้อัตโนมัติ พร้อมระบบสำรองคำศัพท์แบบ Offline เมื่อไม่ใช้คีย์'
        : 'Paste your API key for instant provider detection and live model discovery, backed by a zero-AI offline vocabulary engine.',
      img: '/screenshots/section_step1_ai.png',
    },
    {
      id: 'step2_vocab',
      num: '03',
      tag: isTh ? '03 / คลิปภาพยนตร์จริง' : '03 / REAL MOVIE CLIPS',
      title: isTh ? 'ดึงคลิปเสียงภาษาอังกฤษแท้จากภาพยนตร์ดัง' : 'Verified Cinema Clips & Contextual Sentences',
      desc: isTh
        ? 'ค้นหาคลิปจากฐานข้อมูลภาพยนตร์จริง เล่นเสียงต้นฉบับแบบเรียลไทม์ พร้อมให้ AI แต่งประโยคตัวอย่างสั้นกระชับจำง่าย'
        : 'Search authentic movie scenes with original English audio and craft memorable short example sentences directly from the clip.',
      img: '/screenshots/section_step2_vocab.png',
    },
    {
      id: 'step3_ratio',
      num: '04',
      tag: isTh ? '04 / สัดส่วนภาพ & คิวคลิป' : '04 / RATIO & QUEUE ENGINE',
      title: isTh ? 'สลับ 9:16 / 16:9 และส่งออกวิดีโอ MP4' : 'Instant Reframe & FFmpeg MP4 Export',
      desc: isTh
        ? 'เลือกสัดส่วนสำหรับ TikTok, Reels, Shorts หรือ YouTube จัดลำดับคิวคลิปเล่นต่อเนื่อง และเรนเดอร์เป็นไฟล์ MP4 พร้อมโพสต์'
        : 'Switch seamlessly between 9:16 portrait and 16:9 widescreen, arrange clip queues, and export ready-to-post MP4 videos.',
      img: '/screenshots/section_step3_ratio.png',
    },
  ];

  const activeSlide = slides[carouselIndex];
  const handlePrevSlide = () => setCarouselIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  const handleNextSlide = () => setCarouselIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));

  return (
    <div className="min-h-screen bg-[#EAF8F9] dark:bg-[#1F1F1F] text-[#373737] dark:text-[#EAF8F9] selection:bg-[#D9282D] selection:text-white transition-colors duration-300 overflow-x-hidden relative">
      {/* Ambient Gradient Orbs (Matching Studio / exactly) */}
      <div
        className="pointer-events-none fixed -top-24 -left-24 w-96 h-96 rounded-full opacity-50 dark:opacity-20 blur-3xl z-0"
        style={{ background: 'radial-gradient(circle, #90C9CB 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none fixed top-1/3 -right-24 w-96 h-96 rounded-full opacity-20 dark:opacity-15 blur-3xl z-0"
        style={{ background: 'radial-gradient(circle, #D9282D 0%, transparent 70%)' }}
      />
      <div
        className="pointer-events-none fixed -bottom-24 left-1/4 w-96 h-96 rounded-full opacity-45 dark:opacity-15 blur-3xl z-0"
        style={{ background: 'radial-gradient(circle, #90C9CB 0%, transparent 70%)' }}
      />

      {/* Sticky Unified Navigation (Matches StudioHeader card aesthetic) */}
      <div className="sticky top-3 z-40 px-4 sm:px-6 pt-3">
        <nav
          id="main-nav"
          className={`max-w-6xl mx-auto rounded-2xl px-4 sm:px-5 transition-all duration-300 flex items-center justify-between gap-3 border ${
            scrolled
              ? 'py-2.5 bg-white/95 dark:bg-[#2B2B2B]/95 backdrop-blur-md border-[#90C9CB]/60 dark:border-[#90C9CB]/30 shadow-[0_6px_24px_rgba(55,55,55,0.08)]'
              : 'py-3 bg-white/85 dark:bg-[#2B2B2B]/85 backdrop-blur-md border-[#90C9CB]/45 dark:border-[#90C9CB]/25 shadow-[0_4px_16px_rgba(55,55,55,0.05)]'
          }`}
        >
          <Link href="/" className="flex items-center gap-2.5">
            <img src="/icon.svg" alt="MoovyEng Logo" className="w-9 h-9 object-contain" />
            <div>
              <span className="editorial-display text-2xl text-[#373737] dark:text-[#EAF8F9] leading-none block">
                MoovyEng
              </span>
              <span className="text-[10px] text-[#5A6B6C] dark:text-[#90C9CB] block">
                {isTh ? 'สตูดิโอคำศัพท์ AI & คลิปหนัง' : 'AI Vocab & Movie Studio'}
              </span>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            <a href="#workflow" className="text-xs font-medium text-[#5A6B6C] dark:text-[#90C9CB] hover:text-[#D9282D] transition">
              {isTh ? 'ขั้นตอนการทำงาน' : '4-Step Workflow'}
            </a>
            <a href="#capabilities" className="text-xs font-medium text-[#5A6B6C] dark:text-[#90C9CB] hover:text-[#D9282D] transition">
              {isTh ? 'ความสามารถหลัก' : 'Capabilities'}
            </a>
            <a href="#showcase" className="text-xs font-medium text-[#5A6B6C] dark:text-[#90C9CB] hover:text-[#D9282D] transition">
              {isTh ? 'หน้าจอสตูดิโอ' : 'Studio Showcase'}
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="px-2.5 py-1.5 rounded-full text-xs font-semibold bg-[#EAF8F9] dark:bg-[#373737] text-[#373737] dark:text-[#EAF8F9] border border-[#90C9CB] dark:border-[#90C9CB]/40 hover:border-[#D9282D] transition t-btn-press"
            >
              {lang.toUpperCase()}
            </button>

            <a
              href="https://github.com/nawapawn/MoovyEng"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-[#EAF8F9] dark:bg-[#373737] text-[#373737] dark:text-[#EAF8F9] border border-[#90C9CB] dark:border-[#90C9CB]/40 hover:border-[#D9282D] hover:text-[#D9282D] flex items-center justify-center transition t-btn-press"
              title="GitHub Repository"
              aria-label="GitHub Repository"
            >
              <i className="fa-brands fa-github text-sm" />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full bg-[#EAF8F9] dark:bg-[#373737] text-[#373737] dark:text-[#90C9CB] border border-[#90C9CB] dark:border-[#90C9CB]/40 hover:border-[#D9282D] flex items-center justify-center transition t-btn-press"
              title={isTh ? (theme === 'dark' ? 'โหมดสว่าง' : 'โหมดมืด') : theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            >
              <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'} text-xs`} />
            </button>

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#D9282D] text-white hover:bg-[#B81F24] transition shadow-xs t-btn-press"
            >
              <span>{isTh ? 'เปิดสตูดิโอ' : 'Launch Studio'}</span>
              <i className="fa-solid fa-arrow-right text-[10px]" />
            </Link>
          </div>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-16 pb-16 sm:pt-24 sm:pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#90C9CB] dark:border-[#90C9CB]/40 bg-white/85 dark:bg-[#2B2B2B] text-[11px] font-semibold tracking-wider uppercase text-[#373737] dark:text-[#90C9CB] mb-6 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#D9282D]" />
            <span>AI VOCAB & MOVIE CLIP STUDIO</span>
          </div>

          <h1 className="editorial-display text-5xl sm:text-6xl md:text-7xl leading-[1.08] text-[#373737] dark:text-[#EAF8F9] mb-5">
            MoovyEng. <br />
            <span className="italic text-[#D9282D]">
              {isTh ? 'สตูดิโอวิดีโอภาษาอังกฤษ' : 'The cinema vocab studio.'}
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#5A6B6C] dark:text-[#90C9CB] max-w-2xl mx-auto mb-9 leading-relaxed">
            {isTh
              ? 'เปลี่ยนฉากภาพยนตร์ภาษาอังกฤษจริง ให้กลายเป็นวิดีโอสั้นและแฟลชการ์ดสอนคำศัพท์ระดับมืออาชีพสำหรับ TikTok, Reels และ Shorts ในหน้าจอเดียว'
              : 'Turn authentic English movie scenes into unforgettable short-form vocabulary videos and flashcards for TikTok, Reels, and Shorts.'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#D9282D] text-white text-sm font-semibold hover:bg-[#B81F24] transition shadow-md shadow-[#D9282D]/20 t-btn-press"
            >
              <span>{isTh ? 'เข้าสู่สตูดิโอเดสก์ท็อป' : 'Enter Desktop Studio'}</span>
              <i className="fa-solid fa-arrow-right text-xs" />
            </Link>

            <Link
              href="/edit"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#90C9CB] dark:border-[#90C9CB]/40 bg-white dark:bg-[#2B2B2B] text-[#373737] dark:text-[#EAF8F9] text-sm font-semibold hover:border-[#D9282D] transition t-btn-press"
            >
              <i className="fa-solid fa-mobile-screen text-xs text-[#D9282D]" />
              <span>{isTh ? 'โหมดมือถือ (/edit)' : 'Mobile Studio'}</span>
            </Link>
          </div>

          {/* Platform & Clock Strip */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-mono uppercase tracking-widest text-[#5A6B6C] dark:text-[#90C9CB]/80">
            <span>TIKTOK</span>
            <span className="text-[#90C9CB]">•</span>
            <span>REELS</span>
            <span className="text-[#90C9CB]">•</span>
            <span>SHORTS</span>
            <span className="text-[#90C9CB]">•</span>
            <span>CLIP.CAFE</span>
            <span className="text-[#90C9CB]">•</span>
            <span>{currentTime || '11:11 PM'} BKK</span>
          </div>
        </div>
      </section>

      {/* Unified 4-Step Workflow Strip (Directly mirrors Studio 1-2-3-4 cards) */}
      <section id="workflow" className="relative z-10 py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="editorial-display text-3xl sm:text-4xl text-[#373737] dark:text-[#EAF8F9]">
              {isTh ? '4 ขั้นตอนจบในหน้าจอเดียว' : '4 Synchronized Studio Steps'}
            </h2>
            <p className="text-sm text-[#5A6B6C] dark:text-[#90C9CB] mt-2">
              {isTh
                ? 'ออกแบบให้ระบบสีและลำดับการทำงานเชื่อมโยงกับหน้าสตูดิโอจริง 100%'
                : 'Every card mirrors the exact workflow and color hierarchy of the live Studio.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {workflowSteps.map((step) => (
              <div
                key={step.num}
                className="bg-white dark:bg-[#2B2B2B] border border-[#90C9CB]/50 dark:border-[#90C9CB]/25 rounded-2xl p-5 shadow-[0_4px_16px_rgba(55,55,55,0.05)] hover:border-[#D9282D]/60 transition-all t-card-hover"
              >
                <div className="flex items-center gap-2.5 mb-3">
                  <span
                    className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono font-bold ${step.badgeClass}`}
                  >
                    {step.num}
                  </span>
                  <h3 className="font-semibold text-sm text-[#373737] dark:text-[#EAF8F9]">{step.title}</h3>
                </div>
                <p className="text-xs text-[#5A6B6C] dark:text-[#90C9CB] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2-Column Signature Cards (Bloom Red & Charcoal) */}
      <section id="capabilities" className="relative z-10 py-14 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="editorial-display text-3xl sm:text-5xl text-[#373737] dark:text-[#EAF8F9]">
              {isTh ? 'ยกระดับ' : 'Define your'}{' '}
              <span className="italic text-[#D9282D]">{isTh ? 'คอนเทนต์สอนภาษา' : 'visual presence'}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 01 — Bloom Red */}
            <div className="bg-[#D9282D] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between min-h-[340px] shadow-xl hover:shadow-[0_18px_40px_rgba(217,40,45,0.28)] transition-all group">
              <div className="flex justify-between items-start">
                <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center group-hover:rotate-12 transition-transform">
                  <i className="fa-solid fa-wand-magic-sparkles text-white text-base" />
                </div>
                <span className="text-white font-mono text-xs border border-white/30 px-3 py-1 rounded-full">01</span>
              </div>

              <div className="mt-8">
                <h3 className="editorial-display text-3xl sm:text-4xl text-white mb-3 leading-tight">
                  {isTh ? 'AI 7 ค่าย & คลิปหนังจริง' : 'Multi-AI & Cinema Clips'}
                </h3>
                <p className="text-white/85 text-sm sm:text-base leading-relaxed">
                  {isTh
                    ? 'ดึงคลิปภาพยนตร์เสียงภาษาอังกฤษแท้ พร้อม AI วิเคราะห์คำศัพท์ คำอ่านไทย และแต่งประโยคตัวอย่างสั้นกระชับอัตโนมัติ'
                    : 'Fetch authentic English movie scenes and let 7 leading AI providers craft crisp definitions, Thai phonetics, and example sentences.'}
                </p>
              </div>
            </div>

            {/* Card 02 — Charcoal */}
            <div className="bg-[#373737] dark:bg-[#2B2B2B] text-[#EAF8F9] border border-[#90C9CB]/40 rounded-3xl p-8 sm:p-10 flex flex-col justify-between min-h-[340px] shadow-xl hover:border-[#D9282D]/60 transition-all group">
              <div className="flex justify-between items-start">
                <div className="w-11 h-11 rounded-full bg-[#90C9CB]/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <i className="fa-solid fa-film text-[#90C9CB] text-base" />
                </div>
                <span className="text-[#90C9CB] font-mono text-xs border border-[#90C9CB]/35 px-3 py-1 rounded-full">02</span>
              </div>

              <div className="mt-8">
                <h3 className="editorial-display text-3xl sm:text-4xl text-[#EAF8F9] mb-3 leading-tight">
                  {isTh ? 'แคนวาสสด & ส่งออก MP4' : 'Live Canvas & MP4 Export'}
                </h3>
                <p className="text-[#90C9CB] text-sm sm:text-base leading-relaxed">
                  {isTh
                    ? 'ปรับแต่งฟอนต์ สี เอฟเฟกต์ข้อความ สลับอัตราส่วน 9:16 / 16:9 และเรนเดอร์วิดีโอ MP4 คุณภาพสูงด้วย FFmpeg Engine'
                    : 'Style typography, switch 9:16 or 16:9 aspect ratios instantly, arrange clip queues, and export crisp MP4 videos via FFmpeg.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Studio Showcase */}
      <section id="showcase" className="relative z-10 py-14 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white dark:bg-[#2B2B2B] border border-[#90C9CB]/50 dark:border-[#90C9CB]/25 rounded-3xl p-5 sm:p-7 shadow-[0_8px_30px_rgba(55,55,55,0.06)]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#D9282D] font-bold">
                  {activeSlide.tag}
                </span>
                <h2 className="editorial-display text-2xl sm:text-3xl text-[#373737] dark:text-[#EAF8F9] mt-1">
                  {activeSlide.title}
                </h2>
              </div>

              <div className="flex items-center gap-1.5">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setCarouselIndex(idx)}
                    className={`px-3 py-1 rounded-full text-xs font-mono font-semibold transition ${
                      idx === carouselIndex
                        ? 'bg-[#D9282D] text-white'
                        : 'bg-[#EAF8F9] dark:bg-[#373737] text-[#373737] dark:text-[#90C9CB] border border-[#90C9CB]/50 hover:border-[#D9282D]'
                    }`}
                  >
                    {s.num}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handlePrevSlide}
                  className="w-8 h-8 rounded-full bg-[#EAF8F9] dark:bg-[#373737] text-[#373737] dark:text-[#EAF8F9] border border-[#90C9CB]/50 hover:border-[#D9282D] flex items-center justify-center transition ml-1"
                  aria-label="Previous Slide"
                >
                  <i className="fa-solid fa-chevron-left text-[10px]" />
                </button>
                <button
                  type="button"
                  onClick={handleNextSlide}
                  className="w-8 h-8 rounded-full bg-[#EAF8F9] dark:bg-[#373737] text-[#373737] dark:text-[#EAF8F9] border border-[#90C9CB]/50 hover:border-[#D9282D] flex items-center justify-center transition"
                  aria-label="Next Slide"
                >
                  <i className="fa-solid fa-chevron-right text-[10px]" />
                </button>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#90C9CB]/40 bg-[#EAF8F9]/50 dark:bg-[#1F1F1F]">
              <img src={activeSlide.img} alt={activeSlide.title} className="w-full h-auto object-cover" />
            </div>

            <p className="mt-4 text-sm text-[#5A6B6C] dark:text-[#90C9CB] leading-relaxed">{activeSlide.desc}</p>
          </div>
        </div>
      </section>

      {/* Unified Footer */}
      <footer className="relative z-10 mt-10 py-14 border-t border-[#90C9CB]/40 dark:border-[#90C9CB]/20 bg-white/70 dark:bg-[#181818]">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-8">
          <div>
            <h2 className="editorial-display text-5xl sm:text-7xl tracking-tight text-[#373737]/15 dark:text-[#EAF8F9]/15 select-none">
              MOOVYENG.
            </h2>
          </div>

          <div className="flex flex-col md:items-end gap-3">
            <div className="flex items-center gap-5 text-xs font-semibold text-[#5A6B6C] dark:text-[#90C9CB]">
              <Link href="/" className="hover:text-[#D9282D] transition">
                {isTh ? 'สตูดิโอเดสก์ท็อป' : 'Desktop Studio'}
              </Link>
              <Link href="/edit" className="hover:text-[#D9282D] transition">
                {isTh ? 'สตูดิโอมือถือ' : 'Mobile Studio'}
              </Link>
              <a
                href="https://github.com/nawapawn/MoovyEng"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#D9282D] transition"
              >
                <i className="fa-brands fa-github text-sm" />
                <span>GitHub Repo</span>
              </a>
            </div>
            <p className="text-[11px] text-[#5A6B6C]/75 dark:text-[#90C9CB]/60">
              © {new Date().getFullYear()} MoovyEng Studio. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
