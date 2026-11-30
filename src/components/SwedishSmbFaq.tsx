"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { trackEngagement } from "@/lib/analytics";

interface FaqItem {
  id: string;
  question: string;
  summary: string;
  details: string[];
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "inside-vs-outside",
    question:
      "Do you only work inside our current apps, or can you build custom workflows and AI agents outside them?",
    summary:
      "Both. I match the setup to the actual problem instead of forcing every task into a chat window or selling you a heavy new platform.",
    details: [
      "Inside your daily tools: For team workshops and everyday drafting, I set up shared instructions, reusable templates, and routines directly inside Claude, ChatGPT, Microsoft 365, Google Workspace, or Slack.",
      "Outside your tools (custom workflows & background AI agents): When a task should happen automatically without someone opening a chat window, I build standalone workflows and autonomous background agents that operate outside your apps and connect cleanly via APIs, webhooks, or scheduled runs.",
      "Zero new dashboard fatigue: Even when an agent runs outside your workspace, its outputs land directly where your team already works (a morning Slack brief, a clean Excel/OneDrive sheet, a pre-drafted reply in Gmail/Outlook, or an exception alert).",
    ],
  },
  {
    id: "gdpr",
    question: "How do you handle GDPR, confidentiality, and sensitive customer data?",
    summary:
      "Every workshop, custom workflow, and background agent is designed around strict Swedish/EU data boundaries from day one.",
    details: [
      "No model training on your data: I configure business-tier accounts and commercial API endpoints where zero-data-retention and non-training controls are enabled by default.",
      "Data minimization: Custom workflows and agents only pull the specific fields required for the job, stripping unnecessary personal data before any AI step runs.",
      "Human-in-the-loop guardrails: For sensitive actions like emailing clients, publishing listings, or flagging financial discrepancies, the system prepares the work and stops at a fast human approval check.",
      "NDA ready: I am happy to sign your standard confidentiality agreement before looking at live operational exports or internal tools.",
    ],
  },
  {
    id: "language",
    question: "Are workshops and custom builds delivered in Swedish or English?",
    summary:
      "Both. I work fluently in Swedish and English, on-site in Gothenburg and remotely across Sweden.",
    details: [
      "Workshops are facilitated in whichever language feels most natural for your staff so nobody hesitates to ask practical questions.",
      "All shared instructions, email templates, agent prompts, and handover guides are written in the exact language your team and customers communicate in.",
    ],
  },
  {
    id: "running-costs",
    question: "What does a custom workflow or AI agent cost to run after handover?",
    summary:
      "No new per-seat enterprise software licenses. You only pay lightweight direct usage on your own accounts.",
    details: [
      "In-app workflows run on the Claude, ChatGPT, Google Workspace, or Microsoft 365 accounts your company already pays for.",
      "Standalone workflows and background AI agents run on lightweight cloud hosting plus pay-as-you-go AI APIs (such as Claude or Gemini). For a typical 5 to 30 person Swedish company, total running cost is roughly 100 to 400 SEK per month, billed directly to your own account with zero markup.",
    ],
  },
  {
    id: "ownership",
    question: "Who owns the code, workflows, and agents, and what if I need updates later?",
    summary:
      "You own 100% of everything I build inside your own accounts, with zero retainer lock-in.",
    details: [
      "Every build handover includes full access to the workflow/code, clear documentation, and a plain-English one-page guide so your team understands how it works and how to pause or adjust it.",
      "If your business processes evolve later or you want to automate a second bottleneck, you can book an ad-hoc sprint without ever being tied to a mandatory monthly contract.",
    ],
  },
  {
    id: "audit-process",
    question:
      "What size of team is this built for, and what happens after I request a 15-minute audit?",
    summary:
      "Best fit for 5 to 50 person Swedish companies (brokerages, e-commerce ops, service firms, and B2B teams). Workshops scale from focused 3.5-hour sessions to full-day programs depending on group size and goals.",
    details: [
      "Why I ask for a short note before scheduling: I want to read your exact bottleneck first so I can prepare properly and respect both of our calendars.",
      "Within 1 business day, I reply personally. If your issue is a quick 10-minute fix inside tools you already have, I send you the exact setup for free. If it warrants a workshop or a custom build, I send 2 to 3 time options for a focused 15-minute call (Teams, Google Meet, or phone).",
      "All B2B engagements are invoiced cleanly through my Swedish registered business (Enskild näringsverksamhet with F-skatt).",
    ],
  },
];

export function SwedishSmbFaq() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => {
      const next = prev === id ? null : id;
      if (next) {
        trackEngagement("faq_toggled", { questionId: id });
      }
      return next;
    });
  };

  return (
    <section id="faq" className="scroll-mt-24 py-14 sm:py-16 border-b border-[#D8D0C2]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <div className="text-xs uppercase tracking-widest text-[#2563EB] font-semibold mb-2">
            Common Questions
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-[#161618] tracking-tight">
            Practical details Swedish teams ask before starting.
          </h2>
        </div>

        <div className="divide-y divide-[#D8D0C2] border-y border-[#D8D0C2]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="py-5">
                <button
                  type="button"
                  onClick={() => toggle(item.id)}
                  className="w-full flex items-center justify-between gap-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-[#161618]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#52504C] shrink-0 transition-transform ${
                      isOpen ? "rotate-180 text-[#2563EB]" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="mt-3.5 pr-4 sm:pr-8 space-y-3">
                    <p className="text-sm font-semibold text-[#161618] leading-relaxed">
                      {item.summary}
                    </p>
                    <ul className="space-y-2">
                      {item.details.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#52504C] leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#2563EB] mt-2 shrink-0" />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
