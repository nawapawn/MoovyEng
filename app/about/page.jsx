'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useVocab } from '../../context/VocabContext';

export default function AboutLandingPage() {
  const { theme, toggleTheme } = useVocab();
  const [lang, setLang] = useState('th');
  const [scrolled, setScrolled] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [carouselIndex, setCarouselIndex] = useState(0);
  const heroRef = useRef(null);
  const cardDownRef = useRef(null);
  const cardUpRef = useRef(null);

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

  // Live Clock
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

  // Scroll effects: Navbar shrink, Hero parallax, Card parallax, IntersectionObserver reveals
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);

      if (heroRef.current && y < 900) {
        heroRef.current.style.transform = `translateY(${y * 0.28}px)`;
        heroRef.current.style.opacity = String(Math.max(0, 1 - y / 580));
      }
      if (cardDownRef.current) {
        cardDownRef.current.style.transform = `translateY(${Math.min(40, y * 0.03)}px)`;
      }
      if (cardUpRef.current) {
        cardUpRef.current.style.transform = `translateY(${Math.max(-40, y * -0.03)}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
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
      img: '/screenshots/hero_studio_1440.png',
    },
    {
      id: 'step1_ai',
      tag: isTh ? '02 / สมองกล AI 7 ค่าย' : '02 / MULTI-PROVIDER AI',
      title: isTh ? 'รองรับ Gemini, OpenAI, Claude, Groq และอีกมากมาย' : '7 Leading AI Providers with Auto-Detection',
      desc: isTh
        ? 'วาง API Key แล้วระบบตรวจจับค่ายและดึงรายชื่อโมเดลให้อัตโนมัติ พร้อมระบบสำรองคำศัพท์แบบ Offline เมื่อไม่ใช้คีย์'
        : 'Paste your API key for instant provider detection and live model discovery, backed by a zero-AI offline vocabulary engine.',
      img: '/screenshots/section_step1_ai.png',
    },
    {
      id: 'step2_vocab',
      tag: isTh ? '03 / คลิปภาพยนตร์จริง' : '03 / REAL MOVIE CLIPS',
      title: isTh ? 'ดึงคลิปเสียงภาษาอังกฤษแท้จากภาพยนตร์ดัง' : 'Verified Cinema Clips & Contextual Sentences',
      desc: isTh
        ? 'ค้นหาคลิปจากฐานข้อมูลภาพยนตร์จริง เล่นเสียงต้นฉบับแบบเรียลไทม์ พร้อมให้ AI แต่งประโยคตัวอย่างสั้นกระชับจำง่าย'
        : 'Search authentic movie scenes with original English audio and craft memorable short example sentences directly from the clip.',
      img: '/screenshots/section_step2_vocab.png',
    },
    {
      id: 'step3_ratio',
      tag: isTh ? '04 / สัดส่วนภาพ & คิวคลิป' : '04 / RATIO & QUEUE ENGINE',
      title: isTh ? 'สลับ 9:16 / 16:9 และส่งออกวิดีโอ MP4' : 'Instant Reframe & FFmpeg MP4 Export',
      desc: isTh
        ? 'เลือกสัดส่วนสำหรับ TikTok, Reels, Shorts หรือ YouTube จัดลำดับคิวคลิปเล่นต่อเนื่อง และเรนเดอร์เป็นไฟล์ MP4 พร้อมโพสต์'
        : 'Switch seamlessly between 9:16 portrait and 16:9 widescreen, arrange clip queues, and export ready-to-post MP4 videos.',
      img: '/screenshots/section_step3_ratio.png',
    },
  ];

  const activeSlide = slides[carouselIndex];

  return (
    <div className="min-h-screen bg-[#EAF8F9] dark:bg-[#1F1F1F] text-[#373737] dark:text-[#EAF8F9] selection:bg-[#D9282D] selection:text-white transition-colors duration-300 overflow-x-hidden relative">
      {/* Subtle Noise Texture Overlay */}
      <div
        className="fixed inset-0 z-50 pointer-events-none opacity-[0.035] dark:opacity-[0.05] mix-blend-overlay"
        style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }}
      />

      {/* Sticky Editorial Navigation */}
      <nav
        id="main-nav"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'py-3.5 bg-[#EAF8F9]/85 dark:bg-[#1F1F1F]/85 backdrop-blur-md border-b border-[#90C9CB]/40 dark:border-[#90C9CB]/20 shadow-sm'
            : 'py-7 bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group">
            <img src="/icon.svg" alt="MoovyEng Logo" className="w-8 h-8 object-contain" />
            <span className="text-2xl font-bold tracking-tighter font-serif text-[#373737] dark:text-[#EAF8F9]">
              MoovyEng.
            </span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            <a
              href="#expertise"
              className="text-sm text-[#5A6B6C] dark:text-[#90C9CB] hover:text-[#D9282D] dark:hover:text-white transition-colors duration-300"
            >
              {isTh ? 'แนวคิด' : 'Expertise'}
            </a>
            <a
              href="#works"
              className="text-sm text-[#5A6B6C] dark:text-[#90C9CB] hover:text-[#D9282D] dark:hover:text-white transition-colors duration-300"
            >
              {isTh ? 'ความสามารถหลัก' : 'Capabilities'}
            </a>
            <a
              href="#showcase"
              className="text-sm text-[#5A6B6C] dark:text-[#90C9CB] hover:text-[#D9282D] dark:hover:text-white transition-colors duration-300"
            >
              {isTh ? 'หน้าจอสตูดิโอ' : 'Studio Showcase'}
            </a>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLanguage}
              className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/80 dark:bg-[#373737] text-[#373737] dark:text-[#EAF8F9] border border-[#90C9CB] dark:border-[#90C9CB]/40 hover:border-[#D9282D] transition"
            >
              {lang.toUpperCase()}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="w-9 h-9 rounded-full bg-white/80 dark:bg-[#373737] text-[#373737] dark:text-[#90C9CB] border border-[#90C9CB] dark:border-[#90C9CB]/40 hover:border-[#D9282D] flex items-center justify-center transition"
              title={isTh ? (theme === 'dark' ? 'โหมดสว่าง' : 'โหมดมืด') : theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
            >
              <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'} text-xs`} />
            </button>

            <Link
              href="/"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold bg-[#D9282D] text-white hover:bg-[#B81F24] hover:scale-105 transition-all duration-300 shadow-md"
            >
              {isTh ? 'เปิดสตูดิโอ' : 'Launch Studio'}
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20">
        {/* Background Atmosphere Orbs */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
          <div
            className="absolute -top-32 -left-32 w-[45vw] h-[45vw] max-w-[650px] max-h-[650px] rounded-full opacity-55 dark:opacity-20 blur-3xl animate-pulse"
            style={{ background: 'radial-gradient(circle, #90C9CB 0%, transparent 70%)' }}
          />
          <div
            className="absolute top-1/3 -right-24 w-[40vw] h-[40vw] max-w-[560px] max-h-[560px] rounded-full opacity-20 dark:opacity-15 blur-3xl"
            style={{ background: 'radial-gradient(circle, #D9282D 0%, transparent 70%)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#EAF8F9] dark:to-[#1F1F1F]" />
        </div>

        {/* Hero Content */}
        <div className="max-w-5xl mx-auto px-6 relative z-20 text-center flex flex-col items-center justify-center">
          <div ref={heroRef} className="max-w-4xl mx-auto transition-transform duration-100 will-change-transform">
            <div
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-700 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#90C9CB] dark:border-[#90C9CB]/40 bg-white/70 dark:bg-[#2B2B2B]/80 backdrop-blur-sm text-xs font-medium tracking-wider uppercase text-[#373737] dark:text-[#90C9CB] mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#D9282D] animate-pulse" />
              <span>{isTh ? 'AI Vocab & Movie Clip Studio' : 'AI Vocab & Movie Clip Studio'}</span>
            </div>

            <h1
              data-reveal
              className="opacity-0 translate-y-8 transition-all duration-700 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium leading-[1.06] tracking-tight mb-6 font-serif text-[#373737] dark:text-[#EAF8F9]"
            >
              MoovyEng. <br />
              <span className="italic font-light text-[#D9282D]">
                {isTh ? 'สตูดิโอวิดีโอภาษาอังกฤษ' : 'The cinema vocab studio.'}
              </span>
            </h1>

            <p
              data-reveal
              style={{ transitionDelay: '150ms' }}
              className="opacity-0 translate-y-8 transition-all duration-700 text-base md:text-xl text-[#5A6B6C] dark:text-[#90C9CB] max-w-2xl mx-auto mb-12 font-light leading-relaxed"
            >
              {isTh
                ? 'เปลี่ยนฉากภาพยนตร์ภาษาอังกฤษจริง ให้กลายเป็นวิดีโอสั้นและแฟลชการ์ดสอนคำศัพท์ระดับมืออาชีพสำหรับ TikTok, Reels และ Shorts ในไม่กี่คลิก'
                : 'Turn authentic English movie scenes into unforgettable short-form vocabulary videos and flashcards for TikTok, Reels, and Shorts.'}
            </p>

            <div
              data-reveal
              style={{ transitionDelay: '300ms' }}
              className="opacity-0 translate-y-8 transition-all duration-700 flex flex-col items-center gap-6"
            >
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/"
                  className="relative group inline-flex items-center gap-3 px-8 py-3.5 rounded-full bg-[#D9282D] text-white text-sm font-semibold uppercase tracking-widest hover:bg-[#B81F24] hover:scale-105 transition-all duration-300 shadow-lg shadow-[#D9282D]/25"
                >
                  <span>{isTh ? 'เข้าสู่สตูดิโอเดสก์ท็อป' : 'Enter Desktop Studio'}</span>
                  <i className="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/edit"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#90C9CB] dark:border-[#90C9CB]/40 bg-white/80 dark:bg-[#2B2B2B] text-[#373737] dark:text-[#EAF8F9] text-sm font-semibold hover:border-[#D9282D] transition-all duration-300"
                >
                  <i className="fa-solid fa-mobile-screen text-xs text-[#D9282D]" />
                  <span>{isTh ? 'โหมดมือถือ (/edit)' : 'Mobile Studio'}</span>
                </Link>
              </div>

              <div className="flex items-center gap-4 text-[11px] text-[#5A6B6C] dark:text-[#90C9CB]/70 uppercase tracking-widest mt-6 font-mono">
                <span>{currentTime || '11:11 PM'}</span>
                <span className="w-px h-3 bg-[#90C9CB]" />
                <span>BKK, TH • V2.0</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section id="expertise" className="py-28 relative border-t border-[#90C9CB]/35 dark:border-[#90C9CB]/15">
        <div className="max-w-5xl mx-auto px-6">
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl lg:text-6xl leading-tight font-serif text-[#373737] dark:text-[#EAF8F9] mb-8">
              {isTh
                ? 'เรียนรู้คำศัพท์จากบริบทจริง ที่คนดูจำได้ตั้งแต่ครั้งแรกที่เห็น'
                : 'We craft the cinematic context where vocabulary truly sticks.'}
            </h2>
            <p className="text-lg md:text-2xl text-[#5A6B6C] dark:text-[#90C9CB] leading-relaxed font-light">
              {isTh
                ? 'ลดขั้นตอนตัดต่อที่ยุ่งยาก เหลือเพียงพื้นที่สร้างสรรค์ที่สะอาดตา พร้อม AI และคลิปหนังแท้ในหน้าจอเดียว'
                : 'Elegance is clarity. We strip away editing friction so your English content resonates immediately.'}
            </p>
          </div>

          {/* Platform Strip */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center opacity-60 dark:opacity-50">
            <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 font-bold text-lg md:text-xl tracking-widest">
              TIKTOK
            </div>
            <div
              data-reveal
              style={{ transitionDelay: '100ms' }}
              className="opacity-0 translate-y-8 transition-all duration-700 font-bold text-lg md:text-xl tracking-widest"
            >
              REELS
            </div>
            <div
              data-reveal
              style={{ transitionDelay: '200ms' }}
              className="opacity-0 translate-y-8 transition-all duration-700 font-bold text-lg md:text-xl tracking-widest"
            >
              SHORTS
            </div>
            <div
              data-reveal
              style={{ transitionDelay: '300ms' }}
              className="opacity-0 translate-y-8 transition-all duration-700 font-bold text-lg md:text-xl tracking-widest"
            >
              CLIP.CAFE
            </div>
          </div>
        </div>
      </section>

      {/* Parallax 2-Column Signature Cards */}
      <section id="works" className="py-32 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div data-reveal className="opacity-0 translate-y-8 transition-all duration-700 mb-24 text-center">
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-serif text-[#373737] dark:text-[#EAF8F9]">
              {isTh ? 'ยกระดับ' : 'Define your'} <br />
              <span className="italic text-[#D9282D]">{isTh ? 'คอนเทนต์สอนภาษา' : 'visual presence'}</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 01 — Bloom Red */}
            <div ref={cardDownRef} className="transition-transform duration-150 will-change-transform">
              <div
                data-reveal
                className="opacity-0 translate-y-8 transition-all duration-700 bg-[#D9282D] text-white rounded-3xl p-8 md:p-12 aspect-[4/5] flex flex-col justify-between shadow-2xl hover:shadow-[0_20px_50px_rgba(217,40,45,0.35)] group"
              >
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center group-hover:rotate-45 transition-transform duration-500">
                    <i className="fa-solid fa-wand-magic-sparkles text-white text-lg" />
                  </div>
                  <span className="text-white font-mono text-sm border border-white/30 px-3 py-1 rounded-full">01</span>
                </div>

                <div>
                  <h3 className="text-3xl md:text-5xl text-white mb-4 leading-tight tracking-tight font-serif">
                    {isTh ? (
                      <>
                        AI 7 ค่าย & <br />คลิปหนังจริง
                      </>
                    ) : (
                      <>
                        Multi-AI & <br />Cinema Clips
                      </>
                    )}
                  </h3>
                  <p className="text-white/85 text-base md:text-lg leading-relaxed">
                    {isTh
                      ? 'ดึงคลิปภาพยนตร์เสียงภาษาอังกฤษแท้ พร้อม AI วิเคราะห์คำศัพท์ คำอ่านไทย และแต่งประโยคตัวอย่างสั้นกระชับอัตโนมัติ'
                      : 'Fetch authentic English movie scenes and let 7 leading AI providers craft crisp definitions, Thai phonetics, and example sentences.'}
                  </p>
                </div>

                <div className="w-full h-px bg-white/20 mt-6" />
              </div>
            </div>

            {/* Card 02 — Charcoal */}
            <div ref={cardUpRef} className="md:mt-20 transition-transform duration-150 will-change-transform">
              <div
                data-reveal
                style={{ transitionDelay: '150ms' }}
                className="opacity-0 translate-y-8 transition-all duration-700 bg-[#373737] dark:bg-[#2B2B2B] text-[#EAF8F9] border border-[#90C9CB]/35 rounded-3xl p-8 md:p-12 aspect-[4/5] flex flex-col justify-between shadow-2xl group hover:border-[#D9282D]/60"
              >
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-full bg-[#90C9CB]/15 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <i className="fa-solid fa-film text-[#90C9CB] text-lg" />
                  </div>
                  <span className="text-[#90C9CB] font-mono text-sm border border-[#90C9CB]/30 px-3 py-1 rounded-full">
                    02
                  </span>
                </div>

                <div>
                  <h3 className="text-3xl md:text-5xl text-[#EAF8F9] mb-4 leading-tight tracking-tight font-serif">
                    {isTh ? (
                      <>
                        แคนวาสสด & <br />ส่งออก MP4
                      </>
                    ) : (
                      <>
                        Live Canvas & <br />MP4 Export
                      </>
                    )}
                  </h3>
                  <p className="text-[#90C9CB] text-base md:text-lg leading-relaxed">
                    {isTh
                      ? 'ปรับแต่งฟอนต์ สี เอฟเฟกต์ข้อความ สลับอัตราส่วน 9:16 / 16:9 และเรนเดอร์วิดีโอ MP4 คุณภาพสูงด้วย FFmpeg Engine'
                      : 'Style typography, switch 9:16 or 16:9 aspect ratios instantly, arrange clip queues, and export crisp MP4 videos via FFmpeg.'}
                  </p>
                </div>

                <div className="w-full h-px bg-[#90C9CB]/20 mt-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Dotted Background Pattern */}
        <div
          className="absolute inset-0 opacity-20 dark:opacity-15 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, #90C9CB 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
      </section>

      {/* Studio Showcase Carousel */}
      <section id="showcase" className="py-24 relative border-t border-[#90C9CB]/35 dark:border-[#90C9CB]/15">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#D9282D] font-semibold">
                {activeSlide.tag}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif text-[#373737] dark:text-[#EAF8F9] mt-2">
                {activeSlide.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setCarouselIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    idx === carouselIndex
                      ? 'w-8 bg-[#D9282D]'
                      : 'w-2.5 bg-[#90C9CB]/50 hover:bg-[#90C9CB]'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-[#2B2B2B] border border-[#90C9CB]/50 dark:border-[#90C9CB]/25 rounded-3xl p-4 sm:p-6 shadow-xl">
            <div className="rounded-2xl overflow-hidden border border-[#90C9CB]/30 bg-[#EAF8F9]/40 dark:bg-[#1F1F1F]">
              <img
                src={activeSlide.img}
                alt={activeSlide.title}
                className="w-full h-auto object-cover"
              />
            </div>
            <p className="mt-5 text-sm sm:text-base text-[#5A6B6C] dark:text-[#90C9CB] leading-relaxed">
              {activeSlide.desc}
            </p>
          </div>
        </div>
      </section>

      {/* Giant Typography Editorial Footer */}
      <footer className="py-20 border-t border-[#90C9CB]/40 dark:border-[#90C9CB]/20 bg-white/60 dark:bg-[#181818] relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12">
            <div className="w-full md:w-auto">
              <h2 className="text-[11vw] md:text-[8.5vw] leading-[0.85] tracking-tighter text-[#373737]/10 dark:text-[#EAF8F9]/10 font-bold select-none pointer-events-none font-serif">
                MOOVYENG.
              </h2>
            </div>

            <div className="flex flex-col gap-6 md:text-right">
              <div className="flex flex-wrap md:flex-col gap-4 text-sm text-[#5A6B6C] dark:text-[#90C9CB]">
                <Link href="/" className="hover:text-[#D9282D] transition-colors">
                  {isTh ? 'สตูดิโอเดสก์ท็อป' : 'Desktop Studio'}
                </Link>
                <Link href="/edit" className="hover:text-[#D9282D] transition-colors">
                  {isTh ? 'สตูดิโอมือถือ' : 'Mobile Studio'}
                </Link>
              </div>
              <p className="text-xs text-[#5A6B6C]/70 dark:text-[#90C9CB]/60">
                © {new Date().getFullYear()} MoovyEng Studio. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
