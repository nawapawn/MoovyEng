'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useVocab } from '../../context/VocabContext';

const REPO_URL = 'https://github.com/nawapawn/MoovyEng';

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
        ? 'รองรับ AI 7 ค่าย (Gemini, OpenAI, Claude, Groq, DeepSeek, Grok, Mistral) ตรวจจับคีย์และดึงโมเดลอัตโนมัติ พร้อมระบบสำรอง Offline'
        : '7 leading AI providers with auto key detection, live model discovery, and offline fallback.',
    },
    {
      num: '2',
      badgeClass: 'bg-[#90C9CB] text-[#373737]',
      title: isTh ? 'คำศัพท์ คลิปหนัง & จัดรูปแบบ' : 'Vocab, Clips & Typography',
      desc: isTh
        ? 'ดึงคลิปภาพยนตร์เสียงอังกฤษแท้ สร้างคำแปล คำอ่านไทย ไวยากรณ์ ประโยคตัวอย่าง และแต่งฟอนต์ สี เงา แอนิเมชัน'
        : 'Fetch authentic English movie scenes, generate Thai phonetics & examples, and style fonts, effects, and animations.',
    },
    {
      num: '3',
      badgeClass: 'bg-[#EAF8F9] text-[#373737] border border-[#373737]/30',
      title: isTh ? 'สัดส่วนภาพ สี & คิวคลิป' : 'Aspect Ratio, Color & Queue',
      desc: isTh
        ? 'สลับสัดส่วน 9:16, 4:5, 1:1, 16:9 เลือกสีพื้นหลัง ลากจัดตำแหน่งอิสระ และเรียงคิวคลิปเล่นต่อเนื่อง'
        : 'Switch 9:16, 4:5, 1:1, or 16:9 instantly, pick backdrop tones, drag freely, and sequence clip queues.',
    },
    {
      num: '4',
      badgeClass: 'bg-[#373737] text-white dark:bg-[#D9282D]',
      title: isTh ? 'โปรไฟล์ แคปชั่น & ส่งออก MP4' : 'Profile, Caption & Export',
      desc: isTh
        ? 'ตั้งค่าชื่อช่อง รูปโปรไฟล์ สร้างแคปชั่นไวรัลพร้อมแฮชแท็ก และส่งออกภาพนิ่ง PNG หรือวิดีโอ MP4 60fps'
        : 'Customize channel avatar & handle, craft viral social captions, and export high-res PNG or MP4 videos.',
    },
  ];

  const desktopSlides = [
    {
      id: 'desktop_light',
      num: '01',
      tag: isTh ? '01 / เดสก์ท็อปโหมดสว่าง (Light-First)' : '01 / DESKTOP STUDIO (LIGHT)',
      title: isTh ? 'สตูดิโอ 2 คอลัมน์ ออกแบบพร้อมพรีวิวสด' : 'Two-Column Realtime Creative Studio',
      desc: isTh
        ? 'หน้าจอหลัก (/) จัดวางแคนวาสพรีวิวมือถือตรึงไว้ด้านซ้าย พร้อมแถบเครื่องมือ 4 ขั้นตอนด้านขวา ค้นหาเครื่องมือ Undo/Redo สลับภาษา TH/EN และสลับธีมได้ทันที'
        : 'Main workspace (/) pins the live phone preview on the left alongside 4 synchronized workflow cards, quick search, Undo/Redo, TH/EN toggle, and theme switcher.',
      img: '/screenshots/desktop_studio_light.png',
    },
    {
      id: 'desktop_dark',
      num: '02',
      tag: isTh ? '02 / เดสก์ท็อปโหมดมืด (Dark Mode)' : '02 / DESKTOP STUDIO (DARK)',
      title: isTh ? 'โหมดมืดสบายตา ตัดสีคมชัดทุกจุด' : 'High-Contrast Charcoal Dark Mode',
      desc: isTh
        ? 'สลับเป็นโหมดมืดได้จากปุ่มพระจันทร์บน Header ใช้พื้นผิว Charcoal ตัดกับตัวอักษร Ice Blue และไฮไลต์ Bloom Red / Aqua อ่านง่ายไม่แสบตา'
        : 'Toggle into Dark Mode from the top header — deep Charcoal surfaces paired with crisp Ice Blue typography and Bloom Red / Aqua accents.',
      img: '/screenshots/desktop_studio_dark.png',
    },
    {
      id: 'step1_ai',
      num: '03',
      tag: isTh ? '03 / ขั้นตอนที่ 1: โมเดล AI & API Key' : '03 / STEP 1: MULTI-PROVIDER AI',
      title: isTh ? 'เชื่อมต่อ AI 7 ค่าย ตรวจจับคีย์อัตโนมัติ' : '7 AI Providers with Auto Key Detection',
      desc: isTh
        ? 'รองรับ Google Gemini, OpenAI, Anthropic Claude, Groq, DeepSeek, xAI Grok และ Mistral เพียงวาง API Key ระบบจะตรวจจับค่ายและดึงรายชื่อโมเดลที่ใช้งานได้ให้ทันที'
        : 'Supports Google Gemini, OpenAI, Claude, Groq, DeepSeek, xAI Grok, and Mistral. Paste any API key for automatic provider detection and live model loading.',
      img: '/screenshots/feature_step1_ai.png',
    },
    {
      id: 'step2_vocab',
      num: '04',
      tag: isTh ? '04 / ขั้นตอนที่ 2: คำศัพท์ คลิปหนัง & แต่งตัวอักษร' : '04 / STEP 2: VOCAB, CLIPS & TYPOGRAPHY',
      title: isTh ? 'ดึงคลิปหนังแท้ + แต่งฟอนต์ สี และประโยคตัวอย่าง' : 'Real Movie Clips + Rich Typography Suite',
      desc: isTh
        ? 'กรอกคำศัพท์หรือสุ่มสำนวนไวรัล ระบบจะดึงคลิปภาพยนตร์เสียงอังกฤษจริง พร้อมสร้างคำแปล คำอ่านไทย ไวยากรณ์ ประโยคตัวอย่าง 2 แบบ และแถบจัดแต่งฟอนต์/ขนาด/สี/เอฟเฟกต์'
        : 'Enter any vocabulary or roll viral idioms to fetch real English movie scenes, generate meanings, Thai phonetics, grammar notes, example sentences, and customize fonts/styles.',
      img: '/screenshots/feature_step2_vocab.png',
    },
    {
      id: 'step3_ratio',
      num: '05',
      tag: isTh ? '05 / ขั้นตอนที่ 3: สัดส่วนภาพ สี & คิวคลิป' : '05 / STEP 3: RATIO, BACKDROP & QUEUE',
      title: isTh ? 'สลับสัดส่วน 9:16 / 16:9 และเรียงคิวคลิปต่อเนื่อง' : 'Instant Aspect Ratio, Backdrop & Clip Queue',
      desc: isTh
        ? 'เลือกสัดส่วนวิดีโอสำหรับ TikTok/Reels/Shorts (9:16), IG Feed (4:5), Square (1:1) หรือ YouTube (16:9) ปรับสีพื้นหลัง รีเซ็ตตำแหน่ง และจัดลำดับคิวคลิปเล่นต่อเนื่องได้'
        : 'Switch between 9:16, 4:5, 1:1, and 16:9 frames, customize backdrop hex colors, manage sequential movie clip queues, and clean temporary media cache.',
      img: '/screenshots/feature_step3_ratio.png',
    },
    {
      id: 'step4_social',
      num: '06',
      tag: isTh ? '06 / ขั้นตอนที่ 4: โปรไฟล์ & แคปชั่นโซเชียล' : '06 / STEP 4: PROFILE & VIRAL CAPTION',
      title: isTh ? 'ปรับโปรไฟล์ช่อง และสร้างแคปชั่นพร้อมโพสต์' : 'Channel Branding & Social Caption Generator',
      desc: isTh
        ? 'อัปโหลดรูปโปรไฟล์หรือใส่ URL ตั้งชื่อ @username ของช่อง เลือกสไตล์แคปชั่น (สายความรู้ / สายบันเทิง) แล้วกดสร้างใหม่หรือคัดลอกไปโพสต์ได้ทันที'
        : 'Upload a custom avatar, set your channel @handle, switch between educational or viral caption tones, and copy ready-to-post descriptions in one click.',
      img: '/screenshots/feature_step4_social.png',
    },
    {
      id: 'export_modal',
      num: '07',
      tag: isTh ? '07 / หน้าต่างส่งออก (Export Studio)' : '07 / EXPORT STUDIO MODAL',
      title: isTh ? 'ส่งออกภาพนิ่ง PNG และวิดีโอ MP4 คุณภาพสูง' : 'High-Resolution PNG & FFmpeg MP4 Export',
      desc: isTh
        ? 'หน้าต่าง Export รองรับทั้งการบันทึกภาพนิ่งแฟลชการ์ดความละเอียดสูง และการเรนเดอร์วิดีโอ MP4 รวมเสียงคลิปหนังและเลเยอร์ข้อความด้วย Python/FFmpeg Engine'
        : 'Export crisp flashcard PNG snapshots or render full MP4 videos combining movie audio, backdrop, and typography layers via the FFmpeg engine.',
      img: '/screenshots/feature_export_modal.png',
    },
  ];

  const activeSlide = desktopSlides[carouselIndex];
  const handlePrevSlide = () => setCarouselIndex((prev) => (prev === 0 ? desktopSlides.length - 1 : prev - 1));
  const handleNextSlide = () => setCarouselIndex((prev) => (prev === desktopSlides.length - 1 ? 0 : prev + 1));

  return (
    <div className="min-h-screen bg-[#EAF8F9] dark:bg-[#1F1F1F] text-[#373737] dark:text-[#EAF8F9] selection:bg-[#D9282D] selection:text-white transition-colors duration-300 overflow-x-clip relative">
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

      {/* Sticky Unified Navigation */}
      <div className="fixed top-3 left-0 right-0 z-50 px-4 sm:px-6">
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

          <div className="hidden lg:flex items-center gap-6">
            <a href="#workflow" className="text-xs font-medium text-[#5A6B6C] dark:text-[#90C9CB] hover:text-[#D9282D] transition">
              {isTh ? '4 ขั้นตอน' : '4 Steps'}
            </a>
            <a href="#showcase" className="text-xs font-medium text-[#5A6B6C] dark:text-[#90C9CB] hover:text-[#D9282D] transition">
              {isTh ? 'ฟีเจอร์เดสก์ท็อป' : 'Desktop Features'}
            </a>
            <a href="#mobile" className="text-xs font-medium text-[#5A6B6C] dark:text-[#90C9CB] hover:text-[#D9282D] transition">
              {isTh ? 'โหมดมือถือ' : 'Mobile Studio'}
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5A6B6C] dark:text-[#90C9CB] hover:text-[#D9282D] transition"
            >
              <i className="fa-brands fa-github text-sm" />
              <span>GitHub Repo</span>
            </a>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="lg:hidden w-9 h-9 rounded-full bg-[#EAF8F9] dark:bg-[#373737] text-[#373737] dark:text-[#EAF8F9] border border-[#90C9CB] dark:border-[#90C9CB]/40 hover:border-[#D9282D] flex items-center justify-center transition t-btn-press"
              title="GitHub Repository"
              aria-label="GitHub Repository"
            >
              <i className="fa-brands fa-github text-sm" />
            </a>

            <button
              type="button"
              onClick={toggleLanguage}
              className="px-2.5 py-1.5 rounded-full text-xs font-semibold bg-[#EAF8F9] dark:bg-[#373737] text-[#373737] dark:text-[#EAF8F9] border border-[#90C9CB] dark:border-[#90C9CB]/40 hover:border-[#D9282D] transition t-btn-press"
            >
              {lang.toUpperCase()}
            </button>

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
      <section className="relative z-10 pt-28 pb-12 sm:pt-32 sm:pb-16 px-6">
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

          <p className="text-base sm:text-lg text-[#5A6B6C] dark:text-[#90C9CB] max-w-2xl mx-auto mb-8 leading-relaxed">
            {isTh
              ? 'เปลี่ยนฉากภาพยนตร์ภาษาอังกฤษจริง ให้กลายเป็นวิดีโอสั้นและแฟลชการ์ดสอนคำศัพท์ระดับมืออาชีพสำหรับ TikTok, Reels และ Shorts ครบทั้ง Desktop และ Mobile'
              : 'Turn authentic English movie scenes into unforgettable short-form vocabulary videos and flashcards for TikTok, Reels, and Shorts — on both Desktop and Mobile.'}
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

            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#373737]/25 dark:border-[#90C9CB]/35 bg-[#373737] dark:bg-[#2B2B2B] text-white dark:text-[#EAF8F9] text-sm font-semibold hover:bg-[#D9282D] hover:border-[#D9282D] transition t-btn-press"
            >
              <i className="fa-brands fa-github text-sm" />
              <span>{isTh ? 'ดูซอร์สโค้ด (GitHub)' : 'View GitHub Repo'}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-mono uppercase tracking-widest text-[#5A6B6C] dark:text-[#90C9CB]/80">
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

      {/* Unified 4-Step Workflow Strip */}
      <section id="workflow" className="relative z-10 py-10 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="editorial-display text-3xl sm:text-4xl text-[#373737] dark:text-[#EAF8F9]">
              {isTh ? '4 ขั้นตอนจบในหน้าจอเดียว' : '4 Synchronized Studio Steps'}
            </h2>
            <p className="text-sm text-[#5A6B6C] dark:text-[#90C9CB] mt-2">
              {isTh
                ? 'ลำดับการทำงานและระบบสีเชื่อมโยงกับหน้าสตูดิโอจริงทั้งโหมดสว่างและโหมดมืด'
                : 'Workflow order and color coding match the live Studio across Light and Dark modes.'}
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

      {/* Interactive Desktop Showcase (All 7 Live Captures) */}
      <section id="showcase" className="relative z-10 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white dark:bg-[#2B2B2B] border border-[#90C9CB]/50 dark:border-[#90C9CB]/25 rounded-3xl p-5 sm:p-7 shadow-[0_8px_30px_rgba(55,55,55,0.06)]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
              <div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#D9282D] font-bold">
                  {activeSlide.tag}
                </span>
                <h2 className="editorial-display text-2xl sm:text-3xl text-[#373737] dark:text-[#EAF8F9] mt-1">
                  {activeSlide.title}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {desktopSlides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setCarouselIndex(idx)}
                    className={`px-2.5 py-1 rounded-full text-xs font-mono font-semibold transition ${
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

            <div className="rounded-2xl overflow-hidden border border-[#90C9CB]/40 bg-[#EAF8F9]/50 dark:bg-[#1F1F1F] flex justify-center">
              <img
                src={activeSlide.img}
                alt={activeSlide.title}
                className="w-full max-h-[620px] object-contain"
              />
            </div>

            <p className="mt-4 text-sm text-[#5A6B6C] dark:text-[#90C9CB] leading-relaxed">{activeSlide.desc}</p>
          </div>
        </div>
      </section>

      {/* Mobile Experience & Live Phone Canvas Section */}
      <section id="mobile" className="relative z-10 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#D9282D] font-bold">
              {isTh ? 'MOBILE & LIVE CANVAS' : 'MOBILE & LIVE CANVAS'}
            </span>
            <h2 className="editorial-display text-3xl sm:text-5xl text-[#373737] dark:text-[#EAF8F9] mt-1">
              {isTh ? 'ใช้งานลื่นไหลทั้ง' : 'Crafted for'}{' '}
              <span className="italic text-[#D9282D]">{isTh ? 'มือถือและพรีวิวสด' : 'Mobile & Live Canvas'}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Phone Canvas Close-up */}
            <div className="bg-white dark:bg-[#2B2B2B] border border-[#90C9CB]/50 dark:border-[#90C9CB]/25 rounded-3xl p-5 shadow-md flex flex-col">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#D9282D] font-bold mb-1">
                {isTh ? 'LIVE PHONE CANVAS' : 'LIVE PHONE CANVAS'}
              </span>
              <h3 className="font-semibold text-base text-[#373737] dark:text-[#EAF8F9] mb-2">
                {isTh ? 'พรีวิวการ์ดคำศัพท์แบบเรียลไทม์' : 'Interactive Draggable Preview'}
              </h3>
              <p className="text-xs text-[#5A6B6C] dark:text-[#90C9CB] mb-4 leading-relaxed">
                {isTh
                  ? 'ลากจัดวางทุกองค์ประกอบบนหน้าจอได้อย่างอิสระ พร้อมเส้นไกด์ระยะ เล่นคลิปหนังจริง และปุ่มรีเซ็ตตำแหน่ง'
                  : 'Drag and arrange every text block freely with distance guides, live movie playback, and instant position reset.'}
              </p>
              <div className="mt-auto rounded-2xl overflow-hidden border border-[#90C9CB]/40 bg-[#EAF8F9]/50 dark:bg-[#1F1F1F] flex justify-center p-2">
                <img
                  src="/screenshots/feature_phone_canvas.png"
                  alt="Live Phone Canvas"
                  className="max-h-[420px] w-auto object-contain rounded-xl"
                />
              </div>
            </div>

            {/* Mobile Preview (/) */}
            <div className="bg-white dark:bg-[#2B2B2B] border border-[#90C9CB]/50 dark:border-[#90C9CB]/25 rounded-3xl p-5 shadow-md flex flex-col">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#D9282D] font-bold mb-1">
                {isTh ? 'MOBILE PREVIEW (/)' : 'MOBILE PREVIEW (/)'}
              </span>
              <h3 className="font-semibold text-base text-[#373737] dark:text-[#EAF8F9] mb-2">
                {isTh ? 'หน้าพรีวิวเต็มจอบนสมาร์ตโฟน' : 'Fullscreen Mobile Preview'}
              </h3>
              <p className="text-xs text-[#5A6B6C] dark:text-[#90C9CB] mb-4 leading-relaxed">
                {isTh
                  ? 'เมื่อเปิดบนมือถือ หน้าแรกจะแสดงแคนวาสวิดีโอเต็มจอให้เช็กความสวยงามก่อนโพสต์ พร้อมปุ่มสลับเข้าโหมดแก้ไขทันที'
                  : 'On mobile screens, the home view renders the video canvas fullscreen with a direct button to open the touch editor.'}
              </p>
              <div className="mt-auto rounded-2xl overflow-hidden border border-[#90C9CB]/40 bg-[#EAF8F9]/50 dark:bg-[#1F1F1F] flex justify-center p-2">
                <img
                  src="/screenshots/mobile_preview.png"
                  alt="Mobile Preview"
                  className="max-h-[420px] w-auto object-contain rounded-xl"
                />
              </div>
            </div>

            {/* Mobile Editor (/edit) */}
            <div className="bg-white dark:bg-[#2B2B2B] border border-[#90C9CB]/50 dark:border-[#90C9CB]/25 rounded-3xl p-5 shadow-md flex flex-col">
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#D9282D] font-bold mb-1">
                {isTh ? 'MOBILE STUDIO (/edit)' : 'MOBILE STUDIO (/edit)'}
              </span>
              <h3 className="font-semibold text-base text-[#373737] dark:text-[#EAF8F9] mb-2">
                {isTh ? 'สตูดิโอแก้ไขสำหรับนิ้วโป้งโดยเฉพาะ' : 'Thumb-Friendly Mobile Editor'}
              </h3>
              <p className="text-xs text-[#5A6B6C] dark:text-[#90C9CB] mb-4 leading-relaxed">
                {isTh
                  ? 'แถบเมนูด้านล่าง (Bottom Nav) รวมปุ่มข้าม Step 1–4, Undo/Redo, สลับธีม, สลับภาษา และ Export วิดีโอไว้ในระยะนิ้วโป้ง'
                  : 'Floating bottom navigation packs Step 1–4 jumps, Undo/Redo, theme & language toggles, and direct MP4 export.'}
              </p>
              <div className="mt-auto rounded-2xl overflow-hidden border border-[#90C9CB]/40 bg-[#EAF8F9]/50 dark:bg-[#1F1F1F] flex justify-center p-2">
                <img
                  src="/screenshots/mobile_editor.png"
                  alt="Mobile Editor"
                  className="max-h-[420px] w-auto object-contain rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2-Column Signature Cards (Bloom Red & Charcoal) */}
      <section className="relative z-10 py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#D9282D] text-white rounded-3xl p-8 sm:p-10 flex flex-col justify-between min-h-[300px] shadow-xl">
            <div className="flex justify-between items-start">
              <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
                <i className="fa-solid fa-wand-magic-sparkles text-white text-base" />
              </div>
              <span className="text-white font-mono text-xs border border-white/30 px-3 py-1 rounded-full">01</span>
            </div>
            <div className="mt-8">
              <h3 className="editorial-display text-3xl text-white mb-3 leading-tight">
                {isTh ? 'AI 7 ค่าย & คลิปหนังจริง' : 'Multi-AI & Cinema Clips'}
              </h3>
              <p className="text-white/85 text-sm sm:text-base leading-relaxed">
                {isTh
                  ? 'ดึงคลิปภาพยนตร์เสียงภาษาอังกฤษแท้ พร้อม AI วิเคราะห์คำศัพท์ คำอ่านไทย และแต่งประโยคตัวอย่างสั้นกระชับอัตโนมัติ'
                  : 'Fetch authentic English movie scenes and let 7 leading AI providers craft crisp definitions, Thai phonetics, and example sentences.'}
              </p>
            </div>
          </div>

          <div className="bg-[#373737] dark:bg-[#2B2B2B] text-[#EAF8F9] border border-[#90C9CB]/40 rounded-3xl p-8 sm:p-10 flex flex-col justify-between min-h-[300px] shadow-xl">
            <div className="flex justify-between items-start">
              <div className="w-11 h-11 rounded-full bg-[#90C9CB]/15 flex items-center justify-center">
                <i className="fa-brands fa-github text-[#90C9CB] text-lg" />
              </div>
              <span className="text-[#90C9CB] font-mono text-xs border border-[#90C9CB]/35 px-3 py-1 rounded-full">02</span>
            </div>
            <div className="mt-8">
              <h3 className="editorial-display text-3xl text-[#EAF8F9] mb-3 leading-tight">
                {isTh ? 'โอเพนซอร์ส & พร้อมรันเองได้' : 'Open Source & Self-Hostable'}
              </h3>
              <p className="text-[#90C9CB] text-sm sm:text-base leading-relaxed mb-5">
                {isTh
                  ? 'ดูซอร์สโค้ดทั้งหมด คู่มือการติดตั้ง Docker / Railway และระบบ Python FFmpeg Engine ได้ที่ GitHub Repository'
                  : 'Explore the full Next.js, Node Media Proxy, and Python FFmpeg Video Engine source code on GitHub.'}
              </p>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D9282D] text-white text-xs font-semibold hover:bg-[#B81F24] transition t-btn-press"
              >
                <i className="fa-brands fa-github text-sm" />
                <span>github.com/nawapawn/MoovyEng</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-[10px]" />
              </a>
            </div>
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
            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#5A6B6C] dark:text-[#90C9CB]">
              <Link href="/" className="hover:text-[#D9282D] transition">
                {isTh ? 'สตูดิโอเดสก์ท็อป' : 'Desktop Studio'}
              </Link>
              <Link href="/edit" className="hover:text-[#D9282D] transition">
                {isTh ? 'สตูดิโอมือถือ' : 'Mobile Studio'}
              </Link>
              <a
                href={REPO_URL}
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
