'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  DoodleArrow,
  DoodleStar,
  DoodleSparkle,
  DoodleUnderline,
  DoodleScribble,
  DoodleFilm,
  DoodleClapperboard,
  DoodleCamera,
  DoodleReel,
  DoodlePopcorn,
  DoodleSpeechBubble,
} from '../../components/doodles/Doodles';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AboutPage() {
  const [lang, setLang] = useState('th');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const mainContainerRef = useRef(null);

  // Sync language with localStorage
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

  /**
   * Restrained Entrance Animations (respects prefers-reduced-motion, never leaves sections hidden at opacity: 0)
   */
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.4 } });
      heroTl
        .from('.hero-title', { y: 14, opacity: 0, clearProps: 'transform,opacity' })
        .from('.hero-desc', { y: 10, opacity: 0, clearProps: 'transform,opacity' }, '-=0.2')
        .from('.hero-cta-btn', { y: 8, opacity: 0, stagger: 0.06, clearProps: 'transform,opacity' }, '-=0.2')
        .from('.hero-visual', { y: 12, opacity: 0, clearProps: 'transform,opacity' }, '-=0.25');
    }, mainContainerRef);

    return () => ctx.revert();
  }, [lang]);

  const isTh = lang === 'th';

  const slides = [
    {
      id: 'studio_overview',
      tag: isTh ? '01 / ภาพรวมสตูดิโอ' : '01 / STUDIO OVERVIEW',
      title: isTh ? 'สตูดิโอ 2 คอลัมน์ ออกแบบพร้อมพรีวิวสด' : 'Two-Column Realtime Creative Workspace',
      desc: isTh
        ? 'จัดวาง Phone Canvas ด้านซ้ายตรึงตำแหน่งตายตัว และเครื่องมือฝั่งขวา 4 สเต็ปอย่างเป็นระเบียบ ให้คุณเห็นผลลัพธ์ของวิดีโอทันทีทุกครั้งที่แก้ไข'
        : 'Sticky vertical canvas on the left, paired with 4 synchronized workflow modules on the right for zero-latency video authoring.',
      img: '/screenshots/studio_overview.webp',
      fallback: '/screenshots/studio_overview.png',
      badge: isTh ? 'อินเทอร์เฟซเดสก์ท็อปมาตรฐาน 1440x900' : 'Desktop Studio Canvas',
    },
    {
      id: 'preview_canvas',
      tag: isTh ? '02 / พรีวิวแคนวาสมือถือ' : '02 / SMART PHONE CANVAS',
      title: isTh ? 'จัดวางข้อความอิสระ พร้อมระบบไม้บรรทัดไกด์' : 'Interactive Draggable Canvas & Smart Guides',
      desc: isTh
        ? 'ทุกองค์ประกอบทั้งคำศัพท์, สัทอักษร, คำอ่านไทย, กล่องคลิป 16:9, ไวยากรณ์ และตัวอย่างประโยค สามารถคลิกลากย้ายตำแหน่งได้อย่างอิสระ พร้อมเส้นไกด์บอกระยะห่างแบบพิกเซล'
        : 'Freely reposition target words, IPA phonetics, meaning, and video boxes with pixel-precise alignment distance indicators.',
      img: '/screenshots/section_preview_canvas.webp',
      fallback: '/screenshots/section_preview_canvas.png',
      badge: isTh ? 'สัดส่วนแนวตั้ง 9:16 (TikTok / Reels / Shorts)' : '9:16 Vertical Video',
    },
    {
      id: 'step1_ai',
      tag: isTh ? '03 / ปัญญาประดิษฐ์ AI' : '03 / MULTI-AI PROMPT ENGINE',
      title: isTh ? 'เชื่อมต่อโมเดล AI ชั้นนำระดับโลก' : 'Seamless Multi-Vendor AI Connectivity',
      desc: isTh
        ? 'รองรับ Gemini 2.5 Pro/Flash, OpenAI GPT-4o, Groq LLaMA 3.3, Claude 3.7 Sonnet และ DeepSeek R1 ตรวจสอบ API Key อัตโนมัติและดึงโมเดลใหม่ล่าสุดทันที'
        : 'Direct integration with Google Gemini, OpenAI, Claude 3.7, Groq, and DeepSeek for instant idiom extraction and sentence creation.',
      img: '/screenshots/section_step1_ai.webp',
      fallback: '/screenshots/section_step1_ai.png',
      badge: isTh ? 'โมเดล AI มากกว่า 15+ ตัวเลือก' : '15+ Top Tier LLM Models',
    },
    {
      id: 'step2_vocab',
      tag: isTh ? '04 / คลังคำศัพท์ & บทหนัง' : '04 / CINEMA DIALOGUE SCRAPER',
      title: isTh ? 'ค้นหาและดึงคลิปหนังฮอลลีวูดจริงแบบ HD' : 'Clip.cafe Real Dialogue Matching & Extraction',
      desc: isTh
        ? 'เพียงพิมพ์คำศัพท์ที่ต้องการ ระบบจะค้นหาบทสนทนาจากหนังฮอลลีวูดจริงบน Clip.cafe ดึงวิดีโอเสียงต้นฉบับมาเข้าคิวเล่นแบบไร้รอยต่อ พร้อมแต่งประโยคตามบริบทหนัง'
        : 'Instantly query authentic cinema moments matching your idiom, audition original audio, and craft paired contextual sentences.',
      img: '/screenshots/section_step2_vocab.webp',
      fallback: '/screenshots/section_step2_vocab.png',
      badge: isTh ? 'คลิปหนังแท้จากฐานข้อมูล Clip.cafe' : 'Verified Cinema Archives',
    },
    {
      id: 'step3_ratio',
      tag: isTh ? '05 / สัดส่วนภาพ & ห้องสี' : '05 / RATIO & COLOR LAB',
      title: isTh ? 'สลับสัดส่วน 9:16 / 16:9 และปรับแต่งเฉดสี' : 'Solid Canvas Palette & Play Queue Sequence',
      desc: isTh
        ? 'เลือกสัดส่วนภาพสำหรับ TikTok หรือ YouTube แนวนอน ถาดสีระดับโปรแบบ Canva พร้อมฟังก์ชันคิวคลิปเล่นต่อเนื่องด้วย Python Media Engine'
        : 'Toggle between 9:16 portrait and 16:9 widescreen, pick custom backdrop tones, and organize sequential playback.',
      img: '/screenshots/section_step3_ratio.webp',
      fallback: '/screenshots/section_step3_ratio.png',
      badge: isTh ? 'สลับอัตราส่วนทันที ไม่ต้องรีเรนเดอร์' : 'Instant Canvas Reframe',
    },
    {
      id: 'mobile_touch',
      tag: isTh ? '06 / โหมดสมาร์ตโฟน' : '06 / TOUCH-OPTIMIZED MOBILE',
      title: isTh ? 'สร้างสรรค์ได้ทุกที่ผ่านหน้าจอสมาร์ตโฟน' : 'Dedicated Mobile Interface at /edit',
      desc: isTh
        ? 'ออกแบบอินเทอร์เฟซแยกสำหรับมือถือโดยเฉพาะ แถบเมนูด้านล่างขนาดใหญ่แตะสัมผัสง่าย พร้อมปุ่ม Export วิดีโอบนมือถือได้ทันที'
        : 'Fully responsive mobile creator studio with bottom action bar, thumb-reachable step navigation, and direct MP4 export.',
      img: '/screenshots/mobile_touch_studio.webp',
      fallback: '/screenshots/mobile_touch_studio.png',
      badge: isTh ? 'รองรับ Touch Gesture เต็มรูปแบบ' : '414 x 896 Mobile Touch',
    },
  ];

  const currentSlide = slides[carouselIndex];

  const handlePrevSlide = () => {
    setCarouselIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCarouselIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const workflowSteps = [
    {
      num: '01',
      tag: 'AI Provider Setup',
      accentBg: 'var(--brand-orange)',
      accentText: '#FFFFFF',
      title: isTh ? 'เลือกโมเดล AI & วาง API Key' : 'Select AI Model & Authenticate Key',
      desc: isTh
        ? 'เลือกผู้ให้บริการที่ต้องการ เช่น Google Gemini, OpenAI, Claude หรือ Groq วาง API Key แล้วคลิกปุ่มตรวจเช็ก ระบบจะโหลดลิสต์โมเดลที่ใช้งานได้ให้อัตโนมัติ'
        : 'Select your preferred vendor (Gemini, OpenAI, Anthropic Claude, Groq). Paste your API Key and verify to unlock real-time prompt generation.',
      doodle: <DoodleSparkle className="w-8 h-8" color="var(--brand-orange)" secondaryColor="var(--brand-yellow)" />,
    },
    {
      num: '02',
      tag: 'Vocab & Movie Scraper',
      accentBg: 'var(--brand-mint)',
      accentText: '#0A0A0A',
      title: isTh ? 'พิมพ์คำศัพท์ & ดึงคลิปหนังภาษาอังกฤษ' : 'Enter Vocabulary & Queue Movie Scenes',
      desc: isTh
        ? 'กรอกคำศัพท์ที่ต้องการ หรือกดไอคอนลูกเต๋าเพื่อสุ่มสำนวนยอดฮิต กดปุ่ม "AI วิเคราะห์ & ดึงคลิป" ระบบจะสแกนหาซีนภาพยนตร์ฮอลลีวูดที่มีประโยคตรงกัน พร้อมแต่งประโยคตัวอย่างให้ทันที'
        : 'Type your word or click the random dice. Our engine queries authentic cinema lines containing that phrase, generating natural collocations and Thai phonetics.',
      doodle: <DoodleClapperboard className="w-9 h-9" accent="var(--brand-mint)" />,
    },
    {
      num: '03',
      tag: 'Visual Layout & Font',
      accentBg: 'var(--brand-yellow)',
      accentText: '#0A0A0A',
      title: isTh ? 'ปรับสัดส่วนภาพ สีพื้นหลัง และจัดฟอนต์' : 'Customize Aspect Ratio & Typography',
      desc: isTh
        ? 'เลือกสัดส่วน 9:16 สำหรับแนวตั้ง หรือ 16:9 แนวนอน ปรับสีพื้นหลังผ่าน Color Lab เลือกลายมือหรือฟอนต์มินิมอล และลากวางข้อความบนหน้าพรีวิวได้อย่างอิสระ'
        : 'Switch between 9:16 vertical and 16:9 widescreen. Refine solid backdrop tones, select playful Thai handwriting fonts, and drag elements on the canvas.',
      doodle: <DoodleScribble className="w-11 h-5" color="var(--brand-orange)" />,
    },
    {
      num: '04',
      tag: 'Direct MP4 Video Export',
      accentBg: 'var(--brand-violet)',
      accentText: '#FFFFFF',
      title: isTh ? 'ส่งออกวิดีโอ MP4 & แคปชั่นพร้อมโพสต์' : 'Render MP4 & Copy Social Caption',
      desc: isTh
        ? 'คลิกปุ่ม Export บนแถบเมนูบนสุด เครื่องยนต์ Python FFmpeg จะคอมไพล์วิดีโอทั้งสไลด์พร้อมเสียงให้ทันที พร้อมล้างไฟล์แคชส่วนเกินออกจากเซิร์ฟเวอร์อัตโนมัติ'
        : 'Click Export in the top header. The Python FFmpeg media compiler renders your complete card and movie playback into an MP4 file with automatic server cache pruning.',
      doodle: <DoodleCamera className="w-10 h-10" accent="var(--brand-violet)" />,
    },
  ];

  const featureHighlights = [
    {
      num: '01',
      label: isTh ? 'Multi-AI Engine' : 'Multi-AI Engine',
      title: isTh ? 'วิเคราะห์คำศัพท์ & สำนวนอัตโนมัติ' : 'Instant Idiom & Pattern Analysis',
      desc: isTh
        ? 'รองรับ Google Gemini, OpenAI, Claude, Groq และ DeepSeek สร้าง IPA คำอ่านไทย และประโยคตัวอย่างตามโครงสร้างบทหนังได้ทันที'
        : 'Connect Gemini, OpenAI, Claude, Groq, or DeepSeek to generate IPA phonetics, Thai readings, and authentic movie-pattern examples.',
      accent: 'var(--brand-orange)',
    },
    {
      num: '02',
      label: isTh ? 'Cinema Archive' : 'Cinema Archive',
      title: isTh ? 'คลังคลิปภาพยนตร์จริงพร้อมซับ' : 'Authentic Movie Dialogue Clips',
      desc: isTh
        ? 'ค้นหาฉากภาพยนตร์จริงที่พูดคำศัพท์นั้น พร้อมเลือกเข้าคิวเล่นต่อเนื่องและพรีวิวภาพกับเสียงในสตูดิโอได้ทันที'
        : 'Search real Hollywood movie clips matching your target vocabulary, preview instantly, and arrange them in a seamless playback queue.',
      accent: 'var(--brand-mint)',
    },
    {
      num: '03',
      label: isTh ? 'Creative Canvas' : 'Creative Canvas',
      title: isTh ? 'จัดวางอิสระ & ส่งออก MP4 ทันที' : 'Free-Drag Layout & Direct MP4 Export',
      desc: isTh
        ? 'สลับสัดส่วน 9:16 และ 16:9 แต่งฟอนต์ไทย-อังกฤษ และส่งออกเป็นวิดีโอ MP4 สำหรับ TikTok, Reels และ YouTube Shorts'
        : 'Switch 9:16 or 16:9 aspect ratios, style Thai & English typography freely, and render ready-to-post MP4 files for short-form platforms.',
      accent: 'var(--brand-violet)',
    },
  ];

  return (
    <div
      ref={mainContainerRef}
      style={{
        fontFamily: isTh ? "'Prompt', 'Sarabun', sans-serif" : "'Inter', -apple-system, sans-serif",
      }}
      className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)] transition-colors duration-200 relative overflow-x-clip"
    >
      {/* Deliberate Editorial Right-Side Soft Gray Composition Band */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-y-0 right-0 w-full lg:w-[54%] bg-[var(--brand-gray)] dark:bg-[#111111] editorial-dot-bg z-0"
      />

      {/* A. Editorial Navigation Header */}
      <nav className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-3">
        <div className="bg-[var(--bg-surface)] border-[1.5px] border-[var(--border-default)] rounded-2xl px-4 py-2.5 shadow-[var(--card-shadow)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative flex-shrink-0">
                <img
                  src="/icon.svg"
                  alt="MoovyEng Logo"
                  className="w-9 h-9 object-contain transition-transform duration-200 group-hover:-rotate-3"
                />
                <DoodleSparkle
                  className="w-3.5 h-3.5 absolute -top-1 -right-1"
                  color="var(--brand-orange)"
                  secondaryColor="var(--brand-yellow)"
                />
              </div>
              <div>
                <span className="editorial-display text-xl text-[var(--text-primary)] block leading-none">
                  MoovyEng
                </span>
                <span className="text-[10px] text-[var(--text-muted)] tracking-wider uppercase font-semibold">
                  Cinema Vocab Studio
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-1.5 pl-3 border-l border-[var(--border-subtle)]">
              <Link
                href="/"
                className="px-3 py-1 rounded-full text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)] transition flex items-center gap-1.5"
              >
                <i className="fa-solid fa-clapperboard text-[10px]" />
                <span>{isTh ? 'สตูดิโอ' : 'Studio'}</span>
              </Link>
              <span className="px-3 py-1 rounded-full bg-[var(--brand-ink)] dark:bg-[#EFEFEF] text-white dark:text-[#0A0A0A] text-xs font-bold flex items-center gap-1.5">
                <i className="fa-solid fa-circle-info text-[10px]" />
                <span>{isTh ? 'เกี่ยวกับ' : 'About'}</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={toggleLanguage}
              className="px-2.5 sm:px-3 h-9 rounded-full bg-[var(--bg-surface-subtle)] hover:bg-[#F4D018] text-[var(--text-primary)] hover:text-[#0A0A0A] border border-[var(--border-default)] text-xs font-bold transition t-btn-press flex-shrink-0"
              title={isTh ? 'Switch to English' : 'เปลี่ยนเป็นภาษาไทย'}
            >
              {lang.toUpperCase()}
            </button>

            {/* Primary Orange CTA */}
            <Link
              href="/"
              className="btn-ink-outline px-3 sm:px-4 h-9 rounded-full bg-[#F44E2B] hover:bg-[#E04220] text-white text-[11px] sm:text-xs font-bold flex items-center gap-1.5 whitespace-nowrap flex-shrink-0"
            >
              <span>{isTh ? 'เริ่มใช้งานเลย' : 'Launch Studio'}</span>
              <i className="fa-solid fa-arrow-right text-[10px]" />
            </Link>
          </div>
        </div>
      </nav>

      {/* B. Asymmetric Editorial Hero Section */}
      <header className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-10 pb-16 lg:pt-14 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Editorial Headline + CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2">
              <span className="doodle-sticker px-3 py-1 rounded-full bg-[var(--brand-lime)] text-[#0A0A0A] text-[11px] font-bold tracking-wide uppercase">
                <i className="fa-solid fa-film text-[10px]" />
                <span>Playful Cinema Studio</span>
              </span>
              <DoodleSparkle className="w-5 h-5" color="var(--brand-orange)" secondaryColor="var(--brand-yellow)" />
            </div>

            <h1 className="hero-title editorial-display text-3xl sm:text-5xl lg:text-[52px] text-[var(--text-primary)] leading-[1.24] py-1">
              {isTh ? (
                <>
                  สร้างคอนเทนต์สอนภาษาอังกฤษ{' '}
                  <span className="relative inline-block px-1.5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-1.5 h-3.5 sm:h-4 bg-[var(--brand-yellow)] -z-10 -rotate-1 rounded-sm"
                    />
                    จากซีนภาพยนตร์จริง
                  </span>{' '}
                  สู่โซเชียลมีเดีย
                </>
              ) : (
                <>
                  Craft English Video Lessons{' '}
                  <span className="relative inline-block px-1.5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-1.5 h-3.5 sm:h-4 bg-[var(--brand-yellow)] -z-10 -rotate-1 rounded-sm"
                    />
                    from Authentic Cinema Scenes
                  </span>
                </>
              )}
            </h1>

            <div className="w-40 -mt-3">
              <DoodleUnderline className="w-full h-3.5" color="var(--brand-orange)" variant="wave" />
            </div>

            <p className="hero-desc max-w-xl text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              {isTh
                ? 'MoovyEng รวมพลังของ Multi-AI, คลังคลิปหนังความละเอียดสูง และระบบเรนเดอร์วิดีโอ Full Canvas เพื่อสร้างคลิปสั้นสำหรับ TikTok, Reels และ YouTube Shorts ได้ในไม่กี่คลิก'
                : 'MoovyEng seamlessly fuses multi-vendor AI reasoning, high-definition Hollywood dialogue moments, and instant full-canvas video generation in your browser.'}
            </p>

            {/* Hero CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/"
                className="hero-cta-btn btn-ink-outline px-6 py-3 rounded-xl bg-[var(--brand-orange)] hover:bg-[var(--action-primary-hover)] text-white text-xs sm:text-sm font-bold flex items-center gap-2.5"
              >
                <i className="fa-solid fa-desktop text-xs" />
                <span>{isTh ? 'เปิดสตูดิโอบนคอม (Desktop)' : 'Launch Desktop Studio'}</span>
              </Link>
              <Link
                href="/edit"
                className="hero-cta-btn btn-ink-outline px-5 py-3 rounded-xl bg-[var(--bg-surface)] text-[var(--text-primary)] text-xs sm:text-sm font-bold flex items-center gap-2"
              >
                <i className="fa-solid fa-mobile-screen text-xs text-[var(--brand-violet)]" />
                <span>{isTh ? 'เปิดโหมดมือถือ (Mobile /edit)' : 'Open Mobile Interface'}</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Framed Product Visual + Cinema Doodles */}
          <div className="hero-visual lg:col-span-5 relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[400px]">
              {/* Surrounding Cinema Doodles (never covering core UI) */}
              <DoodleClapperboard
                className="w-12 h-12 absolute -top-6 -left-5 z-20 -rotate-12 hidden sm:block"
                accent="var(--brand-violet)"
              />
              <DoodleFilm
                className="w-24 h-14 absolute -bottom-6 -right-4 z-20 hidden sm:block"
                accent="var(--brand-pink)"
              />
              <DoodleStar
                className="w-7 h-7 absolute -top-4 right-8 z-20"
                fill="var(--brand-yellow)"
              />
              <DoodleArrow
                className="w-12 h-8 absolute top-1/2 -left-10 -translate-y-1/2 z-20 hidden xl:block"
                color="var(--brand-orange)"
                direction="right"
              />

              {/* Sticker Tag */}
              <div className="absolute -top-3 right-16 z-30 hidden sm:block">
                <DoodleSpeechBubble bg="var(--brand-pink)">
                  <span className="text-[11px] font-bold">9:16 &amp; 16:9 Ready!</span>
                </DoodleSpeechBubble>
              </div>

              {/* Clean Editorial Framed Product Screenshot */}
              <div className="rounded-3xl bg-[var(--bg-surface)] border-2 border-[#0A0A0A] dark:border-[#EFEFEF] shadow-[6px_6px_0px_#0A0A0A] dark:shadow-[6px_6px_0px_rgba(239,239,239,0.25)] overflow-hidden p-2.5">
                <div className="rounded-2xl overflow-hidden bg-[var(--brand-gray)] border border-[var(--border-subtle)] aspect-[4/3] flex items-center justify-center">
                  <img
                    src="/screenshots/studio_overview.webp"
                    alt="MoovyEng Studio Interface"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.src = '/screenshots/hero_studio_1440.png';
                    }}
                  />
                </div>
                <div className="px-2 pt-2.5 pb-1 flex items-center justify-between text-[11px]">
                  <span className="font-bold text-[var(--text-primary)] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[var(--brand-mint)] inline-block" />
                    MoovyEng Studio v2
                  </span>
                  <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[var(--brand-yellow)]/35 text-[var(--text-primary)] font-bold">
                    MP4 60FPS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* C. Interactive Product Showcase Carousel */}
      <section className="carousel-section relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#5EC4A5]/25 text-[var(--text-primary)] border border-[#5EC4A5]">
                {isTh ? 'Product Showcase' : 'Product Showcase'}
              </span>
              <DoodleScribble className="w-12 h-4" color="var(--brand-orange)" />
            </div>
            <h2 className="editorial-display text-2xl sm:text-4xl text-[var(--text-primary)] leading-[1.25]">
              {isTh ? 'ทัวร์ชมเครื่องมือและระบบการทำงานจริง' : 'Interactive System Tour & Workspace Gallery'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {isTh
                ? 'เลื่อนดูฟังก์ชันเด่นแต่ละส่วนที่ออกแบบมาเพื่อการผลิตคลิปอย่างมืออาชีพ'
                : 'Explore each synchronized module engineered for high-engagement educational content creation'}
            </p>
          </div>

          <DoodleReel className="w-10 h-10 hidden sm:block flex-shrink-0" accent="var(--brand-lime)" />
        </div>

        {/* Browser-Framed Carousel Master Card */}
        <div className="rounded-3xl overflow-hidden border-2 border-[#0A0A0A] dark:border-[var(--border-default)] bg-[var(--bg-surface)] shadow-[6px_6px_0px_rgba(10,10,10,0.12)]">
          {/* Top Window Chrome Bar */}
          <div className="px-4 sm:px-5 py-3 border-b border-[var(--border-subtle)] flex items-center justify-between bg-[var(--bg-surface-subtle)]">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[var(--brand-orange)] inline-block border border-[#0A0A0A]/30" />
              <span className="w-3 h-3 rounded-full bg-[var(--brand-yellow)] inline-block border border-[#0A0A0A]/30" />
              <span className="w-3 h-3 rounded-full bg-[var(--brand-mint)] inline-block border border-[#0A0A0A]/30" />
              <span className="text-[11px] font-mono text-[var(--text-muted)] ml-2 hidden sm:inline">
                https://moovyeng.vercel.app/
              </span>
            </div>

            <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-[var(--brand-lime)]/40 dark:bg-[var(--brand-lime)]/20 text-[var(--text-primary)] border border-[var(--border-subtle)]">
              {currentSlide.badge}
            </span>
          </div>

          {/* Carousel Slide Media Viewport */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-[var(--brand-gray)] dark:bg-[#0A0A0A] flex items-center justify-center group">
            <img
              src={currentSlide.img}
              alt={currentSlide.title}
              loading="eager"
              className="w-full h-full object-contain object-top transition-transform duration-300 group-hover:scale-[1.01]"
              onError={(e) => {
                e.currentTarget.src = currentSlide.fallback;
              }}
            />

            {/* Left / Right Carousel Controls */}
            <button
              type="button"
              onClick={handlePrevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border-[1.5px] border-[#0A0A0A] dark:border-[#EFEFEF] shadow-[2px_2px_0px_#0A0A0A] flex items-center justify-center hover:bg-[var(--brand-yellow)] hover:text-[#0A0A0A] transition t-btn-press"
              aria-label="Previous Slide"
            >
              <i className="fa-solid fa-chevron-left text-xs" />
            </button>
            <button
              type="button"
              onClick={handleNextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--bg-surface)] text-[var(--text-primary)] border-[1.5px] border-[#0A0A0A] dark:border-[#EFEFEF] shadow-[2px_2px_0px_#0A0A0A] flex items-center justify-center hover:bg-[var(--brand-yellow)] hover:text-[#0A0A0A] transition t-btn-press"
              aria-label="Next Slide"
            >
              <i className="fa-solid fa-chevron-right text-xs" />
            </button>
          </div>

          {/* Editorial Caption & Pagination Footer */}
          <div className="p-5 sm:p-7 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-[11px] font-mono font-bold text-[var(--brand-orange)] tracking-wider">
                {currentSlide.tag}
              </span>
              <h3 className="editorial-display text-lg sm:text-2xl text-[var(--text-primary)] leading-[1.3]">
                {currentSlide.title}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {currentSlide.desc}
              </p>
            </div>

            {/* Slide Pagination Dots */}
            <div className="flex items-center gap-1.5 self-start sm:self-center flex-shrink-0">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCarouselIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-200 ${
                    idx === carouselIndex
                      ? 'w-8 bg-[var(--brand-orange)] border border-[#0A0A0A]'
                      : 'w-2.5 bg-[var(--border-default)] hover:bg-[var(--text-secondary)]'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* D. Editorial Feature Pillars */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featureHighlights.map((feat) => (
            <div
              key={feat.num}
              className="card-magical rounded-2xl p-6 flex flex-col justify-between space-y-4"
            >
              <div className="flex items-center justify-between">
                <span
                  className="text-2xl font-mono font-extrabold leading-none"
                  style={{ color: feat.accent }}
                >
                  {feat.num}
                </span>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-subtle)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                  {feat.label}
                </span>
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-bold text-[var(--text-primary)] leading-snug">
                  {feat.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* E. Four-Step Workflow (Orange, Mint, Yellow, Violet small accents) */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div className="space-y-1.5">
            <h2 className="editorial-display text-2xl sm:text-4xl text-[var(--text-primary)] leading-[1.25]">
              {isTh ? 'วิธีใช้งาน MoovyEng อย่างละเอียดใน 4 ขั้นตอน' : 'How It Works: 4 Step-by-Step Walkthrough'}
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {isTh
                ? 'ตั้งแต่การเชื่อมต่อโมเดล AI จนถึงการบันทึกวิดีโอ MP4 คมชัดพร้อมลง TikTok และ Reels'
                : 'From connecting your preferred AI engine to rendering high-impact short videos in seconds'}
            </p>
          </div>
          <DoodleArrow className="w-12 h-8 hidden sm:block flex-shrink-0" color="var(--doodle-stroke)" direction="down-right" />
        </div>

        <div className="guide-cards-grid grid grid-cols-1 md:grid-cols-2 gap-5">
          {workflowSteps.map((step) => (
            <div
              key={step.num}
              className="guide-card-detail card-magical p-6 rounded-3xl space-y-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-10 h-10 rounded-xl border-[1.5px] border-[#0A0A0A] shadow-[2px_2px_0px_#0A0A0A] text-xs font-mono font-extrabold flex items-center justify-center"
                    style={{ backgroundColor: step.accentBg, color: step.accentText }}
                  >
                    {step.num}
                  </span>
                  <span className="text-[10px] uppercase font-mono font-semibold px-2.5 py-0.5 rounded-full bg-[var(--bg-surface-subtle)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                    {step.tag}
                  </span>
                </div>
                {step.doodle}
              </div>

              <h3 className="text-base font-bold text-[var(--text-primary)] leading-snug">
                {step.num}. {step.title}
              </h3>
              <p className="text-xs sm:text-[13px] text-[var(--text-secondary)] leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* F. Expressive Social Media CTA Section (TikTok & Instagram ONLY) */}
      <section className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="relative rounded-3xl bg-[#F3CEF1]/75 dark:bg-[var(--bg-surface)] border-2 border-[#0A0A0A] dark:border-[#F3CEF1] p-7 sm:p-10 shadow-[6px_6px_0px_#0A0A0A] dark:shadow-[6px_6px_0px_rgba(243,206,241,0.25)] overflow-hidden">
          <DoodlePopcorn className="w-12 h-14 absolute -bottom-1 right-6 opacity-90 hidden md:block" />
          <DoodleStar className="w-7 h-7 absolute top-5 left-6 hidden md:block" fill="var(--brand-yellow)" />
          <DoodleSparkle className="w-7 h-7 absolute top-6 right-10 hidden md:block" color="var(--brand-orange)" secondaryColor="var(--brand-lime)" />

          <div className="relative z-10 text-center space-y-4 max-w-2xl mx-auto">
            <span className="doodle-sticker px-3 py-1 rounded-full bg-[var(--brand-lime)] text-[#0A0A0A] text-[11px] font-bold">
              <i className="fa-solid fa-play text-[9px]" />
              <span>{isTh ? 'ผลงานจริงจากสตูดิโอ' : 'Real Studio Output'}</span>
            </span>

            <h3 className="editorial-display text-2xl sm:text-3xl text-[#0A0A0A] dark:text-[#EFEFEF] leading-[1.28]">
              {isTh ? 'ชมตัวอย่างคลิปวิดีโอที่สร้างจริงบนโซเชียลมีเดีย' : 'Explore Real Video Output on Social Channels'}
            </h3>

            <p className="text-xs sm:text-sm text-[#0A0A0A]/75 dark:text-[var(--text-secondary)] leading-relaxed">
              {isTh
                ? 'ติดตามผลงานคลิปวิดีโอสั้นสอนภาษาอังกฤษจากหนังที่เรนเดอร์ผ่านระบบ MoovyEng ได้ที่ช่องทางทางการของเรา:'
                : 'View educational video lessons generated directly from this studio on our official channels:'}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <a
                href="https://www.tiktok.com/@move0nyoung"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ink-outline px-5 py-3 rounded-xl bg-[#0A0A0A] text-white text-xs sm:text-sm font-bold hover:bg-[var(--brand-orange)] transition flex items-center gap-2.5"
              >
                <i className="fa-brands fa-tiktok text-sm" />
                <span>TikTok @move0nyoung</span>
              </a>
              <a
                href="https://www.instagram.com/move0nyoung/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ink-outline px-5 py-3 rounded-xl bg-[var(--brand-blue)] text-white text-xs sm:text-sm font-bold hover:bg-[var(--brand-violet)] transition flex items-center gap-2.5"
              >
                <i className="fa-brands fa-instagram text-sm" />
                <span>Instagram @move0nyoung</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* G. Clean Editorial Footer */}
      <footer className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-10 pb-14 border-t border-[var(--border-default)] flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div className="space-y-1.5">
          <div className="flex items-center justify-center sm:justify-start gap-2.5">
            <span className="editorial-display text-lg text-[var(--text-primary)]">
              MoovyEng
            </span>
            <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[var(--brand-mint)] text-[#0A0A0A] border border-[#0A0A0A] font-mono font-bold">
              Open Source
            </span>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            {isTh
              ? 'พัฒนาโดย Nawapawn เพื่อการศึกษาและสร้างสรรค์คอนเทนต์การเรียนรู้ภาษาอังกฤษ'
              : 'Crafted with passion by Nawapawn for educational and creative purposes.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href="https://github.com/nawapawn/MoovyEng"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ink-outline px-4 py-2 rounded-xl bg-[var(--bg-surface)] text-xs font-bold text-[var(--text-primary)] flex items-center gap-2"
          >
            <i className="fa-brands fa-github text-sm" />
            <span>{isTh ? 'ดูโค้ดบน GitHub' : 'View GitHub Repo'}</span>
          </a>
          <Link
            href="/"
            className="btn-ink-outline px-4 py-2 rounded-xl bg-[var(--brand-orange)] hover:bg-[var(--action-primary-hover)] text-white text-xs font-bold"
          >
            <span>{isTh ? 'ไปที่สตูดิโอ' : 'Launch Studio'}</span>
          </Link>
        </div>
      </footer>
    </div>
  );
}
