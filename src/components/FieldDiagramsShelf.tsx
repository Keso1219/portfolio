"use client";

import React, { useState } from "react";
import { Maximize2, X } from "lucide-react";
import { trackEngagement } from "@/lib/analytics";

type DiagramKind = "image" | "stack-matrix" | "saas-trap";

interface VisualArtifact {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  kind: DiagramKind;
  src?: string;
  takeaway: string;
}

const ARTIFACTS: VisualArtifact[] = [
  {
    id: "payroll",
    tag: "Swedish SMB Economics",
    title: "The Swedish Payroll Ceiling",
    subtitle:
      "How 5 to 50 person Swedish companies double team capacity at 500 SEK/hr without adding hiring risk.",
    kind: "image",
    src: "/infographic-payroll.png",
    takeaway: "Automate repetitive admin handoffs before adding headcount.",
  },
  {
    id: "copilot",
    tag: "AI Fluency Workshops",
    title: "Why Generic AI Rollouts Stall",
    subtitle:
      "Buying AI licenses without setting up shared team instructions leaves staff stuck on generic two-line prompts.",
    kind: "image",
    src: "/infographic-copilot.png",
    takeaway: "Real adoption comes from building reusable workflows inside tools you already pay for.",
  },
  {
    id: "stack-matrix",
    tag: "Tool-Agnostic Playbook",
    title: "Claude vs. ChatGPT vs. Gemini",
    subtitle:
      "Match the AI platform to the stack your Swedish team already pays for, plus background agents where needed.",
    kind: "stack-matrix",
    takeaway: "Never chase shiny tools. Match Claude, ChatGPT, Gemini, or a background agent to the exact bottleneck.",
  },
  {
    id: "saas-trap",
    tag: "Swedish SMB Economics",
    title: "The 130,000 SEK SaaS Trap vs. Owned Agents",
    subtitle:
      "Why buying bloated per-seat CRM and ops software drains margins compared to a focused, owned workflow.",
    kind: "saas-trap",
    takeaway: "Stop paying enterprise per-seat rent for 10% feature usage when an owned workflow runs for 100 to 400 SEK/month.",
  },
];

