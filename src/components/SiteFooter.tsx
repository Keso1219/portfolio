"use client";

import React from "react";
import Link from "next/link";
import { ExternalLink, Mail } from "lucide-react";
import { trackEngagement } from "@/lib/analytics";

export function SiteFooter() {
  return (
    <footer className="bg-[#161618] text-[#F4F0EA] border-t border-[#2A2A2E] pt-12 pb-24 md:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="text-sm font-bold text-[#F4F0EA]">Kevin Sorani</div>
            <p className="text-xs text-[#A09C94] mt-1">
              AI training and workflow builds for small Swedish teams. Gothenburg, Sweden.
            </p>
            <a
              href="mailto:kevin.sorani00@gmail.com"
              className="inline-flex items-center gap-1.5 text-xs text-[#93C5FD] hover:underline mt-2"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>kevin.sorani00@gmail.com</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-5 uppercase tracking-wider text-[11px] text-[#D4D4D8]">
            <Link href="/" className="hover:text-[#F4F0EA] transition-colors">
              Home
            </Link>
            <Link href="/workshops" className="hover:text-[#F4F0EA] transition-colors">
              Workshops
            </Link>
            <Link href="/builds" className="hover:text-[#F4F0EA] transition-colors">
              Workflow Builds
            </Link>
            <Link href="/cases" className="hover:text-[#F4F0EA] transition-colors">
              Results
            </Link>
            <Link href="/audit" className="hover:text-[#F4F0EA] transition-colors">
              15-Min Audit
            </Link>
            <Link href="/#faq" className="hover:text-[#F4F0EA] transition-colors">
              FAQ
            </Link>
            <a
              href="https://www.linkedin.com/in/kevin-sorani-b70248312/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEngagement("linkedin_cta_clicked", { location: "footer" })}
              className="inline-flex items-center gap-1 text-[#93C5FD] hover:underline"
            >
              LinkedIn <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        <div className="pt-5 border-t border-[#2A2A2E] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-[#8A8882]">
          <span>Independent AI consultant based in Gothenburg, Sweden. Not affiliated with Anthropic.</span>
          <span>Gothenburg, SE · 2026</span>
        </div>
      </div>
    </footer>
  );
}
