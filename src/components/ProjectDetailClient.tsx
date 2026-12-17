"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  BarChart3,
  CheckCircle2,
  Compass,
  Database,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Lightbulb,
  Maximize2,
  Sparkles,
  TrendingUp,
  Users,
  Wrench,
  X,
} from "lucide-react";
import type { PropertyProject } from "@/data/portfolio";
import { PropertyVisual } from "@/components/MonopolyArtwork";
import { ORG_PILL_GLASS_STYLES } from "@/components/ExperienceShowcaseCard";

export function ProjectDetailClient({
  project,
}: {
  project: PropertyProject;
}) {
  const [zoomedItem, setZoomedItem] = useState<{
    title: string;
    caption: string;
    image: string;
  } | null>(null);
  const [showPdfViewer, setShowPdfViewer] = useState(false);

  const isModalOpen = Boolean(zoomedItem || showPdfViewer);

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomedItem(null);
        setShowPdfViewer(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const pillStyle = ORG_PILL_GLASS_STYLES[project.color];
  const mainMonitor = project.gallery?.[0];
  const secondaryGallery = project.gallery?.slice(1) ?? [];
  const questMetaRows = project.questInfo
    ? [
        { label: "PROJECT NAME", value: project.questInfo.projectTitle, accent: false },
        ...(project.questInfo.role
          ? [{ label: "MY ROLE", value: project.questInfo.role, accent: true }]
          : []),
        ...(project.questInfo.institution
          ? [{ label: "INSTITUTION", value: project.questInfo.institution, accent: false }]
          : []),
        ...(project.questInfo.scopeCoverage
          ? [{ label: "SCOPE & COVERAGE", value: project.questInfo.scopeCoverage, accent: false }]
          : []),
        ...(project.questInfo.verifiedData
          ? [{ label: "VERIFIED DATA", value: project.questInfo.verifiedData, accent: true }]
          : []),
        { label: "PLATFORM / TOOLS", value: project.questInfo.platformTools, accent: true },
      ]
    : [];

  return (
    <main className="min-h-screen bg-[#D0E9DA] text-[#141A17] relative overflow-x-clip py-8 sm:py-12">
      {/* Subtle Pastel Ambient Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-20 left-8 w-80 h-80 rounded-full bg-[#FFFFFF]/55 blur-3xl" />
        <div className="absolute top-28 right-12 w-96 h-96 rounded-full bg-[#A8E0C2]/55 blur-3xl" />
        <div className="absolute bottom-12 left-1/3 w-96 h-96 rounded-full bg-[#B7D7F2]/55 blur-3xl" />
        <div className="absolute bottom-0 right-16 w-80 h-80 rounded-full bg-[#FFF2CC]/55 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
        {/* Top Back Link */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/#projects"
            className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B4A41]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            BACK TO PROJECTS
          </Link>

          <span
            style={{
              background: pillStyle.background,
              color: pillStyle.color,
              boxShadow: pillStyle.shadow,
            }}
            className="inline-flex items-center rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider border border-white/80 backdrop-blur-md"
          >
            {project.badge.en} &bull; {project.period}
          </span>
        </div>

        {/* Project Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-3xl">
            <h1 className="font-display text-4xl sm:text-5xl md:text-[52px] font-bold uppercase tracking-tight text-[#141A17] leading-none">
              {project.title.en}
            </h1>

            {project.tools && project.tools.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-[11px] font-bold text-[#141A17]"
                  >
                    <Layers className="w-3.5 h-3.5 text-[#15489C]" />
                    {tool}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Primary External Actions */}
          {(project.dashboardUrl ||
            project.datasetUrl ||
            project.questInfo?.kaggleUrl ||
            project.questInfo?.pptUrl) && (
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {project.dashboardUrl && (
                <a
                  href={project.dashboardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-header-blue inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-display font-bold uppercase tracking-wide text-xs text-[#FFFDF7] border border-white/70 shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <BarChart3 className="w-4 h-4" />
                  {project.dashboardLabel ?? "LIVE TABLEAU DASHBOARD"}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.questInfo?.pptUrl && (
                <button
                  type="button"
                  onClick={() => setShowPdfViewer(true)}
                  className="banner-gold-glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-display font-bold uppercase tracking-wide text-xs text-[#141A17] shadow-md transition-transform hover:-translate-y-0.5 cursor-pointer"
                >
                  <FileText className="w-4 h-4" />
                  VIEW PPT (PDF)
                </button>
              )}
              {project.questInfo?.kaggleUrl && (
                <a
                  href={project.questInfo.kaggleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="banner-gold-glass inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-display font-bold uppercase tracking-wide text-xs text-[#141A17] shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <Database className="w-4 h-4" />
                  OPEN DATASET ON KAGGLE
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.datasetUrl && (
                <a
                  href={project.datasetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-header-green inline-flex items-center gap-2 rounded-xl px-4 py-2.5 font-display font-bold uppercase tracking-wide text-xs text-[#FFFDF7] border border-white/70 shadow-md transition-transform hover:-translate-y-0.5"
                >
                  <Database className="w-4 h-4" />
                  GOOGLE SHEETS
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Dataset Scope KPI Strip */}
        {project.datasetStats && project.datasetStats.length > 0 && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {project.datasetStats.map((stat) => (
              <div
                key={stat.label.en}
                className="glass-deed-card rounded-2xl p-4 sm:p-5 flex flex-col justify-center"
              >
                <div className="font-display text-3xl sm:text-4xl font-bold text-[#15489C] leading-none">
                  {stat.value}
                </div>
                <div className="mt-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#435249]">
                  {stat.label.en}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Featured Institutional Callout (e.g. Largest Faculty Dataset at UIN Jakarta) */}
        {project.featuredCallout && (
          <section className="glass-deed-card rounded-2xl p-5 sm:p-6 border border-white/85">
            <div className="space-y-1.5">
              <span className="banner-gold-glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#141A17]">
                <Award className="w-3.5 h-3.5 text-[#15489C]" />
                {project.featuredCallout.badge}
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-bold uppercase text-[#141A17]">
                {project.featuredCallout.headline}
              </h2>
              <p className="text-xs sm:text-sm text-[#2D3831] leading-relaxed max-w-4xl">
                {project.featuredCallout.detail}
              </p>
            </div>
          </section>
        )}

        {/* Featured Dashboard Monitor Showcase OR Default Visual */}
        {mainMonitor ? (
          <article className="glass-deed-card rounded-3xl p-3 sm:p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <span className="glass-pill rounded-full px-3 py-1 font-mono text-[10.5px] font-bold text-[#15489C]">
                  {mainMonitor.badge}
                </span>
                <h2 className="font-display text-lg sm:text-xl font-bold uppercase text-[#141A17]">
                  {mainMonitor.title.en}
                </h2>
              </div>

              <button
                type="button"
                onClick={() =>
                  setZoomedItem({
                    title: mainMonitor.title.en,
                    caption: mainMonitor.caption.en,
                    image: mainMonitor.image,
                  })
                }
                className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-bold text-[#141A17] cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                ZOOM VIEW
              </button>
            </div>

            <button
              type="button"
              onClick={() =>
                setZoomedItem({
                  title: mainMonitor.title.en,
                  caption: mainMonitor.caption.en,
                  image: mainMonitor.image,
                })
              }
              className="relative block w-full aspect-[1024/575] rounded-2xl overflow-hidden bg-white border border-white/85 shadow-inner cursor-pointer group"
            >
              <Image
                src={mainMonitor.image}
                alt={mainMonitor.title.en}
                fill
                unoptimized
                priority
                sizes="(max-width: 1280px) 95vw, 1200px"
                className="object-contain transition-transform duration-300 group-hover:scale-[1.01]"
              />
            </button>

            <p className="px-1 text-xs sm:text-sm text-[#3B4A41] leading-relaxed">
              {mainMonitor.caption.en}
            </p>
          </article>
        ) : (
          <div className="glass-deed-card rounded-3xl p-3 sm:p-4">
            <div className="relative h-56 sm:h-72 w-full rounded-2xl overflow-hidden bg-[#13253D] border border-white/80">
              <PropertyVisual type={project.visualType} />
            </div>
          </div>
        )}

        {/* Quest Information + Background Project & Skills Bento Row */}
        {project.questInfo || project.backgroundProject ? (
          <div className="space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* QUEST INFORMATION CARD */}
              {project.questInfo && (
                <section className="glass-deed-card rounded-2xl overflow-hidden lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <div className="glass-header-blue text-[#FFFDF7] px-5 py-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-display text-lg font-bold uppercase">
                        <Compass className="w-4 h-4 text-[#F6C324]" />
                        QUEST INFORMATION
                      </span>
                      <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/15 border border-white/40">
                        {project.deedNumber}
                      </span>
                    </div>

                    <div className="p-5 space-y-2.5">
                      {questMetaRows.map((row) => (
                        <div key={row.label} className="glass-subcard rounded-xl p-3">
                          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#54635A]">
                            {row.label}
                          </div>
                          <div
                            className={`mt-1 text-xs sm:text-sm font-semibold ${
                              row.label === "PROJECT NAME"
                                ? "font-display text-base sm:text-lg font-bold uppercase text-[#141A17]"
                                : row.accent
                                ? "text-[#15489C]"
                                : "text-[#141A17]"
                            }`}
                          >
                            {row.value}
                          </div>
                        </div>
                      ))}

                      {project.questInfo.datasetSourceName && project.questInfo.kaggleUrl && (
                        <div className="glass-subcard rounded-xl p-3.5 space-y-2.5">
                          <div>
                            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#54635A]">
                              DATASET SOURCE
                            </div>
                            <div className="mt-1 text-xs sm:text-sm font-semibold text-[#141A17]">
                              {project.questInfo.datasetSourceName}
                            </div>
                          </div>

                          <a
                            href={project.questInfo.kaggleUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="banner-gold-glass inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2 font-display font-bold uppercase tracking-wide text-xs text-[#141A17] transition-transform hover:-translate-y-0.5"
                          >
                            OPEN DATASET ON KAGGLE
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      )}

                      {project.questInfo.pptUrl && (
                        <div className="glass-subcard rounded-xl p-3.5 space-y-2.5">
                          <div>
                            <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#54635A]">
                              EXECUTIVE PRESENTATION DECK
                            </div>
                            <div className="mt-1 text-xs sm:text-sm font-semibold text-[#141A17]">
                              {project.questInfo.pptTitle ??
                                `${project.title.en} — Presentation Deck`}
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-2">
                            <button
                              type="button"
                              onClick={() => setShowPdfViewer(true)}
                              className="banner-gold-glass inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-3.5 py-2 font-display font-bold uppercase tracking-wide text-xs text-[#141A17] transition-transform hover:-translate-y-0.5 cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              VIEW PPT DECK
                            </button>
                            <a
                              href={project.questInfo.pptUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="glass-pill inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2 font-mono text-[11px] font-bold uppercase text-[#15489C]"
                            >
                              PDF
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </section>
              )}

              {/* BACKGROUND PROJECT + KEY PARAMETERS + SKILLS & TECHNOLOGIES */}
              <section
                className={`glass-deed-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between space-y-5 ${
                  project.questInfo ? "lg:col-span-7" : "lg:col-span-12"
                }`}
              >
                <div className="space-y-3">
                  <span className="glass-pill inline-block rounded-full px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#15489C]">
                    {project.keyParameters
                      ? "INSTITUTIONAL SCOPE & METHODOLOGY"
                      : "DATASET & CONTEXT"}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#141A17]">
                    {project.keyParameters
                      ? "Background & Institutional Scope"
                      : "Background Project"}
                  </h2>
                  {project.backgroundProject && (
                    <p className="text-sm leading-relaxed text-[#2D3831]">
                      {project.backgroundProject.en}
                    </p>
                  )}
                  <p className="text-sm leading-relaxed text-[#3B4A41]">
                    {project.summary.en}
                  </p>
                </div>

                {project.keyParameters && project.keyParameters.length > 0 && (
                  <div className="space-y-2.5">
                    <div className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#141A17]">
                      KEY PARAMETERS
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {project.keyParameters.map((param) => (
                        <div
                          key={param.label}
                          className="glass-subcard rounded-xl px-3.5 py-2.5"
                        >
                          <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#54635A]">
                            {param.label}
                          </div>
                          <div className="mt-0.5 text-xs sm:text-sm font-semibold text-[#141A17]">
                            {param.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {project.skillsTechnologies &&
                  project.skillsTechnologies.length > 0 && (
                    <div className="glass-subcard rounded-2xl p-4 space-y-2.5">
                      <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[#141A17]">
                        <Wrench className="w-3.5 h-3.5 text-[#15489C]" />
                        SKILLS &amp; TECHNOLOGIES
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.skillsTechnologies.map((skill) => (
                          <span
                            key={skill}
                            className="glass-pill rounded-full px-3 py-1 font-mono text-[11px] font-bold text-[#141A17]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
              </section>
            </div>

            {/* KEY BUSINESS INSIGHTS */}
            {project.keyBusinessInsights &&
              project.keyBusinessInsights.length > 0 && (
                <section className="glass-deed-card rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="space-y-1">
                      <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#1D8A4E]">
                        <Sparkles className="w-3.5 h-3.5" />
                        TO-THE-POINT FINDINGS
                      </span>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#141A17]">
                        {project.competencyEvaluation
                          ? "Key Analytical Findings"
                          : "Key Business Insights"}
                      </h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {project.keyBusinessInsights.map((insight, idx) => (
                      <div
                        key={idx}
                        className="glass-subcard rounded-xl p-4 flex items-start gap-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#1D8A4E] shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <h3 className="font-display text-base font-bold uppercase text-[#141A17]">
                            {insight.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#2D3831] leading-relaxed">
                            {insight.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

            {/* ALUMNI OUTCOME DISTRIBUTION & SEGMENT DEEP DIVES */}
            {project.cohortOutcomes && project.cohortOutcomes.length > 0 && (
              <section className="glass-deed-card rounded-2xl p-5 sm:p-6 space-y-5">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div className="space-y-1">
                    <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#15489C]">
                      <Users className="w-3.5 h-3.5" />
                      COHORT OUTCOME BREAKDOWN
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#141A17]">
                      Post-Graduation Alumni Distribution &amp; Segment Insights
                    </h2>
                  </div>
                  <span className="banner-gold-glass rounded-xl px-3 py-1.5 font-mono text-xs font-bold text-[#141A17]">
                    N = 1,104 VERIFIED RESPONDENTS
                  </span>
                </div>

                {/* Stacked Proportional Bar */}
                <div className="space-y-2">
                  <div className="h-4 w-full rounded-full overflow-hidden flex bg-white/75 border border-white shadow-inner">
                    {project.cohortOutcomes.map((segment) => (
                      <div
                        key={segment.label}
                        style={{
                          width: `${segment.pct}%`,
                          backgroundColor: segment.accentColor,
                        }}
                        title={`${segment.label}: ${segment.pct}% (${segment.count})`}
                        className="h-full transition-all duration-300"
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {project.cohortOutcomes.map((segment) => (
                      <div
                        key={segment.label}
                        className="glass-subcard rounded-xl p-3.5 space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase text-[#3B4A41]">
                            <span
                              className="w-2.5 h-2.5 rounded-full shrink-0"
                              style={{ backgroundColor: segment.accentColor }}
                            />
                            {segment.label}
                          </span>
                          <span
                            className="font-mono text-xs font-bold"
                            style={{ color: segment.accentColor }}
                          >
                            {segment.pct}%
                          </span>
                        </div>
                        <div className="font-display text-xl font-bold text-[#141A17]">
                          {segment.count}
                        </div>
                        <p className="text-[11px] sm:text-xs text-[#3B4A41] leading-snug">
                          {segment.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {project.segmentDeepDives &&
                  project.segmentDeepDives.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {project.segmentDeepDives.map((seg) => (
                        <div
                          key={seg.badge}
                          className="glass-subcard rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-3"
                        >
                          <div className="space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="glass-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#15489C]">
                                {seg.badge}
                              </span>
                              <span className="font-mono text-[11px] font-bold text-[#1D8A4E]">
                                {seg.headlineMetric}
                              </span>
                            </div>

                            <h3 className="font-display text-lg sm:text-xl font-bold uppercase text-[#141A17]">
                              {seg.title}
                            </h3>

                            <ul className="space-y-1.5">
                              {seg.bullets.map((bullet, bIdx) => (
                                <li
                                  key={bIdx}
                                  className="flex items-start gap-2 text-xs sm:text-sm text-[#2D3831] leading-relaxed"
                                >
                                  <TrendingUp className="w-3.5 h-3.5 text-[#15489C] shrink-0 mt-1" />
                                  <span>{bullet}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="rounded-xl bg-white/70 border border-white px-3.5 py-2.5 text-xs text-[#141A17] leading-relaxed">
                            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#15489C] mr-1.5">
                              INSIGHT:
                            </span>
                            {seg.takeaway}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
              </section>
            )}

            {/* LEARNING METHOD & COMPETENCY EVALUATION */}
            {project.competencyEvaluation && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Evaluasi Metode Pembelajaran */}
                <section className="glass-deed-card rounded-2xl p-5 sm:p-6 lg:col-span-5 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#15489C]">
                        <GraduationCap className="w-3.5 h-3.5" />
                        TEACHING EVALUATION
                      </span>
                      <h2 className="font-display text-2xl font-bold uppercase text-[#141A17]">
                        Teaching &amp; Learning Methods
                      </h2>
                    </div>
                    <span className="banner-gold-glass rounded-xl px-3 py-1.5 font-mono text-xs font-bold text-[#141A17]">
                      AVG {project.competencyEvaluation.learningOverall}
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {project.competencyEvaluation.learningMethods.map((method) => (
                      <div key={method.name} className="glass-subcard rounded-xl p-3 space-y-1.5">
                        <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[#141A17]">
                          <span>{method.name}</span>
                          <span className="font-mono font-bold text-[#15489C]">
                            {method.score.toFixed(2)} / 5.00
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-white/75 overflow-hidden border border-white">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#15489C] to-[#2B8EF3]"
                            style={{ width: `${(method.score / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Evaluasi Kompetensi Lulusan */}
                <section className="glass-deed-card rounded-2xl p-5 sm:p-6 lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="space-y-1">
                      <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#1D8A4E]">
                        <Sparkles className="w-3.5 h-3.5" />
                        GRADUATE COMPETENCY
                      </span>
                      <h2 className="font-display text-2xl font-bold uppercase text-[#141A17]">
                        Competency Benchmark: Graduation vs Workplace
                      </h2>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-[11px] font-bold">
                      <span className="glass-pill rounded-full px-3 py-1 text-[#435249]">
                        GRADUATION: {project.competencyEvaluation.graduationAvg}
                      </span>
                      <span className="glass-pill rounded-full px-3 py-1 text-[#1D8A4E]">
                        WORKPLACE: {project.competencyEvaluation.workAvg}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {project.competencyEvaluation.competencies.map((comp) => {
                      const delta = comp.atWork - comp.atGraduation;
                      const deltaText =
                        delta >= 0 ? `+${delta.toFixed(2)}` : delta.toFixed(2);
                      return (
                        <div key={comp.name} className="glass-subcard rounded-xl p-3 space-y-1.5">
                          <div className="flex items-center justify-between gap-1.5">
                            <span className="font-display text-sm font-bold uppercase text-[#141A17]">
                              {comp.name}
                            </span>
                            <span
                              className={`font-mono text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                delta >= 0
                                  ? "bg-[#E2F6EA] text-[#1D8A4E]"
                                  : "bg-[#FCE8E6] text-[#B83227]"
                              }`}
                            >
                              {deltaText}
                            </span>
                          </div>
                          <div className="flex items-center justify-between font-mono text-[11px] text-[#3B4A41]">
                            <span>At Graduation: {comp.atGraduation.toFixed(2)}</span>
                            <span className="font-bold text-[#15489C]">
                              Workplace: {comp.atWork.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            )}

            {/* STRATEGIC RECOMMENDATIONS */}
            {project.strategicRecommendations &&
              project.strategicRecommendations.length > 0 && (
                <section className="glass-deed-card rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="space-y-1">
                    <span className="banner-gold-glass inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#141A17]">
                      <Lightbulb className="w-3.5 h-3.5 text-[#15489C]" />
                      ACTIONABLE TAKEAWAYS
                    </span>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#141A17]">
                      Strategic Recommendations for Career Center &amp; FITK
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {project.strategicRecommendations.map((rec) => (
                      <div
                        key={rec.priority}
                        className="glass-subcard rounded-xl p-4 space-y-1.5"
                      >
                        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#15489C]">
                          {rec.priority}
                        </span>
                        <h3 className="font-display text-base sm:text-lg font-bold uppercase text-[#141A17]">
                          {rec.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#2D3831] leading-relaxed">
                          {rec.action}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <section className="glass-deed-card rounded-2xl p-5 sm:p-6 lg:col-span-6 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <span className="glass-pill inline-block rounded-full px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#15489C]">
                  DASHBOARD PURPOSE & DESIGN
                </span>
                <h2 className="font-display text-2xl font-bold uppercase text-[#141A17]">
                  Project Overview
                </h2>
                <p className="text-sm leading-relaxed text-[#2D3831]">
                  {project.summary.en}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="glass-pill font-mono text-[11px] font-bold px-2.5 py-1 rounded-full text-[#141A17]"
                  >
                    #{tag.replace(/\s+/g, "")}
                  </span>
                ))}
              </div>
            </section>

            <section className="glass-deed-card rounded-2xl p-5 sm:p-6 lg:col-span-6 space-y-3">
              <span className="glass-pill inline-block rounded-full px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#1D8A4E]">
                INSIGHTS & STRATEGIC IMPACT
              </span>
              <h2 className="font-display text-2xl font-bold uppercase text-[#141A17]">
                Key Project Highlights
              </h2>

              <div className="space-y-2 pt-1">
                {project.highlights.en.map((item, idx) => (
                  <div
                    key={idx}
                    className="glass-subcard rounded-xl px-3.5 py-2.5 flex items-start gap-2.5 text-xs sm:text-sm text-[#141A17]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#1D8A4E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Supporting Documentation Showcase (Map + Cleaned Dataset) */}
        {secondaryGallery.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {secondaryGallery.map((item, idx) => {
              const colSpanClass =
                secondaryGallery.length === 1
                  ? "lg:col-span-12"
                  : secondaryGallery.length === 2
                  ? !project.datasetUrl
                    ? "lg:col-span-6"
                    : idx === 0
                    ? "lg:col-span-7"
                    : "lg:col-span-5"
                  : "lg:col-span-4";

              return (
                <article
                  key={item.id}
                  className={`glass-deed-card rounded-2xl p-3 sm:p-4 flex flex-col justify-between space-y-3 ${colSpanClass}`}
                >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="glass-pill rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#141A17]">
                      {item.badge}
                    </span>

                    <button
                      type="button"
                      onClick={() =>
                        setZoomedItem({
                          title: item.title.en,
                          caption: item.caption.en,
                          image: item.image,
                        })
                      }
                      className="glass-pill inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold text-[#141A17] cursor-pointer"
                    >
                      <Maximize2 className="w-3 h-3" />
                      ENLARGE
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setZoomedItem({
                        title: item.title.en,
                        caption: item.caption.en,
                        image: item.image,
                      })
                    }
                    className="relative block w-full h-64 sm:h-72 rounded-xl overflow-hidden bg-white border border-white/85 shadow-inner cursor-pointer group"
                  >
                    <Image
                      src={item.image}
                      alt={item.title.en}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 95vw, 55vw"
                      className="object-contain p-1 transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="px-1 space-y-1">
                    <h3 className="font-display text-xl font-bold uppercase text-[#141A17]">
                      {item.title.en}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#3B4A41] leading-relaxed">
                      {item.caption.en}
                    </p>
                  </div>
                </div>

                {idx === 0 && project.dashboardUrl && (
                  <a
                    href={project.dashboardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="banner-gold-glass inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-display font-bold uppercase tracking-wide text-xs text-[#141A17] transition-transform hover:-translate-y-0.5"
                  >
                    {project.dashboardLabel ?? "OPEN INTERACTIVE TABLEAU PUBLIC VIZ"}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {idx === 1 && project.datasetUrl && (
                  <a
                    href={project.datasetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="banner-gold-glass inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-display font-bold uppercase tracking-wide text-xs text-[#141A17] transition-transform hover:-translate-y-0.5"
                  >
                    OPEN FULL GOOGLE SHEETS DATASET
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}

                {idx === 1 && !project.datasetUrl && project.questInfo?.pptUrl && (
                  <button
                    type="button"
                    onClick={() => setShowPdfViewer(true)}
                    className="banner-gold-glass inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-display font-bold uppercase tracking-wide text-xs text-[#141A17] transition-transform hover:-translate-y-0.5 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    {project.questInfo.pptLabel ?? "VIEW PRESENTATION PPT (PDF)"}
                  </button>
                )}
              </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Zoom Overlay */}
      {zoomedItem && (
        <div
          className="fixed inset-0 z-50 bg-[#0d1812]/75 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedItem.title}
          onClick={() => setZoomedItem(null)}
        >
          <div
            className="w-full max-w-5xl glass-deed-card rounded-3xl p-4 sm:p-5 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-lg sm:text-2xl font-bold uppercase text-[#141A17]">
                {zoomedItem.title}
              </h3>
              <button
                type="button"
                onClick={() => setZoomedItem(null)}
                className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-bold text-[#141A17] cursor-pointer"
              >
                <X className="w-4 h-4" />
                CLOSE
              </button>
            </div>

            <div className="relative h-[58vh] sm:h-[68vh] w-full rounded-2xl overflow-hidden bg-white border border-white/90">
              <Image
                src={zoomedItem.image}
                alt={zoomedItem.title}
                fill
                unoptimized
                sizes="95vw"
                className="object-contain p-2"
              />
            </div>

            <p className="text-xs sm:text-sm text-[#3B4A41]">
              {zoomedItem.caption}
            </p>
          </div>
        </div>
      )}

      {/* Presentation PPT / PDF Preview Modal */}
      {showPdfViewer && project.questInfo?.pptUrl && (
        <div
          className="fixed inset-0 z-50 bg-[#0d1812]/75 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="Presentation PPT Viewer"
          onClick={() => setShowPdfViewer(false)}
        >
          <div
            className="w-full max-w-6xl glass-deed-card rounded-3xl p-4 sm:p-5 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-[#15489C]" />
                <h3 className="font-display text-lg sm:text-2xl font-bold uppercase text-[#141A17]">
                  {project.title.en} — PPT Deck
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={project.questInfo.pptUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="banner-gold-glass inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-bold text-[#141A17]"
                >
                  OPEN FULL PDF
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdfViewer(false)}
                  className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-bold text-[#141A17] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                  CLOSE
                </button>
              </div>
            </div>

            <div className="w-full h-[70vh] rounded-2xl overflow-hidden bg-white border border-white/90">
              <iframe
                src={project.questInfo.pptUrl}
                title={`${project.title.en} Presentation`}
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