function NativeDiagramCanvas({
  kind,
  large = false,
}: {
  kind: "stack-matrix" | "saas-trap";
  large?: boolean;
}) {
  if (kind === "stack-matrix") {
    return (
      <div
        className={`w-full h-full bg-[#161618] bg-charcoal-grid text-[#F4F0EA] font-serif flex flex-col justify-between ${
          large ? "p-7 sm:p-9" : "p-5"
        }`}
      >
        <div>
          <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#93C5FD] pb-2.5 mb-3 border-b border-white/10">
            <span>Nordic SMB AI Stack</span>
            <span>Tool-Agnostic</span>
          </div>
          <div className={`${large ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"} font-bold leading-tight mb-3`}>
            Pick the tool that fits{" "}
            <span className="text-[#93C5FD]">your real daily work</span>
          </div>

          <div className="space-y-2">
            {[
              {
                tool: "Claude",
                color: "#34D399",
                role: "Deep writing, long Swedish documents, shared team projects, and structured analysis.",
              },
              {
                tool: "ChatGPT & M365",
                color: "#93C5FD",
                role: "Teams living inside Outlook, Teams, Excel, and Microsoft 365 daily operations.",
              },
              {
                tool: "Gemini & Workspace",
                color: "#FBBF24",
                role: "Companies running Gmail, Drive, Docs, and Sheets needing native search and drafts.",
              },
              {
                tool: "Background Agents",
                color: "#F87171",
                role: "Scheduled reconciliation, lead routing, and inbox triage running outside chat windows.",
              },
            ].map((row) => (
              <div
                key={row.tool}
                className="bg-[#212125] border border-white/10 rounded-sm px-3 py-2 flex items-start gap-3"
              >
                <span
                  className={`${large ? "text-xs w-32" : "text-[11px] w-24"} font-bold shrink-0`}
                  style={{ color: row.color }}
                >
                  {row.tool}
                </span>
                <span className={`${large ? "text-xs sm:text-sm" : "text-[11px]"} text-[#D4D4D8] leading-snug`}>
                  {row.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-[#A09C94]">
          <span>Kevin Sorani · Gothenburg</span>
          <span className="text-[#34D399] font-semibold">Zero tool lock-in</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-[#161618] bg-charcoal-grid text-[#F4F0EA] font-serif flex flex-col justify-between ${
        large ? "p-7 sm:p-9" : "p-5"
      }`}
    >
      <div>
        <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-[#FBBF24] pb-2.5 mb-3 border-b border-white/10">
          <span>Swedish SMB Cost Comparison</span>
          <span>Annual Rent vs. Owned</span>
        </div>
        <div className={`${large ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"} font-bold leading-tight mb-4`}>
          The <span className="text-[#F87171]">130,000 SEK</span> SaaS Trap vs.{" "}
          <span className="text-[#34D399]">Owned Workflows</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#23191B] border border-[#F87171]/35 rounded-sm p-3 space-y-2">
            <div className="text-[10px] uppercase tracking-wider font-bold text-[#F87171]">
              Enterprise Per-Seat SaaS
            </div>
            <div className={`${large ? "text-2xl" : "text-lg"} font-bold text-[#F87171]`}>
              130,000 SEK/yr
            </div>
            <ul className={`${large ? "text-xs" : "text-[11px]"} text-[#D4D4D8] space-y-1 leading-snug`}>
              <li>× Per-seat fees every month</li>
              <li>× 90% unused bloated features</li>
              <li>× Staff forced into new login</li>
              <li>× Price hikes every renewal</li>
            </ul>
          </div>

          <div className="bg-[#16221E] border border-[#34D399]/35 rounded-sm p-3 space-y-2">
            <div className="text-[10px] uppercase tracking-wider font-bold text-[#34D399]">
              Owned Workflow &amp; Agent
            </div>
            <div className={`${large ? "text-2xl" : "text-lg"} font-bold text-[#34D399]`}>
              ~200 SEK/mo
            </div>
            <ul className={`${large ? "text-xs" : "text-[11px]"} text-[#D4D4D8] space-y-1 leading-snug`}>
              <li>✓ 100% owned by your company</li>
              <li>✓ Built for your exact workflow</li>
              <li>✓ Delivers to Slack &amp; email</li>
              <li>✓ Direct pay-as-you-go API</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="pt-3 mt-3 border-t border-white/10 flex items-center justify-between text-[10px] text-[#A09C94]">
        <span>Kevin Sorani · Gothenburg</span>
        <span className="text-[#34D399] font-semibold">No per-seat tax</span>
      </div>
    </div>
  );
}

export function FieldDiagramsShelf() {
  const [activeLightbox, setActiveLightbox] = useState<VisualArtifact | null>(null);

  const openDiagram = (item: VisualArtifact) => {
    setActiveLightbox(item);
    trackEngagement("field_diagram_opened", { diagramId: item.id });
  };

  return (
    <section className="py-14 sm:py-16 px-4 sm:px-6 max-w-6xl mx-auto border-b border-[#D8D0C2]">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-[#2563EB] font-semibold mb-2">
            Field Notes
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#161618] tracking-tight leading-[1.1]">
            The economics and tool logic behind every build.
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#52504C] max-w-sm leading-relaxed">
          Click any diagram to inspect the Swedish labour-cost math, tool choices across Claude, ChatGPT, and Gemini, and owned-workflow economics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ARTIFACTS.map((item) => (
          <button
            type="button"
            key={item.id}
            onClick={() => openDiagram(item)}
            className="text-left paper-card rounded-md overflow-hidden cursor-pointer group flex flex-col justify-between"
          >
            <div className="w-full">
              <div className="relative bg-[#161618] aspect-[4/3.4] overflow-hidden border-b border-[#D8D0C2]">
                {item.kind === "image" && item.src ? (
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                  />
                ) : (
                  <NativeDiagramCanvas
                    kind={item.kind === "stack-matrix" ? "stack-matrix" : "saas-trap"}
                  />
                )}
                <div className="absolute top-3 right-3 bg-[#161618]/90 text-[#F4F0EA] border border-[#3A3A40] px-2.5 py-1 rounded-sm text-[10px] uppercase tracking-wider inline-flex items-center gap-1.5 opacity-90 group-hover:bg-[#2563EB] group-hover:border-[#2563EB] transition-colors">
                  <Maximize2 className="w-3 h-3" />
                  Zoom
                </div>
              </div>
              <div className="p-5">
                <div className="text-[11px] uppercase tracking-wider text-[#2563EB] font-semibold mb-1">
                  {item.tag}
                </div>
                <h3 className="text-xl font-bold text-[#161618] mb-1 leading-snug group-hover:text-[#2563EB] transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#52504C] leading-relaxed">
                  {item.subtitle}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {activeLightbox && (
        <div
          className="fixed inset-0 z-50 bg-[#161618]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveLightbox(null)}
        >
          <div
            className="bg-[#161618] border border-[#3A3A40] rounded-md max-w-4xl w-full max-h-[90vh] overflow-y-auto p-5 sm:p-6 text-[#F4F0EA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#2A2A2E]">
              <div>
                <span className="text-xs uppercase tracking-wider text-[#93C5FD] block">
                  {activeLightbox.tag}
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[#F4F0EA]">
                  {activeLightbox.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveLightbox(null)}
                className="p-2 rounded-sm bg-[#222226] hover:bg-[#2563EB] text-[#F4F0EA] transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              <div className="md:col-span-7 bg-[#0F0F11] border border-[#2A2A2E] rounded-sm overflow-hidden">
                {activeLightbox.kind === "image" && activeLightbox.src ? (
                  <img
                    src={activeLightbox.src}
                    alt={activeLightbox.title}
                    className="w-full h-auto object-contain max-h-[70vh]"
                  />
                ) : (
                  <NativeDiagramCanvas
                    kind={activeLightbox.kind === "stack-matrix" ? "stack-matrix" : "saas-trap"}
                    large
                  />
                )}
              </div>
              <div className="md:col-span-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-sm text-[#D8D0C2] leading-relaxed mb-4">
                    {activeLightbox.subtitle}
                  </p>
                  <div className="p-4 bg-[#222226] border-l-2 border-[#2563EB] rounded-r-sm">
                    <span className="text-[11px] uppercase tracking-wider text-[#93C5FD] block mb-1">
                      Key takeaway
                    </span>
                    <p className="text-xs sm:text-sm text-[#F4F0EA] leading-relaxed">
                      {activeLightbox.takeaway}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveLightbox(null)}
                  className="w-full py-2.5 px-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-[#F4F0EA] text-xs uppercase tracking-wider rounded-sm transition-colors font-semibold"
                >
                  Close diagram
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
