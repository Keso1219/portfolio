"use client";

import React, { useState } from "react";
import { Award, ChevronDown, ExternalLink, ShieldCheck } from "lucide-react";

interface CourseCert {
  id: string;
  title: string;
  issuer: string;
  url: string;
  verifyLabel: string;
}

const COURSES: CourseCert[] = [
  {
    id: "ai-fluency-creative-work",
    title: "AI Fluency for Creative Work",
    issuer: "Anthropic, UCC & Ringling College · Nov 2026",
    url: "https://www.linkedin.com/in/kevin-sorani-b70248312/details/certifications/",
    verifyLabel: "View on LinkedIn",
  },
  {
    id: "9q8igvwetrn8",
    title: "AI Fluency: Framework & Foundations",
    issuer: "Anthropic Academy · May 2026",
    url: "https://verify.skilljar.com/c/9q8igvwetrn8",
    verifyLabel: "Verify on Skilljar",
  },
  {
    id: "tkoi4c3z6n7d",
    title: "Teaching the AI Fluency Framework",
    issuer: "Anthropic Academy · May 2026",
    url: "https://verify.skilljar.com/c/tkoi4c3z6n7d",
    verifyLabel: "Verify on Skilljar",
  },
  {
    id: "j26gmtfi4ugw",
    title: "AI Fluency for Small Businesses",
    issuer: "Anthropic & PayPal · May 2026",
    url: "https://verify.skilljar.com/c/j26gmtfi4ugw",
    verifyLabel: "Verify on Skilljar",
  },
  {
    id: "cnwn7m28q4vo",
    title: "Introduction to Claude Cowork",
    issuer: "Anthropic Academy · May 2026",
    url: "https://verify.skilljar.com/c/cnwn7m28q4vo",
    verifyLabel: "Verify on Skilljar",
  },
  {
    id: "c8wftw996muk",
    title: "Claude 101 & AI Foundations",
    issuer: "Anthropic Academy · May 2026",
    url: "https://verify.skilljar.com/c/c8wftw996muk",
    verifyLabel: "Verify on Skilljar",
  },
  {
    id: "f239cfxvhk2u",
    title: "Claude Code 101",
    issuer: "Anthropic Academy · May 2026",
    url: "https://verify.skilljar.com/c/f239cfxvhk2u",
    verifyLabel: "Verify on Skilljar",
  },
];

export function CertificationsCarousel() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="paper-card rounded-md p-5 sm:p-6 border border-[#161618]/20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-sm bg-[#161618] text-[#93C5FD] shrink-0">
            <Award className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm sm:text-base font-bold text-[#161618]">
              Completed 7 Anthropic Academy courses on AI fluency, teaching, and creative work
            </div>
            <p className="text-xs text-[#52504C] mt-0.5">
              Independent consultant, not affiliated with Anthropic. All 7 completion certificates are publicly verifiable.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-[#2563EB] hover:underline shrink-0 self-start sm:self-center"
          aria-expanded={expanded}
        >
          <span>{expanded ? "Hide certificates" : "Verify all 7"}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform ${expanded ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {expanded && (
        <div className="mt-4 pt-4 border-t border-[#D8D0C2] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {COURSES.map((course) => (
            <a
              key={course.id}
              href={course.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-sm bg-[#FAF8F5] border border-[#D8D0C2] hover:border-[#2563EB] transition-colors flex flex-col justify-between gap-2 group"
            >
              <div>
                <div className="text-xs font-bold text-[#161618] group-hover:text-[#2563EB] leading-snug">
                  {course.title}
                </div>
                <div className="text-[11px] text-[#52504C] mt-0.5">{course.issuer}</div>
              </div>
              <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3D7A5A]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{course.verifyLabel}</span>
                <ExternalLink className="w-3 h-3" />
              </div>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
