"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Clock, Cpu, Layers, ShieldCheck, Wrench } from "lucide-react";
import BottleneckMachine from "@/components/BottleneckMachine";
import { trackEngagement } from "@/lib/analytics";

const BUILD_EXAMPLES = [
  {
    title: "Daily order & stock reconciliation",
    mode: "Standalone background workflow",
    problem: "Matching CSV exports across storefront, warehouse, and payout portals every morning.",
    result: "Runs automatically outside your apps at 06:30 and posts a short Slack list of only the mismatches.",
  },
  {
    title: "Morning inbox & lead triage agent",
    mode: "Background AI agent connected to email",
    problem: "High-intent buyer emails buried under invoices and routine questions.",
    result: "Monitors incoming messages, sorts urgency, and places pre-drafted replies in your inbox for 1-click approval.",
  },
  {
    title: "Owned CRM & lead tracker",
    mode: "Custom workflow + existing workspace",
    problem: "Paying 100,000+ SEK/year for enterprise CRM seats when you only track basic inquiries.",
    result: "Clean owned tracker connected to your web forms, email, and Slack with zero per-seat fees.",
  },
  {
    title: "Listing, proposal, and report pipelines",
    mode: "Inside Slack + Claude / M365",
    problem: "Staff spending evenings turning inspection notes or meeting bullets into polished copy.",
    result: "Voice note or bullet drop turns into structured house-style copy ready for a 2-minute human check.",
  },
] as const;

