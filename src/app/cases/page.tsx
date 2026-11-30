"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import InteractiveWorkbench from "@/components/InteractiveWorkbench";
import { FieldDiagramsShelf } from "@/components/FieldDiagramsShelf";
import { trackEngagement } from "@/lib/analytics";

export default function CasesPage() {
  return (
    <>
      <InteractiveWorkbench />
      <FieldDiagramsShelf />

      <section className="py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-charcoal-grid text-[#F4F0EA] rounded-md p-7 sm:p-10 border border-white/10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <div className="text-xs uppercase tracking-widest text-[#93C5FD] font-semibold mb-1.5">
                  Next Step
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold">
                  Have a similar bottleneck on your team?
                </h2>
                <p className="text-sm text-[#D4D4D8] mt-1.5 leading-relaxed">
                  Send me a quick description of the task eating your week. If it&apos;s a 10-minute DIY fix, I&apos;ll send you the setup for free. Otherwise I&apos;ll send 2 to 3 times for a 15-minute audit.
                </p>
              </div>
              <Link
                href="/audit"
                onClick={() =>
                  trackEngagement("cta_clicked", { location: "results_bottom_request_audit" })
                }
                className="inline-flex items-center justify-center gap-2 bg-[#F4F0EA] hover:bg-[#93C5FD] text-[#161618] text-xs uppercase tracking-wider px-6 py-4 rounded-sm font-semibold transition-colors shrink-0"
              >
                <span>Request a 15-minute audit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D4D4D8]">
              <span>Questions about GDPR, ownership, or Swedish/English delivery?</span>
              <Link
                href="/#faq"
                onClick={() => trackEngagement("cta_clicked", { location: "cases_to_faq" })}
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
