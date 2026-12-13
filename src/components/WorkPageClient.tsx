"use client";

import React from "react";
import { Building2, CheckCircle2, MapPin } from "lucide-react";
import { WORK_EXPERIENCE } from "@/data/portfolio";
import {
  ExperiencePageShell,
  ORG_PILL_GLASS_STYLES,
} from "@/components/ExperienceShowcaseCard";
import { PropertyVisual } from "@/components/MonopolyArtwork";

const WORK_PROJECT_CARDS = [
  {
    id: "work-etl-reconciliation",
    badge: "ETL & RECONCILIATION",
    color: "darkblue" as const,
    visualType: "dashboard" as const,
    title: "GOOGLE FORMS ETL & PDDIKTI RECONCILIATION",
    org: "Career Center UIN Jakarta • Pustipanda & PDDIKTI",
    description:
      "Extracted, cleaned, and standardized raw Tracer Study data from Google Forms to eliminate anomalies and duplicates, then performed cross-validation between Pustipanda and PDDIKTI databases.",
  },
  {
    id: "work-realtime-dashboard",
    badge: "BI & REPORTING",
    color: "green" as const,
    visualType: "community" as const,
    title: "REAL-TIME TRACER STUDY DASHBOARD & EVALUATION REPORT",
    org: "Career Center UIN Jakarta • Monitoring & Analytics",
    description:
      "Developed real-time data visualization dashboards to consolidate active survey progress and aggregated all cleaned datasets to compile the final Tracer Study evaluation report.",
  },
  {
    id: "work-whatsapp-blast",
    badge: ">650 MSG / WEEK",
    color: "orange" as const,
    visualType: "outreach" as const,
    title: "TARGETED WHATSAPP OUTREACH OPERATIONS",
    org: "Career Center UIN Jakarta • Survey Response Growth",
    description:
      "Executed large-scale, targeted WhatsApp broadcast campaigns exceeding 650 messages per week to accelerate respondent participation and optimize Tracer Study completion rates.",
  },
];

export function WorkPageClient() {
  const work = WORK_EXPERIENCE[0];
  const bluePill = ORG_PILL_GLASS_STYLES[work.color];

  return (
    <ExperiencePageShell
      title="WORK EXPERIENCE"
      rightControls={
        <span className="glass-pill inline-flex items-center self-start sm:self-auto rounded-full px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#15489C]">
          {work.org} &bull; {work.period}
        </span>
      }
    >
      {/* Main Role Overview Glass Card */}
      <article className="mt-8 glass-deed-card rounded-2xl p-5 sm:p-6">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div>
            <span
              style={{
                background: bluePill.background,
                color: bluePill.color,
                boxShadow: bluePill.shadow,
              }}
              className="inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-wide border border-white/80 backdrop-blur-md"
            >
              {work.period}
            </span>

            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-[#141A17]">
              {work.role.en}
            </h2>

            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-semibold text-[#15489C]">
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-4 h-4 shrink-0" />
                {work.org}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#54635A] font-medium">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                {work.location}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 lg:max-w-sm lg:justify-end">
            {work.tags.map((tag) => (
              <span
                key={tag}
                className="glass-pill font-mono text-[11px] font-bold px-2.5 py-1 rounded-full text-[#141A17]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="my-4 h-px w-full bg-[#141A17]/10" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {work.bullets.en.map((bullet, idx) => (
            <div
              key={idx}
              className="glass-subcard rounded-xl px-4 py-3 flex items-start gap-2.5 text-xs sm:text-sm text-[#141A17]"
            >
              <CheckCircle2 className="w-4 h-4 text-[#1D8A4E] shrink-0 mt-0.5" />
              <span className="leading-relaxed">{bullet}</span>
            </div>
          ))}
        </div>
      </article>

      {/* Work Project Documentation Cards (Ready for Visual Documentation) */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {WORK_PROJECT_CARDS.map((card) => {
          const pillStyle = ORG_PILL_GLASS_STYLES[card.color];
          return (
            <article
              key={card.id}
              className="glass-deed-card rounded-2xl p-2.5 flex flex-col h-full transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="relative">
                <div className="h-44 sm:h-48 w-full rounded-xl overflow-hidden bg-[#13253D] border border-white/70 shadow-inner">
                  <PropertyVisual type={card.visualType} />
                </div>
                <span
                  style={{
                    background: pillStyle.background,
                    color: pillStyle.color,
                    boxShadow: pillStyle.shadow,
                  }}
                  className="absolute -bottom-3 left-3 z-10 inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-wide border border-white/80 backdrop-blur-md"
                >
                  {card.badge}
                </span>
              </div>

              <div className="pt-5 px-2.5 pb-2.5 flex-1 flex flex-col">
                <h3 className="font-display text-[17px] font-bold uppercase leading-snug text-[#141A17] tracking-tight">
                  {card.title}
                </h3>
                <p className="mt-1 flex items-start gap-1.5 text-[11.5px] font-medium text-[#54635A] leading-snug">
                  <Building2 className="w-3.5 h-3.5 text-[#7B8B82] shrink-0 mt-0.5" />
                  <span>{card.org}</span>
                </p>
                <p className="mt-2.5 text-[12px] leading-relaxed text-[#2D3831]">
                  {card.description}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </ExperiencePageShell>
  );
}
