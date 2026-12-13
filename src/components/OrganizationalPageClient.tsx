"use client";

import React from "react";
import Image from "next/image";
import { Building2 } from "lucide-react";
import { ORG_EXPERIENCE } from "@/data/portfolio";
import {
  ExperiencePageShell,
  ExperienceStandardCard,
  ORG_PILL_GLASS_STYLES,
} from "@/components/ExperienceShowcaseCard";

export function OrganizationalPageClient() {
  return (
    <ExperiencePageShell
      title="ORGANIZATIONAL"
      rightControls={
        <span className="glass-pill inline-flex items-center self-start sm:self-auto rounded-full px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#1D8A4E]">
          {ORG_EXPERIENCE.length} CORE ROLES &bull; HIMSI UIN JAKARTA
        </span>
      }
    >
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
        {ORG_EXPERIENCE.map((org) => {
          const pillStyle = ORG_PILL_GLASS_STYLES[org.color];

          if (org.id === "himsi-spiritual") {
            return (
              <article
                key={org.id}
                className="glass-deed-card rounded-2xl p-2.5 flex flex-col sm:flex-row gap-3.5 h-full transition-transform duration-200 hover:-translate-y-0.5 lg:col-span-7"
              >
                {/* Full-Body Portrait Stage (Head-to-Toe) */}
                <div className="sm:w-[36%] shrink-0 rounded-xl bg-gradient-to-b from-white/60 via-[#D5EFE0]/45 to-[#BFE6D0]/55 border border-white/75 shadow-inner overflow-hidden flex items-end justify-center pt-2 px-1.5 min-h-[280px] sm:min-h-0">
                  <Image
                    src="/org-spiritual-full.png"
                    alt={`${org.role.en} — ${org.org}`}
                    width={200}
                    height={475}
                    unoptimized
                    className="h-[270px] sm:h-full max-h-[360px] w-auto object-contain object-bottom drop-shadow-[0_10px_18px_rgba(20,26,23,0.16)]"
                    priority
                  />
                </div>

                {/* Card Content */}
                <div className="sm:w-[64%] py-2 pr-2.5 pl-1 flex flex-col justify-center">
                  <div>
                    <span
                      style={{
                        background: pillStyle.background,
                        color: pillStyle.color,
                        boxShadow: pillStyle.shadow,
                      }}
                      className="inline-flex items-center rounded-full px-3 py-1 font-mono text-[11px] font-bold tracking-wide border border-white/80 backdrop-blur-md"
                    >
                      {org.period}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-[20px] sm:text-[22px] font-bold uppercase leading-snug text-[#141A17] tracking-tight">
                    {org.role.en}
                  </h2>

                  <p className="mt-1 flex items-start gap-1.5 text-[12px] font-medium text-[#54635A] leading-snug">
                    <Building2 className="w-3.5 h-3.5 text-[#7B8B82] shrink-0 mt-0.5" />
                    <span>
                      {org.org} &bull; {org.location}
                    </span>
                  </p>

                  <div className="my-2.5 h-px w-full bg-[#141A17]/15" />

                  <p className="text-[12.5px] leading-relaxed text-[#2D3831]">
                    {org.bullets.en[0]}
                  </p>
                </div>
              </article>
            );
          }

          return (
            <ExperienceStandardCard
              key={org.id}
              org={org}
              colSpanClass="lg:col-span-5"
              isParagraphStyle
            />
          );
        })}
      </div>
    </ExperiencePageShell>
  );
}
