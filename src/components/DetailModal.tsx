"use client";

import React from "react";
import { X, CheckCircle2, MapPin, Calendar, Building2 } from "lucide-react";
import {
  ORG_EXPERIENCE,
  WORK_EXPERIENCE,
  type ChanceCardItem,
  type Lang,
  type PropertyProject,
} from "@/data/portfolio";
import { PROPERTY_COLOR_STYLES } from "./BoardHelpers";
import { PropertyVisual } from "./MonopolyArtwork";

export type ActiveModal =
  | { type: "project"; project: PropertyProject }
  | { type: "work" }
  | { type: "org" }
  | { type: "chance"; card: ChanceCardItem }
  | null;

interface DetailModalProps {
  modal: ActiveModal;
  onClose: () => void;
  lang: Lang;
}

export function DetailModal({ modal, onClose, lang }: DetailModalProps) {
  if (!modal) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0d1812]/80 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FAF6EB] border-4 border-[#141A17] shadow-[10px_10px_0_#141A17]"
        onClick={(e) => e.stopPropagation()}
      >
        {modal.type === "project" && (() => {
          const p = modal.project;
          const colorStyle = PROPERTY_COLOR_STYLES[p.color];
          return (
            <div>
              <div
                className="px-6 py-4 border-b-4 border-[#141A17] flex items-center justify-between"
                style={{ backgroundColor: colorStyle.bg, color: colorStyle.text }}
              >
                <div>
                  <div className="font-mono-code text-[11px] font-bold opacity-90">
                    {p.deedNumber} · {p.period}
                  </div>
                  <h3 className="font-display text-2xl font-bold uppercase mt-0.5">
                    {p.title[lang]}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 bg-[#FFFDF7] text-[#141A17] border-2 border-[#141A17] flex items-center justify-center shrink-0 cursor-pointer hover:bg-[#F6C324]"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div className="border-3 border-[#141A17] overflow-hidden h-48 bg-[#141A17]">
                  <PropertyVisual type={p.visualType} />
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="bg-[#FFFDF7] border-2 border-[#141A17] p-2.5">
                    <div className="font-mono-code text-[10px] text-[#435249] font-bold">
                      {lang === "en" ? "ORGANIZATION" : "ORGANISASI"}
                    </div>
                    <div className="font-display text-sm font-bold text-[#141A17] mt-0.5">
                      {p.org}
                    </div>
                  </div>
                  <div className="bg-[#FFFDF7] border-2 border-[#141A17] p-2.5">
                    <div className="font-mono-code text-[10px] text-[#435249] font-bold">
                      {lang === "en" ? "KEY METRIC" : "METRIK UTAMA"}
                    </div>
                    <div className="font-mono-code text-xs font-bold text-[#1D8A4E] mt-0.5">
                      {p.metricChip}
                    </div>
                  </div>
                  <div className="bg-[#FFFDF7] border-2 border-[#141A17] p-2.5">
                    <div className="font-mono-code text-[10px] text-[#435249] font-bold">
                      {lang === "en" ? "DEED VALUE" : "NILAI PROPERTI"}
                    </div>
                    <div className="font-mono-code text-xs font-bold text-[#D92B2B] mt-0.5">
                      {p.deedPrice}
                    </div>
                  </div>
                </div>

                <p className="text-sm md:text-base text-[#141A17] leading-relaxed">
                  {p.summary[lang]}
                </p>

                <div className="bg-[#FFFDF7] border-2 border-[#141A17] p-4 space-y-2.5">
                  <div className="font-mono-code text-xs font-bold text-[#141A17] uppercase">
                    {lang === "en" ? "TITLE DEED DELIVERABLES:" : "HASIL & KONTRIBUSI UTAMA:"}
                  </div>
                  <ul className="space-y-2">
                    {p.highlights[lang].map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#141A17]">
                        <CheckCircle2 className="w-4 h-4 text-[#1D8A4E] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono-code text-xs font-bold px-2.5 py-1 bg-[#CBE6D4] border-2 border-[#141A17]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })()}

        {modal.type === "work" && (
          <div>
            <div className="bg-[#15489C] text-[#FFFDF7] px-6 py-4 border-b-4 border-[#141A17] flex items-center justify-between">
              <div>
                <div className="font-mono-code text-[11px] font-bold">
                  {lang === "en" ? "OFFICIAL TITLE DEED · WORK EXPERIENCE" : "SERTIFIKAT RESMI · PENGALAMAN KERJA"}
                </div>
                <h3 className="font-display text-2xl font-bold uppercase mt-0.5">
                  {WORK_EXPERIENCE[0].org}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 bg-[#FFFDF7] text-[#141A17] border-2 border-[#141A17] flex items-center justify-center cursor-pointer hover:bg-[#F6C324]"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {WORK_EXPERIENCE.map((w) => (
                <div key={w.id} className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-xl font-bold text-[#141A17] uppercase">
                      {w.role[lang]}
                    </span>
                    <span className="font-mono-code text-xs font-bold px-2.5 py-1 bg-[#F6C324] border-2 border-[#141A17]">
                      {w.period}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-xs text-[#435249] font-medium">
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#D92B2B]" />
                    <span>{w.location}</span>
                  </div>
                  <div className="bg-[#FFFDF7] border-2 border-[#141A17] p-4 space-y-2.5">
                    {w.bullets[lang].map((b, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-sm text-[#141A17]">
                        <CheckCircle2 className="w-4 h-4 text-[#1D8A4E] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {modal.type === "org" && (
          <div>
            <div className="bg-[#1D8A4E] text-[#FFFDF7] px-6 py-4 border-b-4 border-[#141A17] flex items-center justify-between">
              <div>
                <div className="font-mono-code text-[11px] font-bold">
                  {lang === "en"
                    ? "COMPLETE ORGANIZATIONAL LEDGER (7 ROLES)"
                    : "DAFTAR LENGKAP PENGALAMAN ORGANISASI (7 PERAN)"}
                </div>
                <h3 className="font-display text-2xl font-bold uppercase mt-0.5">
                  {lang === "en"
                    ? "HIMSI UIN Jakarta & Campus Leadership"
                    : "HIMSI UIN Jakarta & Kepemimpinan"}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 bg-[#FFFDF7] text-[#141A17] border-2 border-[#141A17] flex items-center justify-center cursor-pointer hover:bg-[#F6C324]"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              {ORG_EXPERIENCE.map((org) => {
                const c = PROPERTY_COLOR_STYLES[org.color];
                return (
                  <div
                    key={org.id}
                    className="bg-[#FFFDF7] border-3 border-[#141A17] shadow-[4px_4px_0_#141A17] overflow-hidden"
                  >
                    <div
                      className="px-4 py-2 border-b-2 border-[#141A17] flex items-center justify-between gap-2"
                      style={{ backgroundColor: c.bg, color: c.text }}
                    >
                      <span className="font-mono-code text-[11px] font-bold">
                        {org.deedCode}
                      </span>
                      <span className="font-mono-code text-[11px] font-bold">
                        {org.period}
                      </span>
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-lg font-bold uppercase text-[#141A17]">
                          {org.role[lang]}
                        </h4>
                        <span className="font-mono-code text-[11px] font-bold px-2 py-0.5 bg-[#CBE6D4] border border-[#141A17]">
                          {org.deedValue}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-[#435249] font-semibold">
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="w-3.5 h-3.5" /> {org.org}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {org.location}
                        </span>
                      </div>
                      <ul className="space-y-1.5 pt-1">
                        {org.bullets[lang].map((bullet, idx) => (
                          <li
                            key={idx}
                            className="text-sm text-[#141A17] flex items-start gap-2"
                          >
                            <span className="text-[#1D8A4E] font-bold">▸</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {modal.type === "chance" && (() => {
          const card = modal.card;
          const isChance = card.deck === "chance";
          return (
            <div className={isChance ? "chance-pattern" : "chest-pattern"}>
              <div
                className="px-6 py-4 border-b-4 border-[#141A17] flex items-center justify-between"
                style={{
                  backgroundColor: isChance ? "#F37C22" : "#1C7ED6",
                  color: isChance ? "#141A17" : "#FFFDF7",
                }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-2xl font-bold px-2.5 py-0.5 bg-[#FFFDF7] text-[#141A17] border-2 border-[#141A17]">
                    {isChance ? "?" : "★"}
                  </span>
                  <div>
                    <div className="font-mono-code text-[11px] font-bold uppercase">
                      {card.category[lang]}
                    </div>
                    <h3 className="font-display text-xl font-bold uppercase">
                      {card.badgeText}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-8 h-8 bg-[#FFFDF7] text-[#141A17] border-2 border-[#141A17] flex items-center justify-center cursor-pointer hover:bg-[#F6C324]"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="bg-[#FFFDF7] border-3 border-[#141A17] p-5 shadow-[4px_4px_0_#141A17] space-y-3">
                  <div className="inline-flex items-center gap-1.5 font-mono-code text-xs font-bold text-[#1D8A4E]">
                    <Calendar className="w-3.5 h-3.5" /> {card.year}
                  </div>
                  <h4 className="font-display text-2xl font-bold uppercase text-[#141A17]">
                    {card.title[lang]}
                  </h4>
                  <div className="text-xs font-bold text-[#435249] uppercase">
                    {card.issuer[lang]}
                  </div>
                  <p className="text-sm md:text-base text-[#141A17] leading-relaxed pt-1">
                    {card.detail[lang]}
                  </p>
                </div>
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}
