"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Coins,
  CheckCircle2,
  Sliders,
} from "lucide-react";
import { trackEngagement } from "@/lib/analytics";

export interface ChorePreset {
  id: string;
  label: string;
  tag: string;
  defaultTeamSize: number;
  defaultHoursPerDay: number;
  beforePain: string;
  deliveryType: "AI Fluency Workshop" | "Custom Workflow Build";
  steps: [string, string, string];
}

export const AUDIT_PREFILL_STORAGE_KEY = "kevinsorani_audit_prefill";

const CHORE_PRESETS: ChorePreset[] = [
  {
    id: "reconcile",
    label: "Daily order and spreadsheet reconciliation",
    tag: "E-Commerce & Ops",
    defaultTeamSize: 3,
    defaultHoursPerDay: 2.0,
    beforePain:
      "Downloading CSVs from three portals every morning and fixing mismatched order and stock rows by hand.",
    deliveryType: "Custom Workflow Build",
    steps: [
      "Every morning at 06:30 the store and warehouse exports are pulled and checked automatically.",
      "Matching orders are cleared without human touch, while mismatches are isolated.",
      "You get a short Slack summary with only the exceptions that actually need a decision.",
    ],
  },
  {
    id: "inbox",
    label: "Triaging 60+ morning leads and emails by hand",
    tag: "Sales & Service",
    defaultTeamSize: 4,
    defaultHoursPerDay: 1.5,
    beforePain:
      "High-intent buyer inquiries sit buried underneath invoices and routine questions until late in the week.",
    deliveryType: "Custom Workflow Build",
    steps: [
      "Every inbound email or web form is sorted by urgency and topic as it arrives.",
      "The system checks prior notes and drafts a clear reply in your tone.",
      "You review and send with one click instead of typing repetitive answers from scratch.",
    ],
  },
  {
    id: "listings",
    label: "Writing client proposals, listings, and follow-ups",
    tag: "Brokerage & B2B",
    defaultTeamSize: 8,
    defaultHoursPerDay: 1.5,
    beforePain:
      "Every team member prompts ChatGPT differently, producing generic drafts that take longer to edit than to write.",
    deliveryType: "AI Fluency Workshop",
    steps: [
      "Hands-on workshop: set up shared instructions inside your team's existing Claude or ChatGPT accounts.",
      "Lock in your exact house style, examples, and quality checklists.",
      "Turn 45-minute drafting sessions into a clean 4-minute human review.",
    ],
  },
  {
    id: "crm",
    label: "Paying 130,000 SEK/yr for unused CRM seats",
    tag: "Software Savings",
    defaultTeamSize: 5,
    defaultHoursPerDay: 1.0,
    beforePain:
      "Paying enterprise per-seat software fees when your team only uses a fraction of the tool to track incoming leads.",
    deliveryType: "Custom Workflow Build",
    steps: [
      "Web inquiries and trial requests flow automatically into a clean sheet or database you own.",
      "Follow-up reminders and draft replies fire directly in Slack or email.",
      "No new per-seat software. Typical AI API usage is roughly 100 to 300 SEK per month.",
    ],
  },
];

const numberFormatter = new Intl.NumberFormat("en-US");
const formatNumber = (value: number) => numberFormatter.format(value);

interface Props {
  defaultPresetId?: "reconcile" | "inbox" | "listings" | "crm";
}

