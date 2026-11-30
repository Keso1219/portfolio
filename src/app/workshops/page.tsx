"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import BottleneckMachine from "@/components/BottleneckMachine";
import { trackEngagement } from "@/lib/analytics";

export default function WorkshopsPage() {
  return (
    <>
      {/* WORKSHOP STRUCTURE + CORE TEACHING RULE */}
      <section className="py-12 sm:py-16 border-b border-[#D8D0C2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="text-xs uppercase tracking-widest text-[#2563EB] font-semibold mb-2">
                AI Fluency Workshops
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold text-[#161618] tracking-tight leading-[1.06] mb-4">
                Zero slides. Your team leaves with{" "}
                <span className="text-[#3D7A5A]">working workflows.</span>
              </h1>

              <p className="text-[#52504C] text-sm sm:text-base leading-relaxed mb-6">
                Most AI rollouts stall because leadership buys licenses and expects staff to figure it out on their own. Whether we run a focused 3.5-hour session or a full-day team program (on-site in Gothenburg or remote, in Swedish or English), I sit with your team and build practical routines directly inside the tools you already pay for.
              </p>

              {/* 3-Part Flexible Workshop Structure */}
              <div className="space-y-3 mb-8">
                {[
                  {
                    step: "Part 01",
                    title: "Task triage and shared team instructions",
                    desc: "Map each person's most repetitive weekly tasks and set up shared instructions so outputs match your company's exact tone and standards.",
                  },
                  {
                    step: "Part 02",
                    title: "Live build inside your own accounts",
                    desc: "Hands-on setup of repeatable workflows (client proposals, follow-ups, reporting, or inbox triage) directly inside Claude, ChatGPT, or Microsoft 365.",
                  },
                  {
                    step: "Part 03",
                    title: "Checks, data rules, and a one-page plan",
                    desc: "Lock in clear GDPR data boundaries, fast human quality checks, and a simple one-page plan your team can use independently right away.",
                  },
                ].map((block) => (
                  <div key={block.step} className="paper-card rounded-md p-4 sm:p-5">
                    <div className="text-xs font-semibold text-[#2563EB] mb-1">
                      {block.step}
                    </div>
                    <h2 className="text-lg font-bold text-[#161618] mb-1">
                      {block.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#52504C] leading-relaxed">
                      {block.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/audit"
                  onClick={() =>
                    trackEngagement("cta_clicked", { location: "workshops_hero_audit" })
                  }
                  className="inline-flex items-center gap-2 bg-[#161618] hover:bg-[#2563EB] text-[#F4F0EA] text-xs uppercase tracking-wider px-6 py-4 rounded-sm font-semibold transition-colors"
                >
                  <span>Request a 15-minute audit</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/cases"
                  onClick={() =>
                    trackEngagement("cta_clicked", { location: "workshops_to_results" })
                  }
                  className="inline-flex items-center gap-2 bg-[#FBF9F5] hover:bg-[#EAE3D5] text-[#161618] border border-[#161618] text-xs uppercase tracking-wider px-5 py-4 rounded-sm font-semibold transition-colors"
                >
                  <span>See what I&apos;ve built</span>
                </Link>
              </div>
            </div>

            {/* Right 5 Cols: Core Rule Card + Flexible Session Logistics */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-charcoal-grid text-[#F4F0EA] rounded-md p-6 sm:p-7 border border-[#3A3A40] shadow-md">
                <div className="flex items-center justify-between text-[11px] uppercase tracking-widest text-[#93C5FD] pb-3 mb-5 border-b border-white/10">
                  <span>Core Teaching Rule</span>
                  <span>Rule 01</span>
                </div>
                <blockquote className="font-serif text-2xl sm:text-3xl font-bold leading-snug text-[#F4F0EA] mb-4">
                  &ldquo;I will not use AI to replace my thinking.&rdquo;
                </blockquote>
                <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed mb-5">
                  Use AI to skip thinking and you sound like everyone else. Use it to strip out repetitive computer admin and your team gets hours back every week.
                </p>
                <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#A09C94]">
                  <span>Gothenburg &amp; Remote</span>
                  <span className="text-[#34D399] font-semibold">Human-in-the-loop</span>
                </div>
              </div>

              <div className="paper-card rounded-md p-5 space-y-2.5 text-xs sm:text-sm">
                <div className="text-xs uppercase tracking-wider text-[#2563EB] font-semibold">
                  Session Logistics
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-[#D8D0C2]">
                  <span className="text-[#52504C]">Duration</span>
                  <span className="font-semibold text-[#161618] text-right">
                    3.5 hours to full-day (tailored)
                  </span>
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-[#D8D0C2]">
                  <span className="text-[#52504C]">Group size</span>
                  <span className="font-semibold text-[#161618] text-right">
                    Small teams to full departments
                  </span>
                </div>
                <div className="flex justify-between gap-4 py-1.5 border-b border-[#D8D0C2]">
                  <span className="text-[#52504C]">Delivery language</span>
                  <span className="font-semibold text-[#161618] text-right">
                    Swedish or English
                  </span>
                </div>
                <div className="flex justify-between gap-4 py-1.5">
                  <span className="text-[#52504C]">Scope &amp; quote</span>
                  <span className="font-semibold text-[#161618] text-right">
                    Scoped in 15-min audit
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BACKGROUND SECTION */}
      <section className="py-14 sm:py-16 border-b border-[#D8D0C2]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="paper-card rounded-md p-6 sm:p-8">
            <div className="text-xs uppercase tracking-widest text-[#3D7A5A] font-semibold mb-2">
              Background
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold text-[#161618] tracking-tight leading-[1.1] mb-4">
              I&apos;ve worked in IT and logistics, the sales pipeline, and the classroom.
            </h2>
            <p className="text-sm text-[#52504C] leading-relaxed mb-5">
              My background combines technical systems thinking with day-to-day operational work and teaching, so the workflows I build actually get used every day instead of sitting untouched in a folder:
            </p>

            <ul className="space-y-2.5 text-xs sm:text-sm text-[#161618]">
              {[
                [
                  "STEM university background:",
                  "Breaking complex systems down into simple, reliable steps.",
                ],
                [
                  "B2B sales and commercial pipelines:",
                  "Knowing the admin friction that slows down follow-ups and deal momentum.",
                ],
                [
                  "IT logistics and shift operations:",
                  "Firsthand experience with inventory, ERPs, and daily warehouse reconciliation.",
                ],
                [
                  "Classroom teaching and youth coaching:",
                  "Explaining new tools clearly to non-technical teams without jargon.",
                ],
                [
                  "Independent founder:",
                  "Respecting the bottom line and avoiding unnecessary recurring software licenses.",
                ],
              ].map(([title, body]) => (
                <li key={title} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#3D7A5A] mt-0.5 shrink-0" />
                  <span>
                    <strong className="font-semibold">{title}</strong> {body}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* YEARLY COST CALCULATOR */}
      <BottleneckMachine defaultPresetId="listings" />

      {/* BOTTOM AUDIT CTA + LINK TO OVERVIEW FAQ */}
      <section className="py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-charcoal-grid text-[#F4F0EA] rounded-md p-7 sm:p-9 border border-white/10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                  Want to tailor a workshop for your team?
                </h2>
                <p className="text-sm text-[#D4D4D8]">
                  Tell me your team size and top 2 weekly bottlenecks. I&apos;ll reply within 1 business day.
                </p>
              </div>
              <Link
                href="/audit"
                onClick={() =>
                  trackEngagement("cta_clicked", { location: "workshops_bottom_audit" })
                }
                className="inline-flex items-center justify-center gap-2 bg-[#F4F0EA] hover:bg-[#93C5FD] text-[#161618] text-xs uppercase tracking-wider px-6 py-4 rounded-sm font-semibold transition-colors shrink-0"
              >
                <span>Request a 15-minute audit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D4D4D8]">
              <span>Questions about GDPR, Swedish/English delivery, or running costs?</span>
              <Link
                href="/#faq"
                onClick={() =>
                  trackEngagement("cta_clicked", { location: "workshops_to_faq" })
                }
                className="inline-flex items-center gap-1.5 font-semibold text-[#93C5FD] hover:underline"
              >
                <span>Read the FAQ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
