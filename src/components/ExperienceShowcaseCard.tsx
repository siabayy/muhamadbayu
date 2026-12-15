import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Building2 } from "lucide-react";
import type { OrgExperience, PropertyColor } from "@/data/portfolio";
import { OrgSceneArtwork } from "@/components/OrgSceneArtwork";

export const ORG_PILL_GLASS_STYLES: Record<
  PropertyColor,
  { background: string; color: string; shadow: string }
> = {
  green: {
    background:
      "linear-gradient(135deg, rgba(29, 138, 78, 0.92), rgba(21, 128, 61, 0.78))",
    color: "#FFFFFF",
    shadow: "0 6px 14px rgba(29, 138, 78, 0.28)",
  },
  red: {
    background:
      "linear-gradient(135deg, rgba(217, 43, 43, 0.92), rgba(185, 28, 28, 0.78))",
    color: "#FFFFFF",
    shadow: "0 6px 14px rgba(217, 43, 43, 0.28)",
  },
  orange: {
    background:
      "linear-gradient(135deg, rgba(243, 124, 34, 0.94), rgba(234, 88, 12, 0.8))",
    color: "#FFFFFF",
    shadow: "0 6px 14px rgba(243, 124, 34, 0.28)",
  },
  yellow: {
    background:
      "linear-gradient(135deg, rgba(235, 179, 24, 0.94), rgba(217, 152, 8, 0.8))",
    color: "#FFFFFF",
    shadow: "0 6px 14px rgba(217, 152, 8, 0.26)",
  },
  pink: {
    background:
      "linear-gradient(135deg, rgba(223, 74, 147, 0.92), rgba(190, 24, 93, 0.78))",
    color: "#FFFFFF",
    shadow: "0 6px 14px rgba(217, 59, 138, 0.26)",
  },
  lightblue: {
    background:
      "linear-gradient(135deg, rgba(94, 194, 238, 0.94), rgba(56, 172, 224, 0.8))",
    color: "#FFFFFF",
    shadow: "0 6px 14px rgba(56, 172, 224, 0.26)",
  },
  brown: {
    background:
      "linear-gradient(135deg, rgba(164, 140, 116, 0.94), rgba(133, 110, 88, 0.82))",
    color: "#FFFFFF",
    shadow: "0 6px 14px rgba(133, 110, 88, 0.26)",
  },
  darkblue: {
    background:
      "linear-gradient(135deg, rgba(21, 72, 156, 0.92), rgba(37, 99, 235, 0.78))",
    color: "#FFFFFF",
    shadow: "0 6px 14px rgba(21, 72, 156, 0.26)",
  },
  railroad: {
    background:
      "linear-gradient(135deg, rgba(20, 26, 23, 0.9), rgba(51, 65, 85, 0.78))",
    color: "#FFFFFF",
    shadow: "0 6px 14px rgba(20, 26, 23, 0.24)",
  },
  utility: {
    background:
      "linear-gradient(135deg, rgba(71, 85, 105, 0.92), rgba(51, 65, 85, 0.78))",
    color: "#FFFFFF",
    shadow: "0 6px 14px rgba(71, 85, 105, 0.24)",
  },
};

export const ORG_PHOTO_MAP: Record<
  string,
  { src: string; pos: string; height: string }
> = {
  "himsi-internal": {
    src: "/org-internal.jpg",
    pos: "object-[50%_15%]",
    height: "h-48 sm:h-56",
  },
  "meetup-16": {
    src: "/org-meetup16.jpg",
    pos: "object-[50%_20%]",
    height: "h-48 sm:h-52",
  },
  "milad-himsi": {
    src: "/org-milad.jpg",
    pos: "object-[50%_22%]",
    height: "h-48 sm:h-52",
  },
  "ramadhan-himsi": {
    src: "/org-ramadhan.jpg",
    pos: "object-[50%_25%]",
    height: "h-52 sm:h-60",
  },
  "pusat-karier-persami": {
    src: "/org-pusat-karier.jpg",
    pos: "object-[50%_22%]",
    height: "h-52 sm:h-60",
  },
  "english-club": {
    src: "/org-english-club.jpg",
    pos: "object-[55%_14%]",
    height: "h-52 sm:h-60",
  },
};