export default function BottleneckMachine({ defaultPresetId = "reconcile" }: Props) {
  const router = useRouter();
  const initialPreset =
    CHORE_PRESETS.find((p) => p.id === defaultPresetId) || CHORE_PRESETS[0];

  const [selectedPreset, setSelectedPreset] = useState<ChorePreset>(initialPreset);
  const [teamSize, setTeamSize] = useState<number>(initialPreset.defaultTeamSize);
  const [hoursPerDay, setHoursPerDay] = useState<number>(initialPreset.defaultHoursPerDay);
  const [hourlyRateSEK, setHourlyRateSEK] = useState<number>(500);

  const handleSelectPreset = (preset: ChorePreset) => {
    setSelectedPreset(preset);
    setTeamSize(preset.defaultTeamSize);
    setHoursPerDay(preset.defaultHoursPerDay);
    trackEngagement("bottleneck_clicked", {
      action: "preset_selected",
      presetId: preset.id,
      defaultTeamSize: preset.defaultTeamSize,
    });
  };

  // Explicit transparent assumptions: 220 working days/yr, 80% automatable
  const workingDaysPerYear = 220;
  const reclaimEfficiency = 0.8;
  const totalHoursWastedYear = Math.round(teamSize * hoursPerDay * workingDaysPerYear);
  const hoursReclaimedYear = Math.round(totalHoursWastedYear * reclaimEfficiency);
  const annualSEKReclaimed = Math.round((hoursReclaimedYear * hourlyRateSEK) / 1000) * 1000;
  const annualEURReclaimed = Math.round(annualSEKReclaimed / 11.4);

  const handleSendToAudit = () => {
    trackEngagement("bottleneck_clicked", {
      action: "send_to_audit_page",
      presetId: selectedPreset.id,
      teamSize,
      annualSEK: annualSEKReclaimed,
    });

    try {
      const payload = {
        draft: `Hi Kevin, I have ${teamSize} ${
          teamSize === 1 ? "person" : "people"
        } spending about ${hoursPerDay} hrs/day on "${
          selectedPreset.label
        }". Can I book a 15-minute audit to look at fixing this?`,
        estimateBanner: `${selectedPreset.label} (${teamSize} ${
          teamSize === 1 ? "person" : "people"
        } · ${hoursPerDay} hrs/day · ~${formatNumber(annualSEKReclaimed)} SEK/yr estimate)`,
      };
      sessionStorage.setItem(AUDIT_PREFILL_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Non-blocking fallback if sessionStorage is unavailable
    }

    router.push("/audit");
  };

  return (
    <section
      id="cost-calculator"
      className="py-14 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto border-b border-[#D8D0C2]"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#2563EB] font-semibold mb-2">
            Yearly Cost Calculator
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-ink tracking-tight leading-[1.1]">
            Estimate what one slow task costs your team each year.
          </h2>
        </div>
        <p className="text-ink-muted text-sm max-w-md leading-relaxed">
          Pick a common bottleneck and adjust your team size. Calculations assume 80% of repetitive time can be removed across 220 workdays/year using SCB&apos;s ~500 SEK/hr average Swedish labour cost (including employer fees).
        </p>
      </div>

      {/* 4 Curated Preset Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 mb-8">
        {CHORE_PRESETS.map((preset) => {
          const isSelected = selectedPreset.id === preset.id;
          return (
            <button
              type="button"
              key={preset.id}
              onClick={() => handleSelectPreset(preset)}
              className={`text-left p-4 sm:p-5 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? "bg-ink text-paper border-ink shadow-md -translate-y-0.5"
                  : "bg-paper-card text-ink border-ink/15 hover:border-ink/40"
              }`}
            >
              <span
                className={`text-[11px] uppercase tracking-wider font-semibold mb-2 inline-block ${
                  isSelected ? "text-[#93C5FD]" : "text-[#2563EB]"
                }`}
              >
                {preset.tag}
              </span>
              <span className="text-sm sm:text-base font-semibold leading-snug">
                {preset.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Calculator Panel */}
      <div className="bg-charcoal-grid text-[#F4F0EA] rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Sliders */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#1F1B1E] border border-[#F87171]/25 rounded-xl p-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#FCA5A5]">
                  Current manual time
                </span>
                <span className="text-xs text-[#A1A1AA]">
                  {formatNumber(totalHoursWastedYear)} hrs/yr total
                </span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl text-[#F4F0EA] mb-2 leading-snug">
                {selectedPreset.label}
              </h3>

              <p className="text-xs sm:text-sm text-[#D4D4D8]/80 leading-relaxed mb-5">
                {selectedPreset.beforePain}
              </p>

              <div className="space-y-4 pt-4 border-t border-white/10">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[#A1A1AA] flex items-center gap-1.5">
                      <Sliders className="w-3.5 h-3.5 text-[#F87171]" /> Team size
                    </span>
                    <span className="text-[#F4F0EA] font-semibold">
                      {teamSize} {teamSize === 1 ? "person" : "people"}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={30}
                    step={1}
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="w-full accent-[#F87171] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[#A1A1AA]">Hours per day (each)</span>
                    <span className="text-[#F4F0EA] font-semibold">{hoursPerDay} hrs/day</span>
                  </div>
                  <input
                    type="range"
                    min={0.5}
                    max={6}
                    step={0.5}
                    value={hoursPerDay}
                    onChange={(e) => setHoursPerDay(Number(e.target.value))}
                    className="w-full accent-[#F87171] cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[#A1A1AA]">Hourly labour cost (SCB)</span>
                    <span className="text-[#F4F0EA] font-semibold">{hourlyRateSEK} SEK/hr</span>
                  </div>
                  <input
                    type="range"
                    min={300}
                    max={1000}
                    step={50}
                    value={hourlyRateSEK}
                    onChange={(e) => setHourlyRateSEK(Number(e.target.value))}
                    className="w-full accent-[#F87171] cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-[#F87171]/20 flex items-center justify-between text-[11px] text-[#A1A1AA]">
              <span>Assumes 80% automatable</span>
              <span>220 workdays/yr</span>
            </div>
          </div>

          {/* Right Column: Estimated Savings & Plain-English Fix */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-[#181E27] border border-[#93C5FD]/30 rounded-xl p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#93C5FD]">
                  Estimated annual impact
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-[11px] uppercase tracking-wider font-semibold text-emerald-300">
                  Best fit: {selectedPreset.deliveryType}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${teamSize}-${hoursPerDay}-${hourlyRateSEK}-${selectedPreset.id}`}
                  initial={{ opacity: 0.6, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5"
                >
                  <div className="bg-[#212125] border border-white/10 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-xs text-[#A1A1AA] mb-1">
                      <Clock className="w-3.5 h-3.5 text-[#93C5FD]" /> Hours returned per year
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-[#F4F0EA]">
                      {formatNumber(hoursReclaimedYear)}{" "}
                      <span className="text-lg font-normal text-[#93C5FD]">hrs/yr</span>
                    </div>
                    <div className="text-xs text-[#A1A1AA] mt-1">
                      Roughly {Math.round(hoursReclaimedYear / 8)} full workdays back
                    </div>
                  </div>

                  <div className="bg-[#212125] border border-white/10 rounded-lg p-4">
                    <div className="flex items-center gap-2 text-xs text-[#A1A1AA] mb-1">
                      <Coins className="w-3.5 h-3.5 text-emerald-400" /> Estimated capacity value
                    </div>
                    <div className="text-3xl sm:text-4xl font-bold text-emerald-300">
                      {formatNumber(annualSEKReclaimed)}{" "}
                      <span className="text-lg font-normal">SEK/yr</span>
                    </div>
                    <div className="text-xs text-[#A1A1AA] mt-1">
                      Approx. €{formatNumber(annualEURReclaimed)}/yr in reclaimed team time
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mb-5">
                <div className="text-xs uppercase tracking-wider font-semibold text-[#93C5FD] mb-2.5">
                  How I typically fix this
                </div>
                <div className="space-y-2">
                  {selectedPreset.steps.map((step, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 bg-[#25252A] border border-white/5 rounded-lg px-3.5 py-2.5"
                    >
                      <span className="text-xs font-semibold text-[#93C5FD] mt-0.5">
                        0{idx + 1}.
                      </span>
                      <span className="text-xs sm:text-sm text-[#F4F0EA] leading-snug">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#93C5FD]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-[#BFDBFE]">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>No new per-seat software licenses required.</span>
              </div>
              <button
                type="button"
                onClick={handleSendToAudit}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-sm bg-[#F4F0EA] text-[#161618] font-semibold text-xs uppercase tracking-wider hover:bg-[#93C5FD] transition-colors shrink-0"
              >
                <span>Request audit with this estimate</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
