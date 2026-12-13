"use client";

import React, { useState } from "react";
import { VOLUNTEER_EXPERIENCE } from "@/data/portfolio";
import {
  ExperiencePageShell,
  ExperienceStandardCard,
} from "@/components/ExperienceShowcaseCard";

type FilterCategory = "all" | "himsi" | "other";

export function VolunteerPageClient() {
  const [filter, setFilter] = useState<FilterCategory>("all");

  const filteredRoles = VOLUNTEER_EXPERIENCE.filter((item) => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  const getSpanClass = (id: string) => {
    if (filter === "himsi") {
      const himsiMap: Record<string, string> = {
        "meetup-16": "lg:col-span-6",
        "milad-himsi": "lg:col-span-6",
        "networking-himsi": "lg:col-span-4",
        "ramadhan-himsi": "md:col-span-2 lg:col-span-8",
      };
      return himsiMap[id] ?? "lg:col-span-6";
    }

    if (filter === "other") {
      const otherMap: Record<string, string> = {
        "pusat-karier-persami": "lg:col-span-7",
        "english-club": "lg:col-span-5",
      };
      return otherMap[id] ?? "lg:col-span-6";
    }

    const allMap: Record<string, string> = {
      "meetup-16": "lg:col-span-3 lg:order-1",
      "milad-himsi": "lg:col-span-3 lg:order-2",
      "ramadhan-himsi": "md:col-span-2 lg:col-span-6 lg:order-3",
      "networking-himsi": "lg:col-span-3 lg:order-4",
      "pusat-karier-persami": "md:col-span-2 lg:col-span-6 lg:order-5",
      "english-club": "lg:col-span-3 lg:order-6",
    };
    return allMap[id] ?? "lg:col-span-4";
  };

  return (
    <ExperiencePageShell
      title="VOLUNTEER"
      rightControls={
        <div
          role="tablist"
          aria-label="Filter volunteer roles"
          className="glass-pill inline-flex items-center self-start sm:self-auto rounded-full p-1 gap-1"
        >
          {(
            [
              { id: "all", label: `ALL (${VOLUNTEER_EXPERIENCE.length})` },
              { id: "himsi", label: "HIMSI" },
              { id: "other", label: "OTHER" },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition-all cursor-pointer ${
                  active
                    ? "bg-gradient-to-br from-[#1D8A4E] to-[#15803D] text-white border border-white/60 shadow-[0_4px_12px_rgba(29,138,78,0.28)]"
                    : "text-[#3B4A41] hover:bg-white/55"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      }
    >
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
        {filteredRoles.map((org) => (
          <ExperienceStandardCard
            key={org.id}
            org={org}
            colSpanClass={getSpanClass(org.id)}
            isParagraphStyle={
              org.id === "meetup-16" || org.id === "pusat-karier-persami"
            }
          />
        ))}
      </div>
    </ExperiencePageShell>
  );
}
