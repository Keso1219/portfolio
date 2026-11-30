"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertTriangle } from "lucide-react";
import { trackEngagement } from "@/lib/analytics";

interface CaseStudy {
  id: string;
  number: string;
  clientLabel: string;
  location: string;
  headlineMetric: string;
  timeframe: string;
  deliveryMode: string;
  beforeState: {
    title: string;
    points: string[];
    costDrag: string;
  };
  afterState: {
    title: string;
    points: string[];
    outcomeReceipt: string;
  };
  howItWorks: {
    step: string;
    detail: string;
  }[];
}

const CASE_STUDIES: CaseStudy[] = [
  {
    id: "real-estate",
    number: "Case 01",
    clientLabel: "15-person real estate brokerage (7 brokers, 8 support)",
    location: "Gothenburg (anonymized)",
    headlineMetric: "+20% Revenue & 2× Capacity",
    timeframe: "Within 90 days",
    deliveryMode: "Team AI Fluency Workshops + Slack Workflows",
    beforeState: {
      title: "Each of 7 brokers lost 7+ hours a week to listing and follow-up admin",
      points: [
        "Property descriptions written from scratch late at night after viewings",
        "Buyer follow-ups delayed 24 to 48 hours by manual CRM data entry",
      ],
      costDrag: "~315,000 SEK/quarter (7 brokers × 7 hrs/wk at 500 SEK/hr)",
    },
    afterState: {
      title: "90-second listing and follow-up routine inside Slack",
      points: [
        "Brokers drop voice notes after a viewing and get house-style Hemnet copy plus follow-up drafts",
        "Each broker handles 2× active listings without working evenings",
      ],
      outcomeReceipt: "+20% revenue lift and 2× client capacity in 90 days",
    },
    howItWorks: [
      {
        step: "01. Voice note in Slack",
        detail: "Right after an inspection, the broker drops raw voice or text bullets in Slack from their phone.",
      },
      {
        step: "02. House-style drafting",
        detail: "Shared instructions in Claude format room-by-room Hemnet copy and three buyer follow-up messages.",
      },
      {
        step: "03. Human check before publishing",
        detail: "The broker reviews, tweaks any nuance in 90 seconds, and publishes with full control.",
      },
    ],
  },
  {
    id: "ecommerce-ops",
    number: "Case 02",
    clientLabel: "Swedish e-commerce operations team",
    location: "Western Sweden (anonymized)",
    headlineMetric: "6 Hours / Day Saved",
    timeframe: "99.9% accuracy",
    deliveryMode: "Custom Reconciliation Build",
    beforeState: {
      title: "6 hours a day spent matching CSVs and spreadsheets across three portals",
      points: [
        "Manual daily downloads across storefront, warehouse, and payout systems",
        "Copy-paste mistakes causing stockouts and preventable customer support tickets",
      ],
      costDrag: "~660,000 SEK/year in senior operations time",
    },
    afterState: {
      title: "Automated morning check with exception-only alerts",
      points: [
        "Every order and stock line is checked before the team starts at 08:00",
        "The operations manager only steps in when a real mismatch is flagged",
      ],
      outcomeReceipt: "6 hours a day reclaimed permanently from day one",
    },
    howItWorks: [
      {
        step: "01. Morning export pull",
        detail: "Every morning at 06:30, storefront orders, payouts, and warehouse stock exports are pulled automatically.",
      },
      {
        step: "02. Automatic matching",
        detail: "Clean rows reconcile silently while broken SKUs or missing payouts are isolated.",
      },
      {
        step: "03. Short Slack digest",
        detail: "The master sheet updates and Slack shows only the 2 or 3 mismatches that need human attention.",
      },
    ],
  },
  {
    id: "gym-crm",
    number: "Case 03",
    clientLabel: "Local fitness and gym business",
    location: "Sweden (anonymized)",
    headlineMetric: "130,000 SEK / Year Saved",
    timeframe: "No new per-seat SaaS",
    deliveryMode: "Owned AI Lead & Inbox Router",
    beforeState: {
      title: "130,000 SEK/year enterprise CRM quote plus cold weekend leads",
      points: [
        "Enterprise CRM charging per-seat fees when the team only needed simple lead tracking",
        "Weekend trial and personal-training inquiries sitting unanswered for days",
      ],
      costDrag: "130,000 SEK/year in recurring software quotes avoided",
    },
    afterState: {
      title: "Owned lead tracker and draft-reply workflow",
      points: [
        "Trial and corporate PT inquiries are sorted automatically with warm replies drafted in minutes",
        "Runs inside existing sheets and email with roughly 100 to 200 SEK/month in API usage",
      ],
      outcomeReceipt: "130,000 SEK/year kept directly on the bottom line",
    },
    howItWorks: [
      {
        step: "01. Capture web and email inquiries",
        detail: "Every incoming trial request or PT email lands in one shared queue automatically.",
      },
      {
        step: "02. Sort and draft reply",
        detail: "Each inquiry is tagged by intent (trial, corporate, PT) with a warm reply ready to approve.",
      },
      {
        step: "03. Log and alert owner",
        detail: "The lead is logged to an owned tracker and pinged to the owner's phone with zero seat fees.",
      },
    ],
  },
];