export function ExperiencePageShell({
  title,
  rightControls,
  children,
}: {
  title: string;
  rightControls?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#D0E9DA] text-[#141A17] relative overflow-x-clip py-8 sm:py-12">
      {/* Subtle Pastel Ambient Glows matching Space 02 frosted canvas */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-20 left-8 w-80 h-80 rounded-full bg-[#FFFFFF]/55 blur-3xl" />
        <div className="absolute top-28 right-12 w-96 h-96 rounded-full bg-[#A8E0C2]/55 blur-3xl" />
        <div className="absolute bottom-12 left-1/3 w-96 h-96 rounded-full bg-[#FFF2CC]/55 blur-3xl" />
        <div className="absolute bottom-0 right-16 w-80 h-80 rounded-full bg-[#B7D7F2]/45 blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Link
          href="/#deeds"
          className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B4A41]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          BACK TO EXPERIENCE
        </Link>

        <div className="mt-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <h1 className="font-display text-4xl sm:text-5xl md:text-[54px] font-bold uppercase tracking-tight text-[#141A17] leading-none">
            {title}
          </h1>
          {rightControls}
        </div>

        {children}
      </div>
    </main>
  );
}

export function ExperienceStandardCard({
  org,
  colSpanClass,
  isParagraphStyle,
}: {
  org: OrgExperience;
  colSpanClass: string;
  isParagraphStyle: boolean;
}) {
  const pillStyle = ORG_PILL_GLASS_STYLES[org.color];
  const photo = ORG_PHOTO_MAP[org.id];
  const bannerHeightClass = photo ? photo.height : "h-48 sm:h-52";

  return (
    <article
      className={`glass-deed-card rounded-2xl p-2.5 flex flex-col h-full transition-transform duration-200 hover:-translate-y-0.5 ${colSpanClass}`}
    >
      {/* Activity Visual Banner + Overlapping Colored Glass Period Pill */}
      <div className="relative">
        <div
          className={`relative ${bannerHeightClass} w-full rounded-xl overflow-hidden bg-[#CBDAD0] border border-white/70 shadow-inner`}
        >
          {photo ? (
            <Image
              src={photo.src}
              alt={`${org.role.en} — ${org.org}`}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 55vw"
              className={`object-cover ${photo.pos}`}
              priority
            />
          ) : (
            <OrgSceneArtwork id={org.id} />
          )}
        </div>
        <span
          style={{
            background: pillStyle.background,
            color: pillStyle.color,
            boxShadow: pillStyle.shadow,
          }}
          className="absolute -bottom-3 left-3 z-10 inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-wide border border-white/80 backdrop-blur-md"
        >
          {org.period}
        </span>
      </div>

      {/* Card Content */}
      <div className="pt-5 px-2.5 pb-2.5 flex-1 flex flex-col">
        <h2 className="font-display text-[17px] font-bold uppercase leading-snug text-[#141A17] tracking-tight">
          {org.role.en}
        </h2>

        <p className="mt-1 flex items-start gap-1.5 text-[11.5px] font-medium text-[#54635A] leading-snug">
          <Building2 className="w-3.5 h-3.5 text-[#7B8B82] shrink-0 mt-0.5" />
          <span>
            {org.org} &bull; {org.location}
          </span>
        </p>

        {isParagraphStyle ? (
          <div className="mt-2.5 space-y-2 text-[12px] leading-relaxed text-[#2D3831]">
            {org.bullets.en.map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}
          </div>
        ) : (
          <ul className="mt-2.5 space-y-1.5 text-[12px] leading-relaxed text-[#2D3831]">
            {org.bullets.en.map((bullet, bIdx) => (
              <li key={bIdx} className="flex items-start gap-2">
                <span
                  aria-hidden="true"
                  className="text-[#4E5F55] font-bold leading-relaxed"
                >
                  &bull;
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
