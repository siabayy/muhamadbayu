"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  Briefcase,
  Building2,
  CheckCircle2,
  Dices,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Users,
  Wrench,
  X,
} from "lucide-react";
import {
  CERTIFICATION_ITEMS,
  EDUCATION_ITEMS,
  HARD_SKILLS,
  HERO_MENU_ITEMS,
  ORG_EXPERIENCE,
  PROFILE,
  PROPERTY_PROJECTS,
  SOFT_SKILLS,
  VOLUNTEER_EXPERIENCE,
  WORK_EXPERIENCE,
  type CertificationItem,
  type Lang,
  type OrgExperience,
} from "@/data/portfolio";
import {
  HeroMonopolyPropsBackdrop,
  InstagramIcon,
  LinkedInIcon,
  PropertyVisual,
  ToolIcon,
  TopHatToken,
} from "./MonopolyArtwork";
import { AnimatedHeroDice } from "./AnimatedHeroDice";
import { CertificateVisual } from "./CertificateArtwork";
import { ORG_PILL_GLASS_STYLES } from "./ExperienceShowcaseCard";
import { PROPERTY_COLOR_STYLES } from "./BoardHelpers";
import { DiceBoardModal } from "./DiceBoardModal";
import { DetailModal, type ActiveModal } from "./DetailModal";

