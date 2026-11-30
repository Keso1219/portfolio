"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { trackEngagement } from "@/lib/analytics";

const NAV_LINKS = [
  { href: "/workshops", label: "Workshops" },
  { href: "/builds", label: "Workflow Builds" },
  { href: "/cases", label: "Results" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const isAuditPage = pathname === "/audit";

  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F4F0EA]/95 backdrop-blur-md border-b border-[#D8D0C2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <span className="w-2.5 h-2.5 rounded-full bg-[#3D7A5A] ring-4 ring-[#3D7A5A]/20" />
            <span className="text-sm font-bold tracking-tight text-[#161618] group-hover:text-[#2563EB] transition-colors">
              Kevin Sorani
            </span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-xs uppercase tracking-wider"
          >
            {NAV_LINKS.map((item) => {
              const isActive = pathname?.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`transition-colors ${
                    isActive
                      ? "text-[#161618] font-bold underline decoration-[#2563EB] decoration-2 underline-offset-8"
                      : "text-[#52504C] hover:text-[#2563EB]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/audit"
            onClick={() =>
              trackEngagement("cta_clicked", { location: "header_request_audit" })
            }
            className={`inline-flex items-center gap-1.5 text-[11px] sm:text-xs uppercase tracking-wider px-4 py-2.5 rounded-sm transition-colors font-semibold shrink-0 ${
              isAuditPage
                ? "bg-[#2563EB] text-[#F4F0EA]"
                : "bg-[#161618] hover:bg-[#2563EB] text-[#F4F0EA]"
            }`}
          >
            <span>Request a 15-min audit</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile Route Bar */}
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#D8D0C2]/80 bg-[#F4F0EA] px-4 py-2 flex items-center justify-between gap-2 overflow-x-auto text-[11px] uppercase tracking-wider"
        >
          <Link
            href="/"
            className={`whitespace-nowrap px-2.5 py-1 rounded-sm transition-colors ${
              pathname === "/"
                ? "bg-[#161618] text-[#F4F0EA] font-semibold"
                : "text-[#52504C] hover:text-[#161618]"
            }`}
          >
            Home
          </Link>
          {NAV_LINKS.map((item) => {
            const isActive = pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap px-2.5 py-1 rounded-sm transition-colors ${
                  isActive
                    ? "bg-[#161618] text-[#F4F0EA] font-semibold"
                    : "text-[#52504C] hover:text-[#161618]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Sticky Bottom Mobile CTA Bar (hidden on /audit itself) */}
      {!isAuditPage && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F4F0EA]/95 backdrop-blur-md border-t border-[#D8D0C2] p-3">
          <Link
            href="/audit"
            onClick={() =>
              trackEngagement("cta_clicked", { location: "mobile_sticky_audit_bar" })
            }
            className="w-full inline-flex items-center justify-center gap-2 bg-[#161618] active:bg-[#2563EB] text-[#F4F0EA] text-xs uppercase tracking-wider py-3.5 px-4 rounded-sm font-semibold shadow-sm"
          >
            <span>Request a 15-min audit</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </>
  );
}
