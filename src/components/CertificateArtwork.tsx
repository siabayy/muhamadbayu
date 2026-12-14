import React from "react";
import Image from "next/image";
import { Award, FileCheck2 } from "lucide-react";
import type { CertificationItem, Lang } from "@/data/portfolio";
import { ORG_PILL_GLASS_STYLES } from "@/components/ExperienceShowcaseCard";

export function CertificateVisual({
  cert,
  lang,
  variant = "card",
}: {
  cert: CertificationItem;
  lang: Lang;
  variant?: "card" | "detail";
}) {
  const pillStyle = ORG_PILL_GLASS_STYLES[cert.color];

  if (cert.image) {
    return (
      <div className="relative w-full h-full bg-white/90 flex items-center justify-center overflow-hidden">
        <Image
          src={cert.image}
          alt={cert.title[lang]}
          fill
          unoptimized
          sizes={
            variant === "detail"
              ? "(max-width: 768px) 95vw, 860px"
              : "340px"
          }
          className={
            variant === "detail"
              ? "object-contain p-2 sm:p-3"
              : "object-contain p-1.5"
          }
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#FFFDF7] via-[#F4F9F5] to-[#E5F2EA] flex flex-col justify-between p-4 sm:p-5 select-none overflow-hidden">
      {/* Decorative Subtle Certificate Corner Borders */}
      <div
        className="pointer-events-none absolute inset-2.5 rounded-lg border-2 border-dashed border-[#1D8A4E]/22"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 -bottom-10 w-36 h-36 rounded-full opacity-20 blur-xl"
        style={{ background: pillStyle.background }}
        aria-hidden="true"
      />

      {/* Top Seal Row */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span
          style={{
            background: pillStyle.background,
            color: pillStyle.color,
          }}
          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider border border-white/80 shadow-xs"
        >
          <FileCheck2 className="w-3 h-3" />
          {cert.code}
        </span>

        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#54635A] bg-white/75 px-2 py-0.5 rounded-full border border-[#141A17]/10">
          {cert.year}
        </span>
      </div>

      {/* Center Certificate Frame Preview */}
      <div className="relative z-10 my-auto py-2 text-center space-y-1.5 px-2">
        <div className="mx-auto w-10 h-10 rounded-full bg-white/90 border border-[#1D8A4E]/25 shadow-xs flex items-center justify-center">
          <Award className="w-5 h-5 text-[#1D8A4E]" />
        </div>

        <div className="font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#54635A]">
          {cert.category[lang]}
        </div>

        <div
          className={`font-display font-bold uppercase text-[#141A17] leading-tight ${
            variant === "detail" ? "text-xl sm:text-3xl max-w-xl mx-auto" : "text-sm sm:text-base line-clamp-2"
          }`}
        >
          {cert.title[lang]}
        </div>

        <div
          className={`font-medium text-[#3B4A41] ${
            variant === "detail" ? "text-sm sm:text-base" : "text-[11px] truncate"
          }`}
        >
          {cert.issuer[lang]}
        </div>

        {variant === "detail" && (
          <p className="max-w-lg mx-auto pt-2 text-xs sm:text-sm text-[#435249] leading-relaxed">
            {cert.description[lang]}
          </p>
        )}
      </div>

      {/* Bottom Signature / Credential Template Bar */}
      <div className="relative z-10 flex items-center justify-between gap-2 pt-2 border-t border-[#141A17]/10 font-mono text-[9.5px] text-[#54635A]">
        <span>ID: {cert.credentialId}</span>
        <span className="font-bold text-[#1D8A4E] uppercase">
          {lang === "en" ? "TEMPLATE READY" : "SIAP DIISI SERTIFIKAT"}
        </span>
      </div>
    </div>
  );
}
