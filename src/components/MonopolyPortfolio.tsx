"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Dices,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
  Wrench,
  X,
} from "lucide-react";
import {
  CHANCE_CARDS,
  EDUCATION_ITEMS,
  HARD_SKILLS,
  HERO_MENU_ITEMS,
  ORG_EXPERIENCE,
  PROFILE,
  PROPERTY_PROJECTS,
  SOFT_SKILLS,
  WORK_EXPERIENCE,
  type Lang,
} from "@/data/portfolio";
import {
  BankerPortrait,
  LinkedInIcon,
  PropertyVisual,
  ToolIcon,
  TopHatToken,
} from "./MonopolyArtwork";
import { PROPERTY_COLOR_STYLES } from "./BoardHelpers";
import { DiceBoardModal } from "./DiceBoardModal";
import { DetailModal, type ActiveModal } from "./DetailModal";
import { playCashChime, playClickSound } from "@/lib/sound";

export function MonopolyPortfolio() {
  const [lang, setLang] = useState<Lang>("en");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [preloaderPct, setPreloaderPct] = useState(18);
  const [scrollPct, setScrollPct] = useState(0);
  const [showToTop, setShowToTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeHeroIdx, setActiveHeroIdx] = useState(0);
  const [activeFilter, setActiveFilter] = useState<
    "all" | "data" | "outreach" | "leadership"
  >("all");
  const [selectedSoftSkill, setSelectedSoftSkill] = useState(0);

  const [diceModalOpen, setDiceModalOpen] = useState(false);
  const [boardPosition, setBoardPosition] = useState(0);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [formSent, setFormSent] = useState(false);

  // Snappy Monopoly Preloader
  useEffect(() => {
    const t1 = setTimeout(() => setPreloaderPct(68), 140);
    const t2 = setTimeout(() => setPreloaderPct(100), 340);
    const t3 = setTimeout(() => setPreloaderDone(true), 580);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  // Scroll Progress & Back-to-top visibility
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollPct(pct);
      setShowToTop(scrollTop > 420);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keyboard navigation for Hero Board Menu
  const handleHeroKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      playClickSound(soundEnabled);
      setActiveHeroIdx((prev) => (prev + 1) % HERO_MENU_ITEMS.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      playClickSound(soundEnabled);
      setActiveHeroIdx(
        (prev) => (prev - 1 + HERO_MENU_ITEMS.length) % HERO_MENU_ITEMS.length
      );
    } else if (e.key === "Enter") {
      const targetHref = HERO_MENU_ITEMS[activeHeroIdx].href;
      const el = document.querySelector(targetHref);
      if (el) {
        playCashChime(soundEnabled);
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROPERTY_PROJECTS;
    return PROPERTY_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    playCashChime(soundEnabled);
    const subject = encodeURIComponent(
      `[Monopoly Portfolio] Message from ${contactName}`
    );
    const body = encodeURIComponent(
      `Name: ${contactName}\nEmail: ${contactEmail}\n\nMessage:\n${contactMessage}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormSent(true);
  };

  const navItems = [
    { href: "#about", label: lang === "en" ? "Bank & Bio" : "Profil" },
    { href: "#deeds", label: lang === "en" ? "Title Deeds" : "Pengalaman" },
    { href: "#skills", label: lang === "en" ? "Toolkit" : "Keahlian" },
    { href: "#projects", label: lang === "en" ? "Properties" : "Properti" },
    {
      href: "#achievements",
      label: lang === "en" ? "Chance Cards" : "Pencapaian",
    },
    { href: "#contact", label: lang === "en" ? "Free Parking" : "Kontak" },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Preloader */}
      <div
        className={`fixed inset-0 z-50 bg-[#0d1812] flex items-center justify-center transition-all duration-300 ${
          preloaderDone
            ? "opacity-0 invisible pointer-events-none"
            : "opacity-100 visible"
        }`}
        aria-hidden={preloaderDone}
      >
        <div className="w-[88%] max-w-sm text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D92B2B] text-[#FFFDF7] border-2 border-[#FFFDF7] font-mono-code text-xs font-bold tracking-widest">
            <TopHatToken className="w-5 h-5" />
            DEALING TITLE DEEDS...
          </div>
          <div className="w-full h-5 bg-[#14241C] border-2 border-[#FFFDF7] p-0.5">
            <div
              className="h-full bg-[#F6C324] transition-all duration-200"
              style={{ width: `${preloaderPct}%` }}
            />
          </div>
          <div className="font-mono-code text-xs text-[#CBE6D4] tracking-wider">
            MUHAMAD BAYU KHAYATULLAH // MONOPOLY EDITION
          </div>
        </div>
      </div>

      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1.5 z-40 border-b-2 border-[#141A17] transition-[width] duration-75"
        style={{
          width: `${scrollPct}%`,
          background:
            "linear-gradient(90deg, #D92B2B 0%, #F6C324 50%, #1D8A4E 100%)",
        }}
      />

      {/* Sticky Monopoly Board Navbar */}
      <header className="sticky top-0 z-30 bg-[#FAF6EB]/95 backdrop-blur-xs border-b-3 border-[#141A17]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <a
            href="#hero"
            onClick={() => playClickSound(soundEnabled)}
            className="flex items-center gap-2.5 group shrink-0"
          >
            <span className="w-9 h-9 bg-[#D92B2B] text-[#FFFDF7] border-2 border-[#141A17] shadow-[2px_2px_0_#141A17] flex items-center justify-center font-display font-bold text-lg group-hover:bg-[#F6C324] group-hover:text-[#141A17] transition-colors">
              GO
            </span>
            <span className="font-display font-bold text-lg tracking-wide uppercase hidden sm:inline">
              BAYU<span className="text-[#D92B2B]">.</span>BOARD
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => playClickSound(soundEnabled)}
                className="font-display font-bold uppercase text-sm tracking-wide text-[#141A17] hover:text-[#D92B2B] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={() => {
                playClickSound(soundEnabled);
                setLang((prev) => (prev === "en" ? "id" : "en"));
              }}
              className="px-2.5 py-1.5 bg-[#FFFDF7] border-2 border-[#141A17] shadow-[2px_2px_0_#141A17] font-mono-code text-xs font-bold cursor-pointer hover:bg-[#F6C324]"
              aria-label="Toggle language"
              title={
                lang === "en"
                  ? "Ganti ke Bahasa Indonesia"
                  : "Switch to English"
              }
            >
              <span className={lang === "en" ? "text-[#D92B2B]" : "opacity-50"}>
                EN
              </span>
              <span className="mx-1 opacity-40">/</span>
              <span className={lang === "id" ? "text-[#D92B2B]" : "opacity-50"}>
                ID
              </span>
            </button>

            {/* Sound Toggle */}
            <button
              type="button"
              onClick={() => setSoundEnabled((prev) => !prev)}
              className="px-2.5 py-1.5 bg-[#FFFDF7] border-2 border-[#141A17] shadow-[2px_2px_0_#141A17] flex items-center gap-1.5 font-mono-code text-xs font-bold cursor-pointer hover:bg-[#CBE6D4]"
              aria-label="Toggle sound effects"
              title="Toggle board game SFX"
            >
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#1D8A4E]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#D92B2B]" />
              )}
              <span className="hidden sm:inline">
                {soundEnabled ? "SFX" : "MUTE"}
              </span>
            </button>

            {/* Primary CTA: Roll Dice */}
            <button
              type="button"
              onClick={() => {
                playCashChime(soundEnabled);
                setDiceModalOpen(true);
              }}
              className="mono-btn bg-[#F6C324] text-[#141A17] px-3 sm:px-4 py-1.5 text-xs sm:text-sm"
            >
              <Dices className="w-4 h-4" />
              <span>{lang === "en" ? "ROLL DICE" : "KOCOK DADU"}</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-1.5 bg-[#FFFDF7] border-2 border-[#141A17] shadow-[2px_2px_0_#141A17] cursor-pointer"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FAF6EB] border-t-2 border-[#141A17] px-4 py-3 grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  playClickSound(soundEnabled);
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2 bg-[#FFFDF7] border-2 border-[#141A17] font-display font-bold uppercase text-sm text-center"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ============================================
          HERO: MONOPOLY GAME BOARD CENTER STAGE
          ============================================ */}
      <section
        id="hero"
        className="relative bg-[#CBE6D4] border-b-4 border-[#141A17] py-10 md:py-14 overflow-hidden"
      >
        {/* Subtle Monopoly Board Perimeter Corners */}
        <div className="hidden xl:flex absolute top-5 left-5 w-24 h-24 bg-[#FFFDF7] border-3 border-[#141A17] shadow-[4px_4px_0_#141A17] flex-col items-center justify-center -rotate-6 pointer-events-none">
          <span className="font-mono-code text-[10px] font-bold text-[#435249]">
            COLLECT
          </span>
          <span className="font-display text-3xl font-bold text-[#D92B2B]">
            GO ➔
          </span>
        </div>
        <div className="hidden xl:flex absolute top-5 right-5 w-24 h-24 bg-[#FFF3C4] border-3 border-[#141A17] shadow-[4px_4px_0_#141A17] flex-col items-center justify-center rotate-6 pointer-events-none">
          <span className="font-display text-3xl font-bold text-[#F37C22]">
            ?
          </span>
          <span className="font-mono-code text-[10px] font-bold text-[#141A17]">
            CHANCE
          </span>
        </div>
        <div className="hidden xl:flex absolute bottom-5 left-5 w-24 h-24 bg-[#E6F2FC] border-3 border-[#141A17] shadow-[4px_4px_0_#141A17] flex-col items-center justify-center rotate-3 pointer-events-none">
          <span className="font-display text-2xl font-bold text-[#1C7ED6]">
            ★
          </span>
          <span className="font-mono-code text-[9px] font-bold text-[#141A17] text-center leading-tight">
            COMMUNITY
            <br />
            CHEST
          </span>
        </div>
        <div className="hidden xl:flex absolute bottom-5 right-5 w-24 h-24 bg-[#FFFDF7] border-3 border-[#141A17] shadow-[4px_4px_0_#141A17] flex-col items-center justify-center -rotate-3 pointer-events-none">
          <span className="font-display text-sm font-bold text-[#1D8A4E]">
            FREE
          </span>
          <span className="font-display text-sm font-bold text-[#141A17]">
            PARKING
          </span>
        </div>

        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 relative z-10 space-y-8">
          {/* Classic Red Monopoly Title Banner */}
          <div className="text-center space-y-3">
            <div className="inline-block bg-[#D92B2B] border-4 border-[#141A17] shadow-[8px_8px_0_#141A17] px-6 sm:px-10 py-3 sm:py-4 -rotate-1">
              <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold text-[#FFFDF7] uppercase tracking-wider drop-shadow-[3px_3px_0_#141A17]">
                {PROFILE.name}
              </h1>
            </div>
            <div>
              <span className="inline-block bg-[#F6C324] border-3 border-[#141A17] shadow-[4px_4px_0_#141A17] px-4 py-1 font-mono-code text-xs sm:text-sm font-bold uppercase text-[#141A17]">
                {PROFILE.role[lang]}
              </span>
            </div>
          </div>

          {/* Two-Column Board Console (Menu + Framed Token Portrait) */}
          <div className="grid lg:grid-cols-[1.35fr_0.9fr] gap-6 items-stretch">
            {/* Left: Interactive Monopoly Command Menu */}
            <div
              className="bg-[#14241C] text-[#FFFDF7] border-4 border-[#141A17] shadow-[8px_8px_0_#141A17] p-5 flex flex-col justify-between focus:outline-none"
              tabIndex={0}
              onKeyDown={handleHeroKeyDown}
              aria-label="Portfolio Board Navigation Menu"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-[#2A4738]">
                  <span className="font-mono-code text-xs font-bold text-[#F6C324]">
                    &gt;{" "}
                    {lang === "en"
                      ? "SELECT BOARD DESTINATION:"
                      : "PILIH DESTINASI PAPAN:"}
                  </span>
                  <span className="font-mono-code text-[11px] text-[#CBE6D4]">
                    [↑↓] MOVE · [ENTER] GO
                  </span>
                </div>

                <div className="py-3 space-y-2">
                  {HERO_MENU_ITEMS.map((item, idx) => {
                    const isActive = idx === activeHeroIdx;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onMouseEnter={() => {
                          if (activeHeroIdx !== idx) {
                            playClickSound(soundEnabled);
                            setActiveHeroIdx(idx);
                          }
                        }}
                        onClick={() => playCashChime(soundEnabled)}
                        className={`flex items-center justify-between gap-3 px-3.5 py-2.5 border-2 transition-all ${
                          isActive
                            ? "bg-[#F6C324] text-[#141A17] border-[#FFFDF7] translate-x-1 shadow-[3px_3px_0_#141A17]"
                            : "bg-[#1C3328] text-[#FFFDF7] border-[#2D4D3D] hover:border-[#F6C324]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 font-display text-base sm:text-lg font-bold uppercase">
                          <span
                            className={`text-sm ${
                              isActive ? "opacity-100" : "opacity-0"
                            }`}
                          >
                            ▶
                          </span>
                          <span>{item.label[lang]}</span>
                        </span>
                        <span
                          className={`font-mono-code text-[10px] font-bold px-2 py-0.5 border ${
                            isActive
                              ? "bg-[#141A17] text-[#F6C324] border-[#141A17]"
                              : "bg-[#14241C] text-[#CBE6D4] border-[#2D4D3D]"
                          }`}
                        >
                          {item.tag[lang]}
                        </span>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Info Preview + Quick Dice Trigger */}
              <div className="space-y-3 pt-2 border-t-2 border-[#2A4738]">
                <div className="bg-[#0d1812] border-2 border-[#2D4D3D] px-3 py-2.5 font-mono-code text-xs text-[#CBE6D4] flex items-start gap-2">
                  <span className="text-[#F6C324] font-bold shrink-0">
                    BANK&gt;
                  </span>
                  <span>{HERO_MENU_ITEMS[activeHeroIdx].preview[lang]}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playCashChime(soundEnabled);
                      setDiceModalOpen(true);
                    }}
                    className="mono-btn bg-[#D92B2B] text-[#FFFDF7] px-4 py-2 text-xs sm:text-sm"
                  >
                    <Dices className="w-4 h-4" />
                    {lang === "en"
                      ? "ROLL DICE TO JUMP BOARD"
                      : "KOCOK DADU & JELAJAHI"}
                  </button>
                  <span className="font-mono-code text-[11px] text-[#CBE6D4]">
                    {lang === "en"
                      ? "VERCEL READY · NEXT.JS"
                      : "SIAP DEPLOY VERCEL · NEXT.JS"}
                  </span>
                </div>
              </div>
            </div>

            {/* Right: Framed Monopoly Tycoon Portrait Card */}
            <div className="bg-[#FAF6EB] border-4 border-[#141A17] shadow-[8px_8px_0_#141A17] p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between pb-2.5 border-b-2 border-[#141A17]">
                <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-bold bg-[#1D8A4E] text-[#FFFDF7] px-2.5 py-0.5 border-2 border-[#141A17]">
                  <TopHatToken className="w-4 h-4" />
                  TOKEN: TOP HAT
                </span>
                <span className="font-mono-code text-[11px] font-bold text-[#D92B2B]">
                  PLAYER #01
                </span>
              </div>

              <div className="my-3 border-3 border-[#141A17] bg-[#CBE6D4] overflow-hidden aspect-[4/4.1] max-h-[260px] mx-auto w-full">
                <BankerPortrait className="w-full h-full object-contain" />
              </div>

              <div className="bg-[#FFFDF7] border-2 border-[#141A17] p-3 flex items-center justify-between gap-2">
                <div>
                  <div className="font-display text-lg font-bold uppercase leading-tight">
                    {PROFILE.name}
                  </div>
                  <div className="font-mono-code text-[11px] text-[#435249] font-bold">
                    UIN SYARIF HIDAYATULLAH JAKARTA
                  </div>
                </div>
                <span className="font-mono-code text-[10px] font-bold px-2 py-1 bg-[#F6C324] border-2 border-[#141A17] shrink-0">
                  IS &apos;24
                </span>
              </div>
            </div>
          </div>

          {/* Hero Bottom Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 font-mono-code text-xs font-bold text-[#141A17]/80">
            <span>© 2026 {PROFILE.name.toUpperCase()}</span>
            <span>{PROFILE.location.toUpperCase()} · MONOPOLY EDITION</span>
          </div>
        </div>
      </section>

      {/* ============================================
          STAGE 01: PLAYER BANK & BIO (ABOUT)
          ============================================ */}
      <section id="about" className="py-16 md:py-20 bg-[#FAF6EB] border-b-4 border-[#141A17]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-2">
            <span className="inline-block font-mono-code text-xs font-bold px-3 py-1 bg-[#D92B2B] text-[#FFFDF7] border-2 border-[#141A17] shadow-[3px_3px_0_#141A17]">
              {lang === "en"
                ? "SPACE 01 : PLAYER BANK & PASSBOOK"
                : "PETAK 01 : BUKU BANK & PROFIL PEMAIN"}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#141A17]">
              {lang === "en"
                ? "Hello, I'm Muhamad Bayu!"
                : "Halo, Saya Muhamad Bayu!"}
            </h2>
            <p className="text-[#435249] text-base md:text-lg">
              {lang === "en"
                ? "Information Systems student at UIN Syarif Hidayatullah Jakarta with hands-on experience in data management, database reconciliation, dashboards, and campus leadership."
                : "Mahasiswa Sistem Informasi UIN Syarif Hidayatullah Jakarta dengan pengalaman nyata di manajemen data, rekonsiliasi basis data, dashboard visualisasi, dan kepemimpinan organisasi."}
            </p>
          </div>

          <div className="grid lg:grid-cols-[360px_1fr] gap-7 items-start">
            {/* Player Passbook Card */}
            <div className="deed-card-static overflow-hidden">
              <div className="bg-[#1D8A4E] text-[#FFFDF7] px-5 py-3 border-b-3 border-[#141A17] flex items-center justify-between">
                <span className="font-mono-code text-xs font-bold">
                  PLAYER PASSBOOK
                </span>
                <span className="font-mono-code text-xs font-bold bg-[#141A17] px-2 py-0.5 text-[#F6C324]">
                  TANGSEL, ID
                </span>
              </div>

              <div className="p-5 space-y-5">
                {/* Academic Progress Bar */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono-code text-xs font-bold">
                    <span>
                      {lang === "en"
                        ? "DEGREE PROGRESS"
                        : "PROGRES STUDI S1"}
                    </span>
                    <span className="text-[#1D8A4E]">2024 – 2027</span>
                  </div>
                  <div className="w-full h-4 bg-[#CBE6D4] border-2 border-[#141A17] p-0.5">
                    <div className="h-full bg-[#1D8A4E] w-[62%]" />
                  </div>
                  <div className="text-xs text-[#435249] font-semibold">
                    UIN Syarif Hidayatullah Jakarta · Information Systems
                  </div>
                </div>

                {/* Quick Connect Buttons */}
                <div className="space-y-2.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center justify-between px-3.5 py-2.5 bg-[#FFFDF7] border-2 border-[#141A17] shadow-[3px_3px_0_#141A17] hover:bg-[#F6C324] transition-colors font-semibold text-sm"
                  >
                    <span className="flex items-center gap-2.5">
                      <Mail className="w-4 h-4 text-[#D92B2B]" />
                      {PROFILE.email}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href={PROFILE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 bg-[#FFFDF7] border-2 border-[#141A17] shadow-[3px_3px_0_#141A17] hover:bg-[#CBE6D4] transition-colors font-semibold text-sm"
                  >
                    <span className="flex items-center gap-2.5">
                      <MessageCircle className="w-4 h-4 text-[#1D8A4E]" />
                      WhatsApp ({PROFILE.phone})
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 bg-[#FFFDF7] border-2 border-[#141A17] shadow-[3px_3px_0_#141A17] hover:bg-[#E6F2FC] transition-colors font-semibold text-sm"
                  >
                    <span className="flex items-center gap-2.5">
                      <LinkedInIcon className="w-4 h-4 text-[#15489C]" />
                      LinkedIn Profile
                    </span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <a
                    href={PROFILE.canvaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between px-3.5 py-2.5 bg-[#FFFDF7] border-2 border-[#141A17] shadow-[3px_3px_0_#141A17] hover:bg-[#FFF3C4] transition-colors font-semibold text-sm"
                  >
                    <span className="flex items-center gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#F37C22]" />
                      Canva Site Portfolio
                    </span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bio Dialog & 3 Banknote Metrics */}
            <div className="space-y-6">
              <div className="bg-[#FFFDF7] border-3 border-[#141A17] shadow-[6px_6px_0_#141A17] p-6 space-y-4">
                <div className="inline-flex items-center gap-2 font-mono-code text-xs font-bold text-[#D92B2B]">
                  &gt;{" "}
                  {lang === "en"
                    ? "BANKER'S PLAYER DOSSIER"
                    : "DOKUMEN PROFIL PEMAIN"}
                </div>
                {PROFILE.bio[lang].map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-base text-[#141A17] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
                <div className="pt-2 flex flex-wrap gap-2">
                  {[
                    lang === "en" ? "Data Management" : "Manajemen Data",
                    lang === "en" ? "Administration" : "Administrasi",
                    "Networking",
                    lang === "en" ? "English (Active)" : "Bahasa Inggris (Aktif)",
                  ].map((focus) => (
                    <span
                      key={focus}
                      className="font-mono-code text-xs font-bold px-2.5 py-1 bg-[#CBE6D4] border-2 border-[#141A17]"
                    >
                      #{focus}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-4">
                {PROFILE.metrics.map((m) => (
                  <div
                    key={m.value}
                    className="bg-[#CBE6D4] border-3 border-[#141A17] shadow-[5px_5px_0_#141A17] p-4 text-center space-y-1"
                  >
                    <div className="font-mono-code text-2xl font-extrabold text-[#141A17]">
                      {m.value}
                    </div>
                    <div className="text-xs font-bold uppercase text-[#14241C]">
                      {m.label[lang]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          STAGE 02: TITLE DEEDS (EXPERIENCE, EDU, ORG, SKILLS)
          ============================================ */}
      <section
        id="deeds"
        className="py-16 md:py-20 bg-[#CBE6D4] border-b-4 border-[#141A17]"
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-3xl space-y-2">
            <span className="inline-block font-mono-code text-xs font-bold px-3 py-1 bg-[#15489C] text-[#FFFDF7] border-2 border-[#141A17] shadow-[3px_3px_0_#141A17]">
              {lang === "en"
                ? "SPACE 02 : TITLE DEED LEDGER & TOOLKIT"
                : "PETAK 02 : SERTIFIKAT PROPERTI & TOOLKIT"}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#141A17]">
              {lang === "en"
                ? "Experience, Education & Toolkit"
                : "Pengalaman, Pendidikan & Keahlian"}
            </h2>
            <p className="text-[#14241C] text-base md:text-lg">
              {lang === "en"
                ? "Every career milestone, educational railroad, organizational leadership deed, and technical skill in Bayu's portfolio."
                : "Seluruh rekam jejak kerja, jalur pendidikan, kepemimpinan organisasi, dan keahlian teknis yang dimiliki."}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-7 items-start">
            {/* LEFT COLUMN: Work Experience + Education */}
            <div className="space-y-7">
              {/* Work Experience Title Deed */}
              {WORK_EXPERIENCE.map((work) => {
                const c = PROPERTY_COLOR_STYLES[work.color];
                return (
                  <div key={work.id} className="deed-card-static overflow-hidden">
                    <div
                      className="px-5 py-3.5 border-b-3 border-[#141A17] flex items-center justify-between gap-2"
                      style={{ backgroundColor: c.bg, color: c.text }}
                    >
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-5 h-5" />
                        <span className="font-display text-xl font-bold uppercase">
                          {lang === "en"
                            ? "WORK EXPERIENCE DEED"
                            : "PENGALAMAN KERJA"}
                        </span>
                      </div>
                      <span className="font-mono-code text-[11px] font-bold px-2 py-0.5 bg-[#F6C324] text-[#141A17] border border-[#141A17]">
                        {work.period}
                      </span>
                    </div>

                    <div className="p-5 space-y-4">
                      <div>
                        <div className="font-mono-code text-[11px] font-bold text-[#1D8A4E]">
                          {work.deedCode}
                        </div>
                        <h3 className="font-display text-2xl font-bold uppercase text-[#141A17]">
                          {work.role[lang]}
                        </h3>
                        <div className="font-bold text-sm text-[#15489C]">
                          {work.org}
                        </div>
                        <div className="flex items-start gap-1.5 text-xs text-[#435249] mt-1">
                          <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{work.location}</span>
                        </div>
                      </div>

                      <ul className="space-y-2">
                        {work.bullets[lang].map((b, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-sm text-[#141A17]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#1D8A4E] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {work.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-code text-[11px] font-bold px-2 py-0.5 bg-[#FAF6EB] border border-[#141A17]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          playCashChime(soundEnabled);
                          setActiveModal({ type: "work" });
                        }}
                        className="mono-btn bg-[#141A17] text-[#FFFDF7] px-4 py-2 text-xs"
                      >
                        {lang === "en"
                          ? "INSPECT FULL WORK DEED"
                          : "LIHAT DETAIL PENGALAMAN KERJA"}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Education Railroads */}
              <div className="deed-card-static overflow-hidden">
                <div className="bg-[#141A17] text-[#FFFDF7] px-5 py-3.5 border-b-3 border-[#141A17] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-[#F6C324]" />
                    <span className="font-display text-xl font-bold uppercase">
                      {lang === "en"
                        ? "EDUCATION RAILROADS"
                        : "RIWAYAT PENDIDIKAN"}
                    </span>
                  </div>
                  <span className="font-mono-code text-[11px] text-[#F6C324] font-bold">
                    4 STATIONS
                  </span>
                </div>
                <div className="p-5 divide-y-2 divide-[#E5DEC9]">
                  {EDUCATION_ITEMS.map((edu) => (
                    <div key={edu.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-code text-[10px] font-bold px-2 py-0.5 bg-[#FAF6EB] border border-[#141A17]">
                          {edu.deedCode}
                        </span>
                        <span
                          className={`font-mono-code text-[11px] font-bold ${
                            edu.active ? "text-[#1D8A4E]" : "text-[#435249]"
                          }`}
                        >
                          {edu.period}
                        </span>
                      </div>
                      <h4 className="font-display text-lg font-bold uppercase text-[#141A17] mt-1">
                        {edu.institution}
                      </h4>
                      <div className="text-sm font-semibold text-[#15489C]">
                        {edu.degree[lang]}
                      </div>
                      <div className="text-xs text-[#435249]">{edu.location}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: Organizational Leadership + Toolkit */}
            <div className="space-y-7">
              {/* Organizational Deeds Summary */}
              <div className="deed-card-static overflow-hidden">
                <div className="bg-[#D92B2B] text-[#FFFDF7] px-5 py-3.5 border-b-3 border-[#141A17] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    <span className="font-display text-xl font-bold uppercase">
                      {lang === "en"
                        ? "ORGANIZATIONAL DEEDS"
                        : "PENGALAMAN ORGANISASI"}
                    </span>
                  </div>
                  <span className="font-mono-code text-[11px] font-bold px-2 py-0.5 bg-[#FFFDF7] text-[#141A17] border border-[#141A17]">
                    7 ROLES
                  </span>
                </div>

                <div className="p-5 space-y-4">
                  {ORG_EXPERIENCE.slice(0, 3).map((org) => {
                    const c = PROPERTY_COLOR_STYLES[org.color];
                    return (
                      <div
                        key={org.id}
                        className="bg-[#FAF6EB] border-2 border-[#141A17] p-3.5 space-y-1.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className="font-mono-code text-[10px] font-bold px-2 py-0.5 border border-[#141A17]"
                            style={{ backgroundColor: c.bg, color: c.text }}
                          >
                            {org.period}
                          </span>
                          <span className="font-mono-code text-[10px] font-bold text-[#1D8A4E]">
                            {org.deedValue}
                          </span>
                        </div>
                        <h4 className="font-display text-lg font-bold uppercase text-[#141A17]">
                          {org.role[lang]}
                        </h4>
                        <div className="text-xs font-bold text-[#435249] flex items-center gap-1.5">
                          <Building2 className="w-3.5 h-3.5" />
                          {org.org} · {org.location}
                        </div>
                        <p className="text-xs sm:text-sm text-[#141A17] leading-relaxed">
                          {org.bullets[lang][0]}
                        </p>
                      </div>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => {
                      playCashChime(soundEnabled);
                      setActiveModal({ type: "org" });
                    }}
                    className="mono-btn bg-[#F6C324] text-[#141A17] px-4 py-2.5 text-xs w-full"
                  >
                    {lang === "en"
                      ? "OPEN ALL 7 ORGANIZATIONAL DEEDS (MILAD, PR, ENGLISH CLUB)"
                      : "LIHAT SEMUA 7 PERAN ORGANISASI (MILAD, HUMAS, ENGLISH CLUB)"}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Equipped Toolkit (Hard & Soft Skills) */}
              <div id="skills" className="deed-card-static overflow-hidden">
                <div className="bg-[#F6C324] text-[#141A17] px-5 py-3.5 border-b-3 border-[#141A17] flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Wrench className="w-5 h-5" />
                    <span className="font-display text-xl font-bold uppercase">
                      {lang === "en"
                        ? "EQUIPPED UTILITY TOOLKIT"
                        : "TOOLKIT & KEAHLIAN TEKNIS"}
                    </span>
                  </div>
                  <span className="font-mono-code text-[11px] font-bold bg-[#141A17] text-[#FFFDF7] px-2 py-0.5">
                    10 TOOLS
                  </span>
                </div>

                <div className="p-5 space-y-5">
                  <div>
                    <div className="font-mono-code text-[11px] font-bold text-[#D92B2B] mb-3 uppercase">
                      {lang === "en"
                        ? "HARD SKILLS (DATA, MODELING & CREATIVE)"
                        : "HARD SKILLS (DATA, PEMODELAN & DESAIN)"}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-2 gap-2.5">
                      {HARD_SKILLS.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center gap-3 p-2.5 bg-[#FAF6EB] border-2 border-[#141A17] hover:bg-[#CBE6D4] transition-colors"
                          title={skill.note[lang]}
                        >
                          <ToolIcon iconKey={skill.iconKey} />
                          <div className="min-w-0">
                            <div className="font-display font-bold text-sm uppercase text-[#141A17] truncate">
                              {skill.name}
                            </div>
                            <div className="text-[11px] text-[#435249] leading-tight line-clamp-2">
                              {skill.note[lang]}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Interactive Soft Skills Inspector */}
                  <div className="pt-2 border-t-2 border-[#E5DEC9] space-y-3">
                    <div className="font-mono-code text-[11px] font-bold text-[#15489C] uppercase">
                      {lang === "en"
                        ? "SOFT SKILLS (2026) — CLICK TO INSPECT"
                        : "SOFT SKILLS (2026) — KLIK UNTUK DETAIL"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {SOFT_SKILLS.map((s, idx) => (
                        <button
                          key={s.name.en}
                          type="button"
                          onClick={() => {
                            playClickSound(soundEnabled);
                            setSelectedSoftSkill(idx);
                          }}
                          className={`font-mono-code text-xs font-bold px-3 py-1.5 border-2 border-[#141A17] cursor-pointer transition-all ${
                            selectedSoftSkill === idx
                              ? "bg-[#1D8A4E] text-[#FFFDF7] shadow-[2px_2px_0_#141A17]"
                              : "bg-[#FFFDF7] text-[#141A17] hover:bg-[#FFF3C4]"
                          }`}
                        >
                          {s.name[lang]}
                        </button>
                      ))}
                    </div>
                    <div className="bg-[#FAF6EB] border-2 border-[#141A17] p-3 text-xs sm:text-sm text-[#141A17]">
                      <strong className="font-display uppercase mr-1.5">
                        {SOFT_SKILLS[selectedSoftSkill].name[lang]}:
                      </strong>
                      {SOFT_SKILLS[selectedSoftSkill].description[lang]}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          STAGE 03: FEATURED PROPERTIES (PROJECTS)
          ============================================ */}
      <section
        id="projects"
        className="py-16 md:py-20 bg-[#FAF6EB] border-b-4 border-[#141A17]"
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="max-w-2xl space-y-2">
              <span className="inline-block font-mono-code text-xs font-bold px-3 py-1 bg-[#1D8A4E] text-[#FFFDF7] border-2 border-[#141A17] shadow-[3px_3px_0_#141A17]">
                {lang === "en"
                  ? "SPACE 03 : OWNED PROPERTIES & INITIATIVES"
                  : "PETAK 03 : PROPERTI & PROYEK UTAMA"}
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#141A17]">
                {lang === "en"
                  ? "Featured Portfolio Properties"
                  : "Properti & Studi Kasus Pilihan"}
              </h2>
              <p className="text-[#435249] text-base">
                {lang === "en"
                  ? "Key data pipelines, large-scale outreach campaigns, training evaluations, and fundraising initiatives from Bayu's CV."
                  : "Pipeline data, kampanye outreach berskala besar, evaluasi pelatihan, dan inisiatif penggalangan dana dari CV Bayu."}
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                {
                  id: "all" as const,
                  label: lang === "en" ? "ALL (4)" : "SEMUA (4)",
                },
                {
                  id: "data" as const,
                  label: lang === "en" ? "DATA & BI" : "DATA & BI",
                },
                {
                  id: "outreach" as const,
                  label: "OUTREACH",
                },
                {
                  id: "leadership" as const,
                  label: lang === "en" ? "LEADERSHIP" : "KEPEMIMPINAN",
                },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playClickSound(soundEnabled);
                    setActiveFilter(tab.id);
                  }}
                  className={`font-mono-code text-xs font-bold px-3.5 py-2 border-2 border-[#141A17] cursor-pointer transition-all ${
                    activeFilter === tab.id
                      ? "bg-[#D92B2B] text-[#FFFDF7] shadow-[3px_3px_0_#141A17]"
                      : "bg-[#FFFDF7] text-[#141A17] hover:bg-[#F6C324]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {filteredProjects.map((project) => {
              const colorStyle = PROPERTY_COLOR_STYLES[project.color];
              return (
                <article
                  key={project.id}
                  className="deed-card flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    {/* Classic Monopoly Deed Colored Header Band */}
                    <div
                      className="px-5 py-3 border-b-3 border-[#141A17] flex items-center justify-between gap-2"
                      style={{
                        backgroundColor: colorStyle.bg,
                        color: colorStyle.text,
                      }}
                    >
                      <span className="font-mono-code text-[11px] font-bold">
                        {project.badge[lang]}
                      </span>
                      <span className="font-mono-code text-[11px] font-bold px-2 py-0.5 bg-[#FFFDF7] text-[#141A17] border border-[#141A17]">
                        {project.metricChip}
                      </span>
                    </div>

                    {/* Visual Preview */}
                    <div className="relative h-48 border-b-3 border-[#141A17] bg-[#141A17] overflow-hidden">
                      <PropertyVisual type={project.visualType} />
                      <span className="absolute top-2.5 right-2.5 font-mono-code text-[10px] font-bold px-2 py-0.5 bg-[#F6C324] text-[#141A17] border-2 border-[#141A17]">
                        {project.status[lang]}
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="flex items-center justify-between font-mono-code text-[11px] font-bold text-[#435249]">
                        <span>{project.org}</span>
                        <span>{project.period}</span>
                      </div>
                      <h3 className="font-display text-2xl font-bold uppercase text-[#141A17] leading-snug">
                        {project.title[lang]}
                      </h3>
                      <p className="text-sm text-[#435249] leading-relaxed">
                        {project.summary[lang]}
                      </p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="font-mono-code text-[11px] font-bold px-2 py-0.5 bg-[#CBE6D4] border border-[#141A17]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        playCashChime(soundEnabled);
                        setActiveModal({ type: "project", project });
                      }}
                      className="mono-btn bg-[#F6C324] text-[#141A17] px-4 py-2 text-xs"
                    >
                      {lang === "en"
                        ? "INSPECT PROPERTY DEED"
                        : "BUKA DETAIL PROPERTI"}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-mono-code text-xs font-bold text-[#1D8A4E]">
                      {project.deedPrice}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================
          STAGE 04: CHANCE & COMMUNITY CHEST (ACHIEVEMENTS)
          ============================================ */}
      <section
        id="achievements"
        className="py-16 md:py-20 bg-[#CBE6D4] border-b-4 border-[#141A17]"
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="inline-block font-mono-code text-xs font-bold px-3 py-1 bg-[#F37C22] text-[#141A17] border-2 border-[#141A17] shadow-[3px_3px_0_#141A17]">
              {lang === "en"
                ? "SPACE 04 : CHANCE & COMMUNITY CHEST"
                : "PETAK 04 : KARTU CHANCE & DANA UMUM"}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#141A17]">
              {lang === "en"
                ? "Achievements, Courses & Milestones"
                : "Prestasi, Kursus & Pencapaian"}
            </h2>
            <p className="text-[#14241C] text-base">
              {lang === "en"
                ? "Click any Chance (?) or Community Chest card to inspect Bayu's competition recognition, 6-year English course, and milestones."
                : "Klik kartu Chance (?) atau Community Chest untuk melihat detail prestasi lomba, kursus Bahasa Inggris 6 tahun, dan pencapaian lainnya."}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CHANCE_CARDS.map((card) => {
              const isChance = card.deck === "chance";
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    playCashChime(soundEnabled);
                    setActiveModal({ type: "chance", card });
                  }}
                  className={`deed-card text-left flex flex-col justify-between overflow-hidden cursor-pointer ${
                    isChance ? "chance-pattern" : "chest-pattern"
                  }`}
                >
                  <div>
                    <div
                      className="px-4 py-2.5 border-b-3 border-[#141A17] flex items-center justify-between"
                      style={{
                        backgroundColor: isChance ? "#F37C22" : "#1C7ED6",
                        color: isChance ? "#141A17" : "#FFFDF7",
                      }}
                    >
                      <span className="font-mono-code text-[10px] font-bold">
                        {card.category[lang]}
                      </span>
                      <span className="font-display text-lg font-bold leading-none">
                        {isChance ? "?" : "★"}
                      </span>
                    </div>
                    <div className="p-4 space-y-2">
                      <span className="inline-block font-mono-code text-[10px] font-bold px-2 py-0.5 bg-[#FFFDF7] border border-[#141A17]">
                        {card.year}
                      </span>
                      <h3 className="font-display text-lg font-bold uppercase text-[#141A17] leading-snug">
                        {card.title[lang]}
                      </h3>
                      <p className="text-xs text-[#435249] line-clamp-3">
                        {card.detail[lang]}
                      </p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 pt-1 flex items-center justify-between font-mono-code text-[11px] font-bold text-[#141A17]">
                    <span className="inline-flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-[#D92B2B]" />
                      {card.badgeText}
                    </span>
                    <span className="underline">
                      {lang === "en" ? "OPEN" : "BUKA"} →
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Board Roll Strip Banner */}
          <div className="bg-[#14241C] text-[#FFFDF7] border-4 border-[#141A17] shadow-[8px_8px_0_#141A17] p-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center md:text-left">
              <div className="font-mono-code text-xs font-bold text-[#F6C324]">
                {lang === "en"
                  ? "INTERACTIVE BOARD MINI-GAME"
                  : "MINI-GAME PAPAN MONOPOLI"}
              </div>
              <h3 className="font-display text-2xl font-bold uppercase">
                {lang === "en"
                  ? "Want to roll the dice and explore Bayu's Monopoly Board?"
                  : "Ingin mengocok dadu dan menelusuri papan Monopoli Bayu?"}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => {
                playCashChime(soundEnabled);
                setDiceModalOpen(true);
              }}
              className="mono-btn bg-[#F6C324] text-[#141A17] px-6 py-3 text-sm shrink-0"
            >
              <Dices className="w-5 h-5" />
              {lang === "en" ? "OPEN MONOPOLY BOARD" : "BUKA PAPAN MONOPOLI"}
            </button>
          </div>
        </div>
      </section>

      {/* ============================================
          STAGE 05: FREE PARKING / CONNECT (CONTACT)
          ============================================ */}
      <section
        id="contact"
        className="py-16 md:py-20 bg-[#14241C] text-[#FFFDF7] border-b-4 border-[#141A17]"
      >
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="inline-block font-mono-code text-xs font-bold px-3 py-1 bg-[#F6C324] text-[#141A17] border-2 border-[#141A17]">
                {lang === "en"
                  ? "CORNER SPACE : FREE PARKING & CONNECT"
                  : "SUDUT PAPAN : FREE PARKING & KONTAK"}
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase">
                {lang === "en"
                  ? "Let's Build & Collaborate!"
                  : "Mari Berdiskusi & Berkolaborasi!"}
              </h2>
              <p className="text-[#CBE6D4] text-base leading-relaxed">
                {lang === "en"
                  ? "Open for data management roles, administrative collaborations, networking opportunities, and organizational projects. Pick a channel or send a message directly."
                  : "Terbuka untuk kolaborasi manajemen data, administrasi, networking, maupun proyek organisasi. Pilih kanal di bawah atau kirim pesan langsung."}
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center justify-between px-4 py-3 bg-[#1C3328] border-2 border-[#2D4D3D] hover:border-[#F6C324] transition-colors"
              >
                <span className="flex items-center gap-3 font-semibold">
                  <Mail className="w-5 h-5 text-[#F6C324]" />
                  {PROFILE.email}
                </span>
                <ArrowRight className="w-4 h-4 text-[#F6C324]" />
              </a>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-3 bg-[#1C3328] border-2 border-[#2D4D3D] hover:border-[#F6C324] transition-colors"
              >
                <span className="flex items-center gap-3 font-semibold">
                  <MessageCircle className="w-5 h-5 text-[#1D8A4E]" />
                  WhatsApp / Phone: {PROFILE.phone}
                </span>
                <ExternalLink className="w-4 h-4 text-[#F6C324]" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-3 bg-[#1C3328] border-2 border-[#2D4D3D] hover:border-[#F6C324] transition-colors"
              >
                <span className="flex items-center gap-3 font-semibold">
                  <LinkedInIcon className="w-5 h-5 text-[#7AD0F5]" />
                  linkedin.com/in/muhamad-bayu-khayatullah
                </span>
                <ExternalLink className="w-4 h-4 text-[#F6C324]" />
              </a>
              <a
                href={PROFILE.canvaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-4 py-3 bg-[#1C3328] border-2 border-[#2D4D3D] hover:border-[#F6C324] transition-colors"
              >
                <span className="flex items-center gap-3 font-semibold">
                  <Sparkles className="w-5 h-5 text-[#F37C22]" />
                  muhamadbayu.my.canva.site
                </span>
                <ExternalLink className="w-4 h-4 text-[#F6C324]" />
              </a>
            </div>
          </div>

          {/* Direct Message Deed Form */}
          <form
            onSubmit={handleContactSubmit}
            className="bg-[#FAF6EB] text-[#141A17] border-4 border-[#141A17] shadow-[8px_8px_0_#0d1812] p-6 space-y-4"
          >
            <div className="font-mono-code text-xs font-bold text-[#D92B2B] uppercase border-b-2 border-[#141A17] pb-2">
              {lang === "en"
                ? "BANK TELEGRAM · SEND DIRECT OFFER"
                : "TELEGRAM BANK · KIRIM PESAN LANGSUNG"}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="cName"
                className="block font-mono-code text-xs font-bold uppercase"
              >
                {lang === "en" ? "PLAYER NAME" : "NAMA ANDA"}
              </label>
              <input
                id="cName"
                type="text"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder={
                  lang === "en" ? "e.g. Ahmad Fauzan" : "mis. Ahmad Fauzan"
                }
                className="w-full px-3.5 py-2.5 bg-[#FFFDF7] border-2 border-[#141A17] text-sm focus:outline-none focus:ring-2 focus:ring-[#F6C324]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="cEmail"
                className="block font-mono-code text-xs font-bold uppercase"
              >
                {lang === "en" ? "YOUR EMAIL" : "EMAIL ANDA"}
              </label>
              <input
                id="cEmail"
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full px-3.5 py-2.5 bg-[#FFFDF7] border-2 border-[#141A17] text-sm focus:outline-none focus:ring-2 focus:ring-[#F6C324]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="cMsg"
                className="block font-mono-code text-xs font-bold uppercase"
              >
                {lang === "en" ? "MESSAGE" : "PESAN"}
              </label>
              <textarea
                id="cMsg"
                rows={4}
                required
                value={contactMessage}
                onChange={(e) => setContactMessage(e.target.value)}
                placeholder={
                  lang === "en"
                    ? "Tell me about your project, role, or collaboration..."
                    : "Ceritakan proyek, peluang kerja, atau kolaborasi Anda..."
                }
                className="w-full px-3.5 py-2.5 bg-[#FFFDF7] border-2 border-[#141A17] text-sm focus:outline-none focus:ring-2 focus:ring-[#F6C324]"
              />
            </div>

            <button
              type="submit"
              className="mono-btn bg-[#D92B2B] text-[#FFFDF7] w-full py-3 text-base"
            >
              {lang === "en" ? "SEND MESSAGE ➔" : "KIRIM PESAN ➔"}
            </button>

            {formSent && (
              <div className="p-3 bg-[#CBE6D4] border-2 border-[#141A17] font-mono-code text-xs font-bold text-[#141A17]">
                ✓{" "}
                {lang === "en"
                  ? "Message prepared! Opening your mail client..."
                  : "Pesan siap dikirim! Membuka aplikasi email Anda..."}
              </div>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0d1812] text-[#CBE6D4] py-8">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code">
          <div className="font-bold text-[#FFFDF7]">
            MUHAMAD BAYU KHAYATULLAH // MONOPOLY EDITION 2026
          </div>
          <div className="flex flex-wrap items-center gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#F6C324] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div>© 2026 Muhamad Bayu Khayatullah.</div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showToTop && (
        <button
          type="button"
          onClick={() => {
            playClickSound(soundEnabled);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="fixed bottom-5 right-5 z-40 mono-btn bg-[#F6C324] text-[#141A17] w-11 h-11"
          aria-label="Back to top"
          title="Back to GO"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Interactive Modals */}
      <DiceBoardModal
        isOpen={diceModalOpen}
        onClose={() => setDiceModalOpen(false)}
        lang={lang}
        soundEnabled={soundEnabled}
        position={boardPosition}
        setPosition={setBoardPosition}
      />

      <DetailModal
        modal={activeModal}
        onClose={() => setActiveModal(null)}
        lang={lang}
      />
    </div>
  );
}