export default function InteractiveWorkbench() {
  const [activeCaseId, setActiveCaseId] = useState<string>(CASE_STUDIES[0].id);
  const activeCase = CASE_STUDIES.find((c) => c.id === activeCaseId) || CASE_STUDIES[0];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto border-b border-[#D8D0C2]">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#2563EB] font-semibold mb-2">
            Client Results
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-ink tracking-tight leading-[1.06]">
            Three real systems built for{" "}
            <span className="text-flow-deep">Swedish teams.</span>
          </h1>
        </div>
        <p className="text-ink-muted text-sm sm:text-base max-w-sm leading-relaxed">
          Select a client example below to see the before/after numbers and how the workflow runs day to day.
        </p>
      </div>

      {/* Case Selector Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {CASE_STUDIES.map((cs) => {
          const isSelected = cs.id === activeCaseId;
          return (
            <button
              type="button"
              key={cs.id}
              onClick={() => {
                setActiveCaseId(cs.id);
                trackEngagement("case_study_switched", { caseId: cs.id });
              }}
              className={`text-left p-5 rounded-xl border transition-all duration-200 ${
                isSelected
                  ? "bg-ink text-paper border-ink shadow-lg -translate-y-0.5"
                  : "bg-paper-card text-ink border-ink/15 hover:border-ink/40"
              }`}
            >
              <div className="flex items-center justify-between text-xs mb-2">
                <span className={`font-semibold ${isSelected ? "text-[#93C5FD]" : "text-[#2563EB]"}`}>
                  {cs.number}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[11px] ${
                    isSelected
                      ? "bg-white/10 text-emerald-300"
                      : "bg-paper-sunken text-ink-muted"
                  }`}
                >
                  {cs.timeframe}
                </span>
              </div>
              <div className="font-serif text-2xl sm:text-3xl font-bold mb-1">
                {cs.headlineMetric}
              </div>
              <div className={`text-xs ${isSelected ? "text-paper/80" : "text-ink-muted"}`}>
                {cs.clientLabel}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Case Study Detail */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCase.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="workshop-card p-6 sm:p-8 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-ink/10">
            <div>
              <div className="text-xs uppercase tracking-wider text-ink-subtle font-semibold mb-1">
                {activeCase.number} · {activeCase.location}
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink">
                {activeCase.clientLabel}
              </h2>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-sm bg-[#EAE3D5] text-[#161618] border border-[#161618]/15">
              {activeCase.deliveryMode}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-6">
            <div className="rounded-xl p-5 bg-drag-wash border border-drag-red/35 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-drag-deep mb-3">
                  <AlertTriangle className="w-3.5 h-3.5" /> Before
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-ink mb-3">
                  {activeCase.beforeState.title}
                </h3>
                <ul className="space-y-2 mb-4">
                  {activeCase.beforeState.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-ink-muted">
                      <span className="text-drag-deep font-bold">×</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2.5 border-t border-drag-red/20 text-xs font-semibold text-drag-deep">
                Cost before: {activeCase.beforeState.costDrag}
              </div>
            </div>

            <div className="rounded-xl p-5 bg-flow-wash border border-flow-deep/25 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-flow-deep mb-3">
                  <CheckCircle2 className="w-3.5 h-3.5" /> After
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-ink mb-3">
                  {activeCase.afterState.title}
                </h3>
                <ul className="space-y-2 mb-4">
                  {activeCase.afterState.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-ink-muted">
                      <span className="text-flow-emerald font-bold">✓</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2.5 border-t border-flow-deep/20 text-xs font-semibold text-flow-emerald">
                Result: {activeCase.afterState.outcomeReceipt}
              </div>
            </div>
          </div>

          {/* Plain-English 3-Step Flow */}
          <div className="bg-charcoal-grid text-[#F4F0EA] rounded-xl p-5 sm:p-6 border border-ink/15">
            <div className="text-xs uppercase tracking-widest text-[#93C5FD] font-semibold mb-4">
              How it runs in practice
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeCase.howItWorks.map((item) => (
                <div
                  key={item.step}
                  className="rounded-lg p-4 bg-[#212125] border border-white/10"
                >
                  <div className="text-xs font-semibold text-[#93C5FD] mb-1.5">
                    {item.step}
                  </div>
                  <p className="text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