export function MonopolyPortfolio() {
  const [lang, setLang] = useState<Lang>("en");
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [preloaderPct, setPreloaderPct] = useState(18);
  const [scrollPct, setScrollPct] = useState(0);
  const [showToTop, setShowToTop] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeHeroIdx, setActiveHeroIdx] = useState(2);
  const [activeFilter, setActiveFilter] = useState<
    "all" | "data" | "outreach" | "leadership"
  >("all");
  const [selectedSoftSkill, setSelectedSoftSkill] = useState(0);

  const [diceModalOpen, setDiceModalOpen] = useState(false);
  const [boardPosition, setBoardPosition] = useState(0);
  const [activeModal, setActiveModal] = useState<ActiveModal>(null);
  const [selectedCert, setSelectedCert] = useState<CertificationItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [formStatus, setFormStatus] = useState<
    "idle" | "sending" | "sent" | "needs_activation" | "error"
  >("idle");
  const [formErrorMsg, setFormErrorMsg] = useState("");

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
      setActiveHeroIdx((prev) => (prev + 1) % HERO_MENU_ITEMS.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveHeroIdx(
        (prev) => (prev - 1 + HERO_MENU_ITEMS.length) % HERO_MENU_ITEMS.length
      );
    } else if (e.key === "Enter") {
      const targetHref = HERO_MENU_ITEMS[activeHeroIdx].href;
      const el = document.querySelector(targetHref);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROPERTY_PROJECTS;
    return PROPERTY_PROJECTS.filter((p) => p.category === activeFilter);
  }, [activeFilter]);

  const openMailtoFallback = () => {
    const subject = encodeURIComponent(
      `[Portfolio Inquiry] Message from ${contactName || "Recruiter"}`
    );
    const body = encodeURIComponent(
      `Name: ${contactName}\nEmail: ${contactEmail}\n\nMessage:\n${contactMessage}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formStatus === "sending") return;

    const trimmedName = contactName.trim();
    const trimmedEmail = contactEmail.trim();
    const trimmedMessage = contactMessage.trim();

    setFormStatus("sending");
    setFormErrorMsg("");

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 18000);

    try {
      const apiRes = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedMessage,
        }),
        signal: controller.signal,
      });

      const apiData = (await apiRes.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        needsActivation?: boolean;
      };

      if (apiRes.ok && apiData.ok) {
        setFormStatus("sent");
        setContactName("");
        setContactEmail("");
        setContactMessage("");
      } else if (apiData.needsActivation) {
        setFormStatus("needs_activation");
      } else {
        setFormStatus("error");
        setFormErrorMsg(
          apiData.error ||
            (lang === "en"
              ? "Unable to send directly right now. Please use the Email App button below."
              : "Gagal mengirim langsung saat ini. Silakan gunakan tombol Buka Aplikasi Email di bawah.")
        );
      }
    } catch {
      setFormStatus("error");
      setFormErrorMsg(
        lang === "en"
          ? "Request timed out. Please use the Email App button below."
          : "Waktu koneksi habis. Silakan gunakan tombol Buka Aplikasi Email di bawah."
      );
    } finally {
      clearTimeout(timer);
    }
  };

  const navItems = [
    { href: "#about", label: lang === "en" ? "BIO" : "PROFIL" },
    { href: "#projects", label: lang === "en" ? "PROJECTS" : "PROYEK" },
    { href: "#skills", label: lang === "en" ? "SKILLS" : "KEAHLIAN" },
    { href: "#deeds", label: lang === "en" ? "EXPERIENCE" : "PENGALAMAN" },
    {
      href: "#achievements",
      label: lang === "en" ? "CERTIFICATION" : "SERTIFIKASI",
    },
    { href: "#contact", label: lang === "en" ? "CONTACT" : "KONTAK" },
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

      {/* Clear Frosted-Glass Monopoly Navbar (No GO BAYU.BOARD brand text) */}
      <header className="fixed top-0 inset-x-0 z-30 bg-white/42 backdrop-blur-xl border-b border-white/55 shadow-[0_4px_24px_rgba(12,35,64,0.08)]">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 h-14 flex items-center justify-between lg:justify-center gap-4 lg:gap-8">
          <nav className="hidden lg:flex items-center gap-6">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-display font-bold uppercase text-sm tracking-wide text-[#141A17] hover:text-[#D92B2B] transition-colors drop-shadow-[0_1px_0_rgba(255,255,255,0.65)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Compact Nav Hint */}
          <span className="lg:hidden font-display font-bold uppercase text-sm tracking-wide text-[#141A17]">
            PORTFOLIO MENU
          </span>

          <div className="flex items-center gap-2.5 lg:ml-6">
            {/* Language Switcher */}
            <button
              type="button"
              onClick={() => {
                setLang((prev) => (prev === "en" ? "id" : "en"));
              }}
              className="px-3 py-1 rounded-xl bg-white/50 hover:bg-[#F6C324] backdrop-blur-md border border-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] font-mono-code text-xs font-bold cursor-pointer transition-colors"
              aria-label="Toggle language"
              title={
                lang === "en"
                  ? "Ganti ke Bahasa Indonesia"
                  : "Switch to English"
              }
            >
              <span className={lang === "en" ? "text-[#D92B2B]" : "opacity-55"}>
                EN
              </span>
              <span className="mx-1 opacity-40">/</span>
              <span className={lang === "id" ? "text-[#D92B2B]" : "opacity-55"}>
                ID
              </span>
            </button>

            {/* Primary CTA: Roll Dice */}
            <button
              type="button"
              onClick={() => {
                setDiceModalOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-white/55 hover:bg-[#F6C324] backdrop-blur-md text-[#141A17] border border-white/80 shadow-[0_2px_10px_rgba(12,35,64,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] px-3.5 sm:px-4 py-1 font-display font-bold uppercase tracking-wide text-xs sm:text-sm cursor-pointer transition-colors"
            >
              <Dices className="w-4 h-4" />
              <span>{lang === "en" ? "ROLL DICE" : "KOCOK DADU"}</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-1.5 rounded-xl bg-white/60 backdrop-blur-md border border-white/80 shadow-xs cursor-pointer"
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
          <div className="lg:hidden bg-white/85 backdrop-blur-xl border-t border-white/60 px-4 py-3 grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => {
                  setMobileMenuOpen(false);
                }}
                className="px-3 py-2 rounded-xl bg-white/75 border border-white/90 font-display font-bold uppercase text-sm text-center"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* ============================================
          HERO: MONOPOLY WORLD BOARD & ANIMATED DICE
          ============================================ */}
      <section
        id="hero"
        className="relative bg-[#1666B1] border-b-4 border-[#141A17] pt-20 pb-6 md:pt-22 md:pb-8 overflow-hidden"
      >
        {/* Static 3D Monopoly World Board Background */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <Image
            src="/hero-board-bg.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_38%] scale-[1.06]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c3a6e]/20 via-transparent to-[#0b2f5c]/55" />
        </div>

        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 relative z-10 flex flex-col justify-between">
          {/* Clear Frosted Colored Glass Title Banner & Subtitle */}
          <div className="text-center space-y-2.5">
            <div className="banner-red-glass inline-block rounded-2xl px-6 sm:px-11 py-2.5 sm:py-3.5 -rotate-1">
              <h1 className="font-display text-3xl sm:text-5xl md:text-[54px] font-bold text-[#FFFDF7] uppercase tracking-wider drop-shadow-[2px_3px_0_rgba(20,26,23,0.45)] leading-none">
                {PROFILE.name}
              </h1>
            </div>
            <div>
              <span className="banner-gold-glass inline-block rounded-xl px-4 py-1 font-mono-code text-xs sm:text-sm font-bold uppercase text-[#141A17]">
                {PROFILE.role[lang]}
              </span>
            </div>
          </div>

          {/* Continuously Looping 3D Animated Dice in Board Center */}
          <div className="my-5 sm:my-7 flex justify-center">
            <AnimatedHeroDice onClick={() => setDiceModalOpen(true)} />
          </div>

          {/* Two-Column Frosted Glass Board Console */}
          <div className="grid lg:grid-cols-[1.32fr_0.92fr] gap-5 items-stretch">
            {/* Left: Dark Frosted Smoke Glass Command Menu */}
            <div
              className="bg-[#0a1917]/60 backdrop-blur-xl text-[#FFFDF7] border border-white/30 rounded-2xl shadow-[0_18px_42px_rgba(6,20,38,0.34),inset_0_1px_1px_rgba(255,255,255,0.25)] p-4 sm:p-5 flex flex-col justify-between focus:outline-none"
              tabIndex={0}
              onKeyDown={handleHeroKeyDown}
              aria-label="Portfolio Board Navigation Menu"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-white/15">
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

                <div className="py-2.5 space-y-2">
                  {HERO_MENU_ITEMS.map((item, idx) => {
                    const isActive = idx === activeHeroIdx;
                    return (
                      <a
                        key={item.id}
                        href={item.href}
                        onMouseEnter={() => {
                          if (activeHeroIdx !== idx) {
                            setActiveHeroIdx(idx);
                          }
                        }}
                        className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl border transition-all ${
                          isActive
                            ? "bg-[#F6C324] text-[#141A17] border-white/80 shadow-[0_6px_18px_rgba(246,195,36,0.35)] translate-x-1"
                            : "bg-white/10 text-[#FFFDF7] border-white/15 hover:bg-white/18 hover:border-[#F6C324]/60"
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
                          className={`font-mono-code text-[10px] font-bold px-2.5 py-0.5 rounded-md border ${
                            isActive
                              ? "bg-[#141A17] text-[#F6C324] border-[#141A17]"
                              : "bg-black/30 text-[#CBE6D4] border-white/20"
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
              <div className="space-y-2.5 pt-2 border-t border-white/15">
                <div className="rounded-xl bg-black/35 border border-white/15 px-3 py-2 font-mono-code text-xs text-[#CBE6D4] flex items-start gap-2">
                  <span className="text-[#F6C324] font-bold shrink-0">
                    BANK&gt;
                  </span>
                  <span>{HERO_MENU_ITEMS[activeHeroIdx].preview[lang]}</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setDiceModalOpen(true);
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-b from-[#EF3B3B] to-[#C81E1E] hover:from-[#F04E4E] hover:to-[#D92B2B] text-[#FFFDF7] border border-white/40 shadow-md px-4 py-2 font-display font-bold uppercase tracking-wide text-xs sm:text-sm cursor-pointer transition-all"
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

            {/* Right: Clear Frosted White Glass Card with Bayu Cutout & Monopoly Props */}
            <div className="bg-white/68 backdrop-blur-xl border border-white/85 rounded-2xl shadow-[0_18px_42px_rgba(6,20,38,0.28),inset_0_1.5px_1px_rgba(255,255,255,0.9)] p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between pb-2">
                <span className="inline-flex items-center gap-1.5 font-mono-code text-[11px] font-bold rounded-full bg-[#16A34A] text-[#FFFDF7] px-3 py-1 shadow-xs">
                  <GraduationCap className="w-3.5 h-3.5" />
                  MAHASISWA
                </span>
                <span className="font-mono-code text-[11px] font-bold text-[#D92B2B]">
                  PLAYER #01
                </span>
              </div>

              {/* Cutout Portrait Frame Centered & Attached Flush to Bottom Name Layer */}
              <div className="relative mx-auto w-full max-w-[340px] h-[288px] sm:h-[300px] -mt-2 mb-0 flex items-end justify-center">
                {/* Inner Frosted Mint Card Sitting Flush Against Name Bar */}
                <div
                  className="absolute inset-x-10 top-6 bottom-0 rounded-t-2xl bg-[#DDF0E8]/78 backdrop-blur-sm border-x-2 border-t-2 border-white/95 shadow-[inset_0_2px_10px_rgba(255,255,255,0.7)] overflow-hidden"
                  aria-hidden="true"
                />
                <HeroMonopolyPropsBackdrop />
                <div className="relative z-20 h-full aspect-[474/826] translate-x-[22px] sm:translate-x-[24px] translate-y-[27px] sm:translate-y-[29px]">
                  <Image
                    src="/bayu-hero-cutout.png"
                    alt="Muhamad Bayu Khayatullah"
                    fill
                    priority
                    sizes="(max-width: 1024px) 220px, 220px"
                    className="object-contain object-bottom drop-shadow-[0_6px_12px_rgba(12,35,64,0.18)]"
                  />
                </div>
              </div>

              {/* Bottom Identity Bar (Frosted Ice Glass Beneath Unclipped Sneaker) */}
              <div className="relative z-10 bg-gradient-to-br from-white/85 via-[#E8F3FB]/72 to-[#D4E9F8]/78 backdrop-blur-xl border-2 border-white/95 rounded-xl px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-[0_10px_26px_rgba(12,35,64,0.16),inset_0_1.5px_2px_rgba(255,255,255,0.98)]">
                <div className="min-w-0">
                  <div className="font-display text-[15.5px] sm:text-[17px] font-bold uppercase leading-tight text-[#141A17] tracking-normal">
                    {PROFILE.name}
                  </div>
                  <div className="font-mono-code text-[10px] sm:text-[10.5px] text-[#435249] font-bold">
                    UIN SYARIF HIDAYATULLAH JAKARTA
                  </div>
                </div>
                <span className="si-glass-badge font-mono-code text-[11px] font-extrabold px-3 py-1.5 rounded-xl text-[#141A17] shrink-0">
                  SI &apos;24
                </span>
              </div>
            </div>
          </div>

          {/* Hero Bottom Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-5 font-mono-code text-xs font-bold text-[#E2F2FF] drop-shadow-[1px_1px_0_#0b2b4e]">
            <span>© 2026 {PROFILE.name.toUpperCase()}</span>
            <span>SOUTH TANGERANG / JAKARTA</span>
          </div>
        </div>
      </section>

      {/* ============================================
          STAGE 01: PLAYER PROFILE & BIO (ABOUT)
          ============================================ */}
      <section
        id="about"
        className="relative py-16 md:py-20 bg-[#F2ECE0] border-b-4 border-[#141A17] overflow-hidden"
      >
        {/* Ambient Soft Color Glows Visible Through Frosted Glass Layers */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute -top-24 right-[6%] w-80 h-80 rounded-full bg-[#F6C324]/28 blur-3xl" />
          <div className="absolute top-1/3 -left-20 w-72 h-72 rounded-full bg-[#7AD0F5]/30 blur-3xl" />
          <div className="absolute -bottom-24 right-[28%] w-80 h-80 rounded-full bg-[#1D8A4E]/18 blur-3xl" />
          <div className="absolute bottom-8 left-[18%] w-64 h-64 rounded-full bg-[#D92B2B]/12 blur-3xl" />
        </div>

        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 space-y-6 relative z-10">
          {/* Top Header Glass Layer */}
          <div className="glass-layer rounded-2xl px-6 sm:px-8 py-6 space-y-2.5">
            <span className="glass-pill inline-block font-mono-code text-[11px] font-bold tracking-wider px-3.5 py-1 rounded-full text-[#C81E1E] uppercase">
              {lang === "en" ? "SPACE 01 : PLAYER" : "PETAK 01 : PEMAIN"}
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#141A17]">
              {lang === "en"
                ? "HELLO, I'M MUHAMAD BAYU!"
                : "HALO, SAYA MUHAMAD BAYU!"}
            </h2>
            <p className="text-[#435249] text-sm sm:text-base">
              {lang === "en"
                ? "Information Systems student at UIN Syarif Hidayatullah Jakarta"
                : "Mahasiswa Sistem Informasi di UIN Syarif Hidayatullah Jakarta"}
            </p>
          </div>

          <div className="grid lg:grid-cols-[340px_1fr] gap-6 items-start">
            {/* Left Glass Layer: PLAYER PROFILE + Real Photo + Progress + Connect */}
            <div className="glass-layer rounded-2xl p-5 space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold tracking-wider uppercase text-[#141A17]">
                  PLAYER PROFILE
                </span>
                <span className="glass-pill font-mono-code text-[10px] font-bold px-2.5 py-0.5 rounded-full text-[#435249]">
                  TANGSEL, ID
                </span>
              </div>

              {/* Clear Portrait Photo Frame */}
              <div className="relative rounded-xl overflow-hidden border border-white/80 shadow-sm bg-[#CBD5E1] aspect-[4/4.3]">
                <Image
                  src="/bayu-profile.jpg"
                  alt="Muhamad Bayu Khayatullah"
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover object-[50%_14%] brightness-[1.03] contrast-[1.02]"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#141A17]/50 via-[#141A17]/12 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-2.5 bottom-2.5 rounded-lg bg-[#156E3E]/72 backdrop-blur-md border border-white/35 px-3 py-1.5 text-[#FFFDF7] shadow-md">
                  <div className="flex items-center gap-1.5 font-mono-code text-[10px] font-bold tracking-wide">
                    <span className="w-2 h-2 rounded-full bg-[#4ADE80] shrink-0" />
                    <span>
                      {lang === "en"
                        ? "READY TO HIRE · OPEN TO OPPORTUNITIES"
                        : "SIAP BERKOLABORASI · TERBUKA PELUANG"}
                    </span>
                  </div>
                  <div className="font-mono-code text-[10px] text-[#DCFCE7] pl-3.5 mt-0.5">
                    PLAYER #01 : DATA SPECIALIST &amp; LEADER
                  </div>
                </div>
              </div>

              {/* Academic Degree Progress Bar */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between font-mono-code text-[11px] font-bold">
                  <span className="text-[#141A17]">
                    {lang === "en" ? "DEGREE PROGRESS" : "PROGRES STUDI"}
                  </span>
                  <span className="text-[#1D8A4E]">2024 – 2027</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/55 border border-white/80 overflow-hidden">
                  <div className="h-full bg-[#1D8A4E] w-[62%] rounded-full" />
                </div>
                <div className="text-[11px] text-[#435249] font-medium">
                  UIN Syarif Hidayatullah Jakarta · Information Systems
                </div>
              </div>

              {/* Social & Quick Connect List */}
              <div className="space-y-2 pt-1">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="glass-pill flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm text-[#141A17]"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Mail className="w-4 h-4 text-[#D92B2B] shrink-0" />
                    <span className="truncate">{PROFILE.email}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#435249] shrink-0" />
                </a>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm text-[#141A17]"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageCircle className="w-4 h-4 text-[#1D8A4E] shrink-0" />
                    <span>WhatsApp ({PROFILE.phone})</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#435249] shrink-0" />
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm text-[#141A17]"
                >
                  <span className="flex items-center gap-2.5">
                    <LinkedInIcon className="w-4 h-4 text-[#15489C] shrink-0" />
                    <span>LinkedIn Profile</span>
                  </span>
                  <ExternalLink className="w-4 h-4 text-[#435249] shrink-0" />
                </a>
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-pill flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-sm text-[#141A17]"
                >
                  <span className="flex items-center gap-2.5">
                    <InstagramIcon className="w-4 h-4 text-[#D93B8A] shrink-0" />
                    <span>Instagram Profile</span>
                  </span>
                  <ExternalLink className="w-4 h-4 text-[#435249] shrink-0" />
                </a>
              </div>
            </div>

            {/* Right Column: Clear Frosted Glass Profile, Education, and 3 Metrics */}
            <div className="space-y-5">
              {/* Glass Layer 1: > MY PROFILE */}
              <div className="glass-layer rounded-2xl p-6 space-y-3.5">
                <div className="font-mono-code text-xs font-bold text-[#C81E1E] tracking-wider uppercase">
                  &gt; {lang === "en" ? "MY PROFILE" : "PROFIL SAYA"}
                </div>
                {PROFILE.bio[lang].map((paragraph, i) => (
                  <p
                    key={i}
                    className="text-sm sm:text-[15px] text-[#141A17] leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
                <div className="pt-1 flex flex-wrap gap-2">
                  {[
                    lang === "en" ? "Data Management" : "Manajemen Data",
                    lang === "en" ? "Administration" : "Administrasi",
                    "Networking",
                    lang === "en" ? "English (Active)" : "Bahasa Inggris (Aktif)",
                  ].map((focus) => (
                    <span
                      key={focus}
                      className="glass-pill font-mono-code text-[11px] font-bold px-2.5 py-1 rounded-lg text-[#141A17]"
                    >
                      #{focus}
                    </span>
                  ))}
                </div>
              </div>

              {/* Glass Layer 2: > EDUCATION */}
              <div className="glass-layer rounded-2xl p-6 space-y-3.5">
                <div className="font-mono-code text-xs font-bold text-[#C81E1E] tracking-wider uppercase">
                  &gt; {lang === "en" ? "EDUCATION" : "PENDIDIKAN"}
                </div>
                <p className="text-sm sm:text-[15px] text-[#141A17] leading-relaxed">
                  {PROFILE.educationSummary[lang]}
                </p>
                <div className="pt-3 border-t border-white/70 space-y-0.5">
                  <div className="font-bold text-sm text-[#141A17]">
                    {lang === "en"
                      ? "Undergraduate Education (Aug 2024 – Aug 2027 Expected)"
                      : "Pendidikan S1 (Agu 2024 – Agu 2027)"}
                  </div>
                  <div className="text-sm text-[#435249]">
                    Universitas Islam Negeri Syarif Hidayatullah Jakarta, Indonesia
                  </div>
                  <div className="text-sm font-medium text-[#1D8A4E]">
                    {lang === "en"
                      ? "Undergraduate Information Systems"
                      : "S1 Sistem Informasi"}
                  </div>
                </div>
              </div>

              {/* Bottom Row: 3 Clear Glass Metric Cards */}
              <div className="grid sm:grid-cols-3 gap-4">
                {PROFILE.metrics.map((m) => (
                  <div
                    key={m.value}
                    className="glass-layer rounded-2xl px-4 py-5 text-center space-y-1"
                  >
                    <div className="font-mono-code text-2xl font-extrabold text-[#141A17]">
                      {m.value}
                    </div>
                    <div className="text-[11px] font-bold uppercase tracking-wide text-[#435249]">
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
          STAGE 02: EXPERIENCE & EDUCATION (FROSTED COLORED GLASS)
          ============================================ */}
      <section
        id="deeds"
        className="relative py-16 md:py-20 bg-[#D0E9DA] border-b-4 border-[#141A17] overflow-hidden"
      >
        {/* Ambient Soft Color Glows Behind Frosted Glass Cards */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute -top-20 left-[12%] w-80 h-80 rounded-full bg-[#7AD0F5]/30 blur-3xl" />
          <div className="absolute top-1/4 right-[8%] w-80 h-80 rounded-full bg-[#D92B2B]/14 blur-3xl" />
          <div className="absolute bottom-12 left-[22%] w-72 h-72 rounded-full bg-[#15489C]/14 blur-3xl" />
          <div className="absolute -bottom-20 right-[18%] w-80 h-80 rounded-full bg-[#F6C324]/24 blur-3xl" />
        </div>

        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 space-y-8 relative z-10">
          <div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#141A17]">
              {lang === "en"
                ? "EXPERIENCE & EDUCATION"
                : "PENGALAMAN & PENDIDIKAN"}
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-7 items-start">
            {/* LEFT COLUMN: Work Experience + Education Railroads */}
            <div className="space-y-7">
              {/* Work Experience Deed (Blue Frosted Glass) */}
              {WORK_EXPERIENCE.map((work) => (
                <div
                  key={work.id}
                  className="glass-deed-card rounded-2xl overflow-hidden"
                >
                  <div className="glass-header-blue text-[#FFFDF7] px-5 py-3.5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-5 h-5" />
                      <span className="font-display text-xl font-bold uppercase">
                        {lang === "en"
                          ? "WORK EXPERIENCE"
                          : "PENGALAMAN KERJA"}
                      </span>
                    </div>
                    <span className="font-mono-code text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-white/15 border border-white/35 text-[#FFFDF7] backdrop-blur-xs">
                      {work.period}
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    <div>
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
                          className="glass-pill font-mono-code text-[11px] font-bold px-2.5 py-1 rounded-lg text-[#141A17]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      href="/work"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#1E293B]/90 hover:bg-[#0F172A] text-[#FFFDF7] border border-white/25 shadow-md px-4 py-2.5 font-display font-bold uppercase tracking-wide text-xs cursor-pointer transition-all"
                    >
                      OPEN ALL
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}

              {/* Education (Dark Frosted Glass) */}
              <div className="glass-deed-card rounded-2xl overflow-hidden">
                <div className="glass-header-dark text-[#FFFDF7] px-5 py-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-[#F6C324]" />
                    <span className="font-display text-xl font-bold uppercase">
                      {lang === "en" ? "EDUCATION" : "RIWAYAT PENDIDIKAN"}
                    </span>
                  </div>
                  <span className="font-mono-code text-[11px] px-2.5 py-0.5 rounded-md bg-white/10 border border-[#F6C324]/45 text-[#F6C324] font-bold">
                    4 LEVELS
                  </span>
                </div>
                <div className="p-5 divide-y divide-white/65">
                  {EDUCATION_ITEMS.map((edu) => (
                    <div key={edu.id} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-end gap-2">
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

            {/* RIGHT COLUMN: Organizational (Red Glass) + Volunteer (Green Glass) + Skills (Gold Glass) */}
            <div className="space-y-7">
              {[
                {
                  key: "organizational",
                  headerClass: "glass-header-red",
                  icon: <Users className="w-5 h-5" />,
                  title: lang === "en" ? "ORGANIZATIONAL" : "ORGANISASI",
                  badge: `${ORG_EXPERIENCE.length} ROLES`,
                  items: ORG_EXPERIENCE,
                  href: "/organizational",
                  cta:
                    lang === "en"
                      ? `OPEN ALL ${ORG_EXPERIENCE.length} ORGANIZATIONAL ROLES`
                      : `LIHAT SEMUA ${ORG_EXPERIENCE.length} PERAN ORGANISASI`,
                },
                {
                  key: "volunteer",
                  headerClass: "glass-header-green",
                  icon: <HeartHandshake className="w-5 h-5" />,
                  title: "VOLUNTEER",
                  badge: `${VOLUNTEER_EXPERIENCE.length} ROLES`,
                  items: VOLUNTEER_EXPERIENCE.slice(0, 2),
                  href: "/volunteer",
                  cta:
                    lang === "en"
                      ? `OPEN ALL ${VOLUNTEER_EXPERIENCE.length} VOLUNTEER ROLES (MILAD, PR, PERSAMI, ENGLISH CLUB)`
                      : `LIHAT SEMUA ${VOLUNTEER_EXPERIENCE.length} PERAN VOLUNTEER (MILAD, HUMAS, PERSAMI, ENGLISH CLUB)`,
                },
              ].map((section) => (
                <div
                  key={section.key}
                  className="glass-deed-card rounded-2xl overflow-hidden"
                >
                  <div
                    className={`${section.headerClass} text-[#FFFDF7] px-5 py-3.5 flex items-center justify-between`}
                  >
                    <div className="flex items-center gap-2">
                      {section.icon}
                      <span className="font-display text-xl font-bold uppercase">
                        {section.title}
                      </span>
                    </div>
                    <span className="font-mono-code text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-white/15 border border-white/40 text-[#FFFDF7]">
                      {section.badge}
                    </span>
                  </div>

                  <div className="p-5 space-y-4">
                    {section.items.map((org: OrgExperience) => {
                      const c = PROPERTY_COLOR_STYLES[org.color];
                      return (
                        <div
                          key={org.id}
                          className="glass-subcard rounded-xl p-4 space-y-1.5"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className="font-mono-code text-[10px] font-bold px-2.5 py-0.5 rounded-md border border-white/50 shadow-xs"
                              style={{ backgroundColor: c.bg, color: c.text }}
                            >
                              {org.period}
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

                    <Link
                      href={section.href}
                      className="banner-gold-glass inline-flex items-center justify-center gap-2 rounded-xl text-[#141A17] px-4 py-2.5 font-display font-bold uppercase tracking-wide text-xs w-full cursor-pointer transition-transform hover:-translate-y-0.5"
                    >
                      {section.cta}
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              ))}

              {/* Skills (Gold Frosted Glass) */}
              <div id="skills" className="glass-deed-card rounded-2xl overflow-hidden">
                <div className="glass-header-gold text-[#141A17] px-5 py-3.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Wrench className="w-5 h-5" />
                    <span className="font-display text-xl font-bold uppercase">
                      {lang === "en" ? "SKILLS" : "KEAHLIAN"}
                    </span>
                  </div>
                  <span className="font-mono-code text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-black/15 border border-black/15 text-[#141A17]">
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
                          className="glass-subcard rounded-xl flex items-center gap-3 p-2.5 hover:bg-white/80 transition-colors"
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
                  <div className="pt-2 border-t border-white/70 space-y-3">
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
                            setSelectedSoftSkill(idx);
                          }}
                          className={`font-mono-code text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer transition-all ${
                            selectedSoftSkill === idx
                              ? "bg-[#1D8A4E] text-[#FFFDF7] border border-white/60 shadow-sm"
                              : "glass-pill text-[#141A17]"
                          }`}
                        >
                          {s.name[lang]}
                        </button>
                      ))}
                    </div>
                    <div className="glass-subcard rounded-xl p-3 text-xs sm:text-sm text-[#141A17]">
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
          STAGE 03: FEATURED PROPERTIES (FROSTED COLORED GLASS)
          ============================================ */}
      <section
        id="projects"
        className="relative py-16 md:py-20 bg-[#F2ECE0] border-b-4 border-[#141A17] overflow-hidden"
      >
        {/* Ambient Soft Glows Behind Frosted Glass Cards */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute -top-24 left-[10%] w-80 h-80 rounded-full bg-[#15489C]/16 blur-3xl" />
          <div className="absolute top-1/3 right-[8%] w-80 h-80 rounded-full bg-[#1D8A4E]/18 blur-3xl" />
          <div className="absolute bottom-8 left-[28%] w-72 h-72 rounded-full bg-[#D92B2B]/14 blur-3xl" />
          <div className="absolute -bottom-20 right-[22%] w-80 h-80 rounded-full bg-[#F6C324]/24 blur-3xl" />
        </div>

        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 space-y-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#141A17]">
                {lang === "en"
                  ? "Featured Portfolio Properties"
                  : "Properti & Studi Kasus Pilihan"}
              </h2>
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
                    setActiveFilter(tab.id);
                  }}
                  className={`font-mono-code text-xs font-bold px-3.5 py-2 rounded-xl cursor-pointer transition-all ${
                    activeFilter === tab.id
                      ? "glass-header-red text-[#FFFDF7] border border-white/60 shadow-md"
                      : "glass-pill text-[#141A17]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            {filteredProjects.map((project) => {
              const headerClass =
                project.color === "darkblue"
                  ? "glass-header-blue text-[#FFFDF7]"
                  : project.color === "green"
                  ? "glass-header-green text-[#FFFDF7]"
                  : project.color === "red"
                  ? "glass-header-red text-[#FFFDF7]"
                  : "glass-header-gold text-[#141A17]";

              return (
                <article
                  key={project.id}
                  className="glass-deed-card rounded-2xl flex flex-col justify-between overflow-hidden transition-transform duration-200 hover:-translate-y-1"
                >
                  <div>
                    {/* Frosted Colored Monopoly Deed Header */}
                    <div
                      className={`${headerClass} px-5 py-3 flex items-center justify-between gap-2`}
                    >
                      <span className="font-mono-code text-[11px] font-bold">
                        {project.badge[lang]}
                      </span>
                      <span className="font-mono-code text-[11px] font-bold px-2.5 py-0.5 rounded-md bg-white/85 text-[#141A17] border border-white">
                        {project.metricChip}
                      </span>
                    </div>

                    {/* Visual Preview */}
                    <div
                      className={`relative border-b border-white/60 overflow-hidden ${
                        project.previewImage
                          ? "aspect-[16/9] bg-white"
                          : "h-48 bg-[#141A17]"
                      }`}
                    >
                      {project.previewImage ? (
                        <Image
                          src={project.previewImage}
                          alt={project.title[lang]}
                          fill
                          unoptimized
                          sizes="(max-width: 768px) 100vw, 560px"
                          className="object-contain p-1"
                        />
                      ) : (
                        <PropertyVisual type={project.visualType} />
                      )}
                      <span className="banner-gold-glass absolute top-2.5 right-2.5 font-mono-code text-[10px] font-bold px-2.5 py-0.5 rounded-lg text-[#141A17]">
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
                            className="glass-pill font-mono-code text-[11px] font-bold px-2.5 py-1 rounded-lg text-[#141A17]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3">
                    <Link
                      href={`/projects/${project.id}`}
                      className="banner-gold-glass inline-flex items-center gap-2 rounded-xl text-[#141A17] px-4 py-2 font-display font-bold uppercase tracking-wide text-xs cursor-pointer transition-transform hover:-translate-y-0.5"
                    >
                      OPEN PROJECT
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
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
          STAGE 04: CERTIFICATION (1-ROW CONTINUOUS LTR MARQUEE)
          ============================================ */}
      <section
        id="achievements"
        className="relative py-16 md:py-20 bg-[#D0E9DA] border-b-4 border-[#141A17] overflow-hidden"
      >
        {/* Ambient Soft Glows Behind Certification Glass Cards */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute -top-20 left-[14%] w-80 h-80 rounded-full bg-[#F37C22]/22 blur-3xl" />
          <div className="absolute top-1/4 right-[12%] w-80 h-80 rounded-full bg-[#1C7ED6]/22 blur-3xl" />
          <div className="absolute -bottom-24 left-[35%] w-80 h-80 rounded-full bg-[#F6C324]/22 blur-3xl" />
        </div>

        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 mb-8 relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#141A17]">
            {lang === "en" ? "CERTIFICATION" : "SERTIFIKASI"}
          </h2>

          <span className="glass-pill inline-flex items-center self-start sm:self-auto gap-2 rounded-full px-4 py-1.5 font-mono-code text-[11px] font-bold uppercase tracking-wider text-[#141A17]">
            <span
              className={`w-2 h-2 rounded-full ${
                selectedCert ? "bg-[#D92B2B]" : "bg-[#1D8A4E] animate-pulse"
              }`}
            />
            {selectedCert
              ? lang === "en"
                ? "PAUSED · VIEWING CERTIFICATE"
                : "BERHENTI · MELIHAT SERTIFIKAT"
              : lang === "en"
                ? "CLICK ANY CERTIFICATE TO INSPECT"
                : "KLIK SERTIFIKAT UNTUK MELIHAT JELAS"}
          </span>
        </div>

        {/* Continuous Left-to-Right 1-Row Certification Marquee */}
        <div className="cert-marquee-viewport relative z-10 w-full overflow-hidden py-3">
          <div
            className={`cert-marquee-track ${
              selectedCert ? "cert-marquee-paused" : ""
            }`}
          >
            {[0, 1].map((dupIdx) => (
              <div
                key={dupIdx}
                className="flex items-stretch gap-5 pr-5 shrink-0"
                aria-hidden={dupIdx === 1}
              >
                {CERTIFICATION_ITEMS.map((cert) => {
                  const pillStyle = ORG_PILL_GLASS_STYLES[cert.color];
                  return (
                    <button
                      key={`${dupIdx}-${cert.id}`}
                      type="button"
                      tabIndex={dupIdx === 1 ? -1 : 0}
                      onClick={() => setSelectedCert(cert)}
                      className="w-[290px] sm:w-[330px] shrink-0 glass-deed-card rounded-2xl p-2.5 text-left flex flex-col justify-between cursor-pointer transition-transform duration-200 hover:-translate-y-1"
                    >
                      <div>
                        <div className="relative h-44 w-full rounded-xl overflow-hidden border border-white/80 shadow-inner">
                          <CertificateVisual
                            cert={cert}
                            lang={lang}
                            variant="card"
                          />
                        </div>

                        <div className="pt-3.5 px-2 space-y-1.5">
                          <span
                            style={{
                              background: pillStyle.background,
                              color: pillStyle.color,
                              boxShadow: pillStyle.shadow,
                            }}
                            className="inline-flex items-center rounded-full px-2.5 py-0.5 font-mono-code text-[10px] font-bold tracking-wide border border-white/75"
                          >
                            {cert.year} &bull; {cert.code}
                          </span>
                          <h3 className="font-display text-lg font-bold uppercase text-[#141A17] leading-snug line-clamp-2">
                            {cert.title[lang]}
                          </h3>
                          <p className="text-xs font-medium text-[#435249] line-clamp-1">
                            {cert.issuer[lang]}
                          </p>
                        </div>
                      </div>

                      <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-2 font-mono-code text-[11px] font-bold text-[#141A17]">
                        <span className="inline-flex items-center gap-1 text-[#1D8A4E] min-w-0 truncate">
                          <Award className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{cert.credentialId}</span>
                        </span>
                        <span className="underline shrink-0">
                          {lang === "en" ? "VIEW" : "LIHAT"} →
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================
          CORNER SPACE: FREE PARKING / CONNECT (FROSTED GLASS)
          ============================================ */}
      <section
        id="contact"
        className="relative py-16 md:py-20 bg-[#102019] text-[#FFFDF7] border-b-4 border-[#141A17] overflow-hidden"
      >
        {/* Ambient Emerald, Gold & Sky Glows Behind Glass Panels */}
        <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
          <div className="absolute -top-24 left-[8%] w-80 h-80 rounded-full bg-[#1D8A4E]/28 blur-3xl" />
          <div className="absolute top-1/3 right-[10%] w-80 h-80 rounded-full bg-[#F6C324]/18 blur-3xl" />
          <div className="absolute -bottom-24 left-[32%] w-80 h-80 rounded-full bg-[#1C7ED6]/20 blur-3xl" />
        </div>

        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 items-start relative z-10">
          <div className="space-y-6">
            <div className="space-y-2.5">
              <span className="banner-gold-glass inline-block font-mono-code text-xs font-bold px-3.5 py-1 rounded-full text-[#141A17]">
                {lang === "en"
                  ? "CORNER SPACE : FREE PARKING & CONNECT"
                  : "SUDUT PAPAN : FREE PARKING & KONTAK"}
              </span>
              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase">
                {lang === "en"
                  ? "Let's know & Collaborate!"
                  : "Mari Mengenal & Berkolaborasi!"}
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
                className="glass-dark-panel rounded-xl flex items-center justify-between px-4 py-3.5 hover:border-[#F6C324]/80 transition-all hover:-translate-y-0.5"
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
                className="glass-dark-panel rounded-xl flex items-center justify-between px-4 py-3.5 hover:border-[#F6C324]/80 transition-all hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-3 font-semibold">
                  <MessageCircle className="w-5 h-5 text-[#4ADE80]" />
                  WhatsApp / Phone: {PROFILE.phone}
                </span>
                <ExternalLink className="w-4 h-4 text-[#F6C324]" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-dark-panel rounded-xl flex items-center justify-between px-4 py-3.5 hover:border-[#F6C324]/80 transition-all hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-3 font-semibold">
                  <LinkedInIcon className="w-5 h-5 text-[#7AD0F5]" />
                  linkedin.com/in/muhamad-bayu-khayatullah
                </span>
                <ExternalLink className="w-4 h-4 text-[#F6C324]" />
              </a>
              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-dark-panel rounded-xl flex items-center justify-between px-4 py-3.5 hover:border-[#F6C324]/80 transition-all hover:-translate-y-0.5"
              >
                <span className="flex items-center gap-3 font-semibold">
                  <InstagramIcon className="w-5 h-5 text-[#F472B6]" />
                  @mhdbayyy · Instagram
                </span>
                <ExternalLink className="w-4 h-4 text-[#F6C324]" />
              </a>
            </div>
          </div>

          {/* Direct Message Frosted Glass Form */}
          <form
            onSubmit={handleContactSubmit}
            className="glass-form-card rounded-2xl text-[#141A17] p-6 space-y-4"
          >
            <div className="border-b border-[#141A17]/15 pb-3">
              <span className="banner-gold-glass inline-block font-mono-code text-xs font-bold px-3 py-1 rounded-lg text-[#141A17] uppercase">
                {lang === "en"
                  ? "SEND DIRECT MESSAGES"
                  : "KIRIM PESAN LANGSUNG"}
              </span>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="cName"
                className="block font-mono-code text-xs font-bold uppercase text-[#141A17]"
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/75 backdrop-blur-sm border border-[#141A17]/20 text-sm text-[#141A17] focus:outline-none focus:ring-2 focus:ring-[#F6C324]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="cEmail"
                className="block font-mono-code text-xs font-bold uppercase text-[#141A17]"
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/75 backdrop-blur-sm border border-[#141A17]/20 text-sm text-[#141A17] focus:outline-none focus:ring-2 focus:ring-[#F6C324]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="cMsg"
                className="block font-mono-code text-xs font-bold uppercase text-[#141A17]"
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/75 backdrop-blur-sm border border-[#141A17]/20 text-sm text-[#141A17] focus:outline-none focus:ring-2 focus:ring-[#F6C324]"
              />
            </div>

            <button
              type="submit"
              disabled={formStatus === "sending"}
              className="banner-red-glass rounded-xl text-[#FFFDF7] w-full py-3 font-display font-bold uppercase tracking-wide text-base cursor-pointer transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {formStatus === "sending"
                ? lang === "en"
                  ? "SENDING MESSAGE..."
                  : "MENGIRIM PESAN..."
                : lang === "en"
                ? "SEND MESSAGE ➔"
                : "KIRIM PESAN ➔"}
            </button>

            {formStatus === "sent" && (
              <div className="p-3.5 rounded-xl bg-[#DCFCE7]/85 border border-[#16A34A]/40 font-mono-code text-xs font-bold text-[#14532D]">
                ✓{" "}
                {lang === "en"
                  ? `Message delivered directly to ${PROFILE.email}! Thank you for reaching out.`
                  : `Pesan berhasil terkirim langsung ke ${PROFILE.email}! Terima kasih telah menghubungi.`}
              </div>
            )}

            {formStatus === "needs_activation" && (
              <div className="p-3.5 rounded-xl bg-[#FEF3C7]/90 border border-[#D97706]/40 font-mono-code text-xs font-bold text-[#78350F] space-y-2">
                <div>
                  !{" "}
                  {lang === "en"
                    ? `Activation email sent to ${PROFILE.email}. Click "Activate Form" once in Gmail to complete direct delivery.`
                    : `Email aktivasi dikirim ke ${PROFILE.email}. Klik "Activate Form" sekali di Gmail untuk mengaktifkan pengiriman langsung.`}
                </div>
                <button
                  type="button"
                  onClick={openMailtoFallback}
                  className="underline cursor-pointer"
                >
                  {lang === "en"
                    ? "Or send via Email App now →"
                    : "Atau kirim lewat aplikasi Email sekarang →"}
                </button>
              </div>
            )}

            {formStatus === "error" && (
              <div className="p-3.5 rounded-xl bg-[#FEE2E2]/90 border border-[#DC2626]/40 font-mono-code text-xs font-bold text-[#7F1D1D] space-y-2">
                <div>✕ {formErrorMsg}</div>
                <button
                  type="button"
                  onClick={openMailtoFallback}
                  className="underline cursor-pointer"
                >
                  {lang === "en"
                    ? "Open Email App to send directly →"
                    : "Buka aplikasi Email untuk mengirim →"}
                </button>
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

      {/* Back to Top Button (Frosted Amber Glass) */}
      {showToTop && (
        <button
          type="button"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="totop-glass fixed bottom-5 right-5 z-40 w-11 h-11 rounded-xl flex items-center justify-center cursor-pointer"
          aria-label="Back to top"
          title="Back to GO"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
        </button>
      )}

      {/* Interactive Modals */}
      <DiceBoardModal
        isOpen={diceModalOpen}
        onClose={() => setDiceModalOpen(false)}
        lang={lang}
        position={boardPosition}
        setPosition={setBoardPosition}
      />

      <DetailModal
        modal={activeModal}
        onClose={() => setActiveModal(null)}
        lang={lang}
      />

      {/* Full Clear Frosted-Glass Certificate Viewer (Pauses Marquee & Returns Back) */}
      {selectedCert && (
        <div
          className="fixed inset-0 z-50 bg-[#0d1812]/70 backdrop-blur-md overflow-y-auto py-8 px-4 sm:px-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={selectedCert.title[lang]}
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="w-full max-w-4xl glass-deed-card rounded-3xl p-4 sm:p-6 space-y-4 my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Back Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono-code text-xs font-bold uppercase tracking-wider text-[#141A17] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                {lang === "en"
                  ? "BACK TO CERTIFICATION"
                  : "KEMBALI KE SERTIFIKASI"}
              </button>

              <span className="glass-pill inline-flex items-center rounded-full px-3.5 py-1.5 font-mono-code text-[11px] font-bold text-[#1D8A4E]">
                {selectedCert.code} &bull; {selectedCert.year}
              </span>
            </div>

            {/* Large Clear Certificate Preview */}
            <div className="relative h-[50vh] sm:h-[60vh] max-h-[560px] w-full rounded-2xl overflow-hidden border-2 border-white/85 shadow-lg bg-white/90">
              <CertificateVisual
                cert={selectedCert}
                lang={lang}
                variant="detail"
              />
            </div>

            {/* Certificate Details & Quick Navigation */}
            <div className="glass-subcard rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-[#141A17]">
                  {selectedCert.title[lang]}
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-[#15489C]">
                  {selectedCert.issuer[lang]} &bull; ID:{" "}
                  {selectedCert.credentialId}
                </p>
                <p className="text-xs sm:text-sm text-[#3B4A41] leading-relaxed">
                  {selectedCert.description[lang]}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const idx = CERTIFICATION_ITEMS.findIndex(
                      (c) => c.id === selectedCert.id
                    );
                    const prevIdx =
                      (idx - 1 + CERTIFICATION_ITEMS.length) %
                      CERTIFICATION_ITEMS.length;
                    setSelectedCert(CERTIFICATION_ITEMS[prevIdx]);
                  }}
                  className="glass-pill rounded-xl px-3.5 py-2.5 font-mono-code text-xs font-bold text-[#141A17] cursor-pointer"
                >
                  &larr; PREV
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const idx = CERTIFICATION_ITEMS.findIndex(
                      (c) => c.id === selectedCert.id
                    );
                    const nextIdx = (idx + 1) % CERTIFICATION_ITEMS.length;
                    setSelectedCert(CERTIFICATION_ITEMS[nextIdx]);
                  }}
                  className="glass-pill rounded-xl px-3.5 py-2.5 font-mono-code text-xs font-bold text-[#141A17] cursor-pointer"
                >
                  NEXT &rarr;
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="banner-gold-glass inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 font-display font-bold uppercase tracking-wide text-xs text-[#141A17] cursor-pointer transition-transform hover:-translate-y-0.5"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {lang === "en" ? "BACK TO LIST" : "KEMBALI KE DAFTAR"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