export default function BuildsPage() {
  return (
    <>
      <section className="py-12 sm:py-16 border-b border-[#D8D0C2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-10">
            <div className="text-xs uppercase tracking-widest text-[#3D7A5A] font-semibold mb-2">
              Track B · Custom Workflow Builds &amp; AI Agents
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#161618] tracking-tight leading-[1.06] mb-4">
              Custom workflows and AI agents built around the systems you already use.
            </h1>
            <p className="text-sm sm:text-base text-[#52504C] leading-relaxed">
              Some tasks belong right inside Claude, Slack, or Microsoft 365. Others need a standalone custom workflow or background AI agent running outside your daily apps, pulling data, making structured checks, and delivering clean outputs straight into the tools your team already lives in. I build both, and you own 100% of the result.
            </p>
          </div>

          {/* 2-Mode Build Architecture Clarifier */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
            <div className="paper-card rounded-md p-6 border-l-4 border-l-[#2563EB]">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#2563EB] mb-2">
                <Layers className="w-4 h-4" />
                <span>Inside your daily workspace</span>
              </div>
              <h2 className="text-xl font-bold text-[#161618] mb-2">
                In-app routines &amp; team copilots
              </h2>
              <p className="text-xs sm:text-sm text-[#52504C] leading-relaxed">
                Structured prompts, shared company instructions, and repeatable workflows built directly inside Claude, ChatGPT, Slack, Microsoft 365, or Google Workspace where your staff already works every day.
              </p>
            </div>

            <div className="paper-card rounded-md p-6 border-l-4 border-l-[#3D7A5A]">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#3D7A5A] mb-2">
                <Cpu className="w-4 h-4" />
                <span>Operating outside your apps</span>
              </div>
              <h2 className="text-xl font-bold text-[#161618] mb-2">
                Standalone custom workflows &amp; background AI agents
              </h2>
              <p className="text-xs sm:text-sm text-[#52504C] leading-relaxed">
                Independent scheduled workflows and autonomous AI agents that run quietly behind the scenes (connecting APIs, webhooks, ERPs, web forms, and spreadsheets) and push finished outputs straight back into your email, Slack, or Excel without adding another SaaS dashboard.
              </p>
            </div>
          </div>

          {/* 3-Step Delivery Process */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
            {[
              {
                icon: Clock,
                step: "Step 01 · 15-Minute Audit",
                title: "Map the bottleneck",
                desc: "You show me the exact manual task. If it's a 10-minute fix you can do yourself, I send you the setup for free. Otherwise we agree on a fixed scope.",
              },
              {
                icon: Wrench,
                step: "Step 02 · 1 to 2 Weeks",
                title: "Build & test on real data",
                desc: "I build the workflow or background agent connected to your real tools (Slack, Microsoft 365, Google Workspace, ERP exports, APIs) and test edge cases thoroughly.",
              },
              {
                icon: ShieldCheck,
                step: "Step 03 · Handover",
                title: "100% client ownership",
                desc: "You own the workflow, agent, and code inside your own accounts, backed by a plain-English maintenance guide. No retainer lock-in.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.step} className="paper-card rounded-md p-6 flex flex-col justify-between">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#2563EB] mb-3">
                      <Icon className="w-4 h-4" />
                      <span>{item.step}</span>
                    </div>
                    <h2 className="text-xl font-bold text-[#161618] mb-2">{item.title}</h2>
                    <p className="text-xs sm:text-sm text-[#52504C] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* What I Commonly Build */}
          <div className="mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#161618] mb-5">
              Common workflows and agents I build for Swedish SMBs
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {BUILD_EXAMPLES.map((ex) => (
                <div key={ex.title} className="paper-card rounded-md p-5 space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#161618]">{ex.title}</h3>
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-sm bg-[#EAE3D5] text-[#161618]">
                      {ex.mode}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#52504C]">
                    <strong className="text-[#161618]">Before:</strong> {ex.problem}
                  </p>
                  <p className="text-xs sm:text-sm text-[#3D7A5A] font-medium">
                    <strong>After:</strong> {ex.result}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Transparent Running Cost & Ownership Callout */}
          <div className="bg-[#EAE3D5] border border-[#161618]/20 rounded-md p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <div className="text-xs uppercase tracking-wider font-semibold text-[#161618]">
                Honest running costs
              </div>
              <p className="text-sm text-[#52504C] leading-relaxed">
                You do not buy new per-seat enterprise software. Standalone workflows and background AI agents run on lightweight hosting plus direct pay-as-you-go AI APIs (Claude or Gemini), typically around <strong className="text-[#161618]">100 to 400 SEK/month</strong> billed directly on your own account.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/audit"
                onClick={() => trackEngagement("cta_clicked", { location: "builds_top_audit" })}
                className="inline-flex items-center gap-2 bg-[#161618] hover:bg-[#2563EB] text-[#F4F0EA] text-xs uppercase tracking-wider px-5 py-3.5 rounded-sm font-semibold transition-colors"
              >
                <span>Request a 15-minute audit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/cases"
                onClick={() => trackEngagement("cta_clicked", { location: "builds_to_results" })}
                className="inline-flex items-center gap-2 bg-[#FAF8F5] hover:bg-white text-[#161618] border border-[#161618] text-xs uppercase tracking-wider px-5 py-3.5 rounded-sm font-semibold transition-colors"
              >
                <span>See what I&apos;ve built</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* YEARLY COST CALCULATOR */}
      <BottleneckMachine defaultPresetId="reconcile" />

      <section className="py-14 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-charcoal-grid text-[#F4F0EA] rounded-md p-7 sm:p-9 border border-white/10">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                  Have one slow task you want off your team&apos;s plate?
                </h2>
                <p className="text-sm text-[#D4D4D8]">
                  Send a 2-sentence description and I&apos;ll tell you honestly whether it&apos;s a 10-minute DIY fix, an in-app workflow, or a standalone background agent.
                </p>
              </div>
              <Link
                href="/audit"
                onClick={() => trackEngagement("cta_clicked", { location: "builds_bottom_audit" })}
                className="inline-flex items-center justify-center gap-2 bg-[#F4F0EA] hover:bg-[#93C5FD] text-[#161618] text-xs uppercase tracking-wider px-6 py-4 rounded-sm font-semibold transition-colors shrink-0"
              >
                <span>Request a 15-minute audit</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#D4D4D8]">
              <span>Questions about GDPR, ownership, or monthly API running costs?</span>
              <Link
                href="/#faq"
                onClick={() => trackEngagement("cta_clicked", { location: "builds_to_faq" })}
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
