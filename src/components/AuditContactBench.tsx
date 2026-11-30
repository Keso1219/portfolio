"use client";

import React, { useState } from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Mail,
} from "lucide-react";
import { trackEngagement } from "@/lib/analytics";

interface AuditContactBenchProps {
  messageDraft: string;
  onMessageDraftChange: (val: string) => void;
  estimateSummary: string | null;
  onClearEstimate: () => void;
}

export function AuditContactBench({
  messageDraft,
  onMessageDraftChange,
  estimateSummary,
  onClearEstimate,
}: AuditContactBenchProps) {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const subjectLine = company.trim()
    ? `15-Min Bottleneck Audit: ${company.trim()}`
    : name.trim()
      ? `15-Min Bottleneck Audit: ${name.trim()}`
      : "15-Min AI Bottleneck Audit Request";

  const buildEmailBody = () => {
    const lines: string[] = [];
    lines.push("Hi Kevin,");
    lines.push("");
    lines.push(
      messageDraft.trim() ||
        "[Describe the slow recurring task or workshop goal in 2 to 3 sentences]"
    );
    if (estimateSummary) {
      lines.push("");
      lines.push(`Cost calculator estimate: ${estimateSummary}`);
    }
    if (name.trim() || company.trim()) {
      lines.push("");
      if (name.trim()) lines.push(`Name: ${name.trim()}`);
      if (company.trim()) lines.push(`Company / Team: ${company.trim()}`);
    }
    return lines.join("\n");
  };

  const fullEmailBody = buildEmailBody();

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=kevin.sorani00@gmail.com&su=${encodeURIComponent(
    subjectLine
  )}&body=${encodeURIComponent(fullEmailBody)}`;

  const outlookComposeUrl = `https://outlook.office.com/mail/deeplink/compose?to=kevin.sorani00@gmail.com&subject=${encodeURIComponent(
    subjectLine
  )}&body=${encodeURIComponent(fullEmailBody)}`;

  const mailtoUrl = `mailto:kevin.sorani00@gmail.com?subject=${encodeURIComponent(
    subjectLine
  )}&body=${encodeURIComponent(fullEmailBody)}`;

  const handleCopyEmailAddress = () => {
    navigator.clipboard.writeText("kevin.sorani00@gmail.com");
    setCopiedEmail(true);
    trackEngagement("copy_chore_clicked", { target: "email_address" });
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleCopyBrief = () => {
    navigator.clipboard.writeText(`Subject: ${subjectLine}\n\n${fullEmailBody}`);
    setCopiedBrief(true);
    trackEngagement("audit_form_submitted", {
      channel: "copy_brief",
      hasEstimate: Boolean(estimateSummary),
      hasCustomDraft: Boolean(messageDraft.trim()),
    });
    setTimeout(() => setCopiedBrief(false), 2500);
  };

  return (
    <section
      id="audit-form"
      className="pt-10 pb-14 sm:pt-14 sm:pb-16 border-b border-[#D8D0C2]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 5 Cols: Clear Expectations & No-Pitch Framing */}
          <div className="lg:col-span-5">
            <div className="text-xs uppercase tracking-widest text-[#3D7A5A] font-semibold mb-2">
              15-Minute Bottleneck Audit
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-[#161618] tracking-tight leading-[1.06] mb-4">
              Request a 15-minute bottleneck audit.
            </h1>
            <p className="text-sm sm:text-base text-[#52504C] leading-relaxed mb-6">
              Tell me the one slow task eating your team&apos;s week. I do not put up a public calendar because I want to understand your actual problem first so I can prepare properly before we ever get on a call.
            </p>

            <div className="space-y-3 mb-6">
              {[
                "If it is a 10-minute fix you can do yourself in Claude, ChatGPT, or Microsoft 365, I will reply with the exact setup for free.",
                "If it needs a team workshop or a custom build, I will reply with 2 to 3 times for a focused 15-minute call (Teams, Google Meet, or phone).",
                "No sales pitch, no automated drip sequence.",
              ].map((line) => (
                <div
                  key={line}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#161618]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#3D7A5A] mt-0.5 shrink-0" />
                  <span className="leading-relaxed">{line}</span>
                </div>
              ))}
            </div>

            <div className="paper-card rounded-md p-4 space-y-3 text-xs">
              <div className="flex items-center gap-2 text-[#161618] font-semibold">
                <Clock className="w-4 h-4 text-[#2563EB]" />
                <span>I reply personally within 1 business day.</span>
              </div>

              <div className="pt-3 border-t border-[#D8D0C2] flex flex-wrap items-center justify-between gap-2">
                <a
                  href="mailto:kevin.sorani00@gmail.com"
                  className="inline-flex items-center gap-1.5 text-[#161618] font-semibold hover:text-[#2563EB]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>kevin.sorani00@gmail.com</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmailAddress}
                  className="inline-flex items-center gap-1 text-[11px] text-[#2563EB] hover:underline font-semibold"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#3D7A5A]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-[#52504C]">
                Prefer LinkedIn?{" "}
                <a
                  href="https://www.linkedin.com/in/kevin-sorani-b70248312/"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEngagement("linkedin_cta_clicked", { location: "audit_sidebar" })
                  }
                  className="inline-flex items-center gap-1 text-[#2563EB] hover:underline font-semibold"
                >
                  Connect with me here <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Right 7 Cols: Pre-Filled Email Builder */}
          <div className="lg:col-span-7">
            <div className="paper-card rounded-md p-6 sm:p-8 border-2 border-[#161618] space-y-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#161618]">
                  Tell me what is slowing your team down
                </h2>
                <p className="text-xs sm:text-sm text-[#52504C] mt-1">
                  Fill this in once (Swedish or English), then pick your email client below. Everything opens pre-filled so you never type it twice.
                </p>
              </div>

              {estimateSummary && (
                <div className="bg-[#EAE3D5] border border-[#161618]/25 rounded-sm p-3 flex items-start justify-between gap-3 text-xs">
                  <div>
                    <span className="font-semibold text-[#161618] block">
                      Attached calculator estimate:
                    </span>
                    <span className="text-[#52504C]">{estimateSummary}</span>
                  </div>
                  <button
                    type="button"
                    onClick={onClearEstimate}
                    className="text-[11px] text-[#52504C] hover:text-[#161618] underline shrink-0"
                  >
                    Remove
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="audit-name"
                    className="block text-xs font-semibold text-[#161618] mb-1.5"
                  >
                    Your name
                  </label>
                  <input
                    id="audit-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Anna Lindholm"
                    className="w-full bg-[#FAF8F5] border border-[#161618]/40 focus:border-[#161618] px-3.5 py-2.5 rounded-sm text-sm text-[#161618] placeholder:text-[#52504C]/60 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="audit-company"
                    className="block text-xs font-semibold text-[#161618] mb-1.5"
                  >
                    Company and team size (optional)
                  </label>
                  <input
                    id="audit-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. 12-person brokerage in Gothenburg"
                    className="w-full bg-[#FAF8F5] border border-[#161618]/40 focus:border-[#161618] px-3.5 py-2.5 rounded-sm text-sm text-[#161618] placeholder:text-[#52504C]/60 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="chore-textarea"
                  className="block text-xs font-semibold text-[#161618] mb-1.5"
                >
                  What slow task is eating your week?
                </label>
                <textarea
                  id="chore-textarea"
                  rows={5}
                  value={messageDraft}
                  placeholder="Describe the recurring admin task, spreadsheet reconciliation, inbox triage, or team training need in 2 or 3 sentences."
                  onChange={(e) => onMessageDraftChange(e.target.value)}
                  className="w-full p-3.5 rounded-sm bg-[#FAF8F5] border border-[#161618]/40 focus:border-[#161618] text-sm text-[#161618] placeholder:text-[#52504C]/60 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              {/* Pre-Filled Email Client Launchers */}
              <div className="pt-2 space-y-3">
                <div className="text-[11px] uppercase tracking-wider font-semibold text-[#52504C]">
                  Choose how to send (opens pre-filled to kevin.sorani00@gmail.com):
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={gmailComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEngagement("audit_form_submitted", {
                        channel: "gmail",
                        hasEstimate: Boolean(estimateSummary),
                        hasCustomDraft: Boolean(messageDraft.trim()),
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 bg-[#161618] hover:bg-[#2563EB] text-[#F4F0EA] text-xs uppercase tracking-wider py-3.5 px-4 rounded-sm transition-colors font-semibold"
                  >
                    <Mail className="w-4 h-4 text-[#93C5FD]" />
                    <span>Open in Gmail (Pre-Filled)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={outlookComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEngagement("audit_form_submitted", {
                        channel: "outlook",
                        hasEstimate: Boolean(estimateSummary),
                        hasCustomDraft: Boolean(messageDraft.trim()),
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-[#F4F0EA] text-xs uppercase tracking-wider py-3.5 px-4 rounded-sm transition-colors font-semibold"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Open in Outlook (Pre-Filled)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#D8D0C2] text-xs">
                  <a
                    href={mailtoUrl}
                    onClick={() =>
                      trackEngagement("audit_form_submitted", {
                        channel: "mailto",
                        hasEstimate: Boolean(estimateSummary),
                        hasCustomDraft: Boolean(messageDraft.trim()),
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-[#161618] hover:text-[#2563EB] font-semibold"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#3D7A5A]" />
                    <span>Open in Apple Mail / default mail app</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyBrief}
                    className="inline-flex items-center gap-1.5 text-[#52504C] hover:text-[#161618] font-semibold"
                  >
                    {copiedBrief ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#3D7A5A]" />
                        <span className="text-[#3D7A5A]">Brief copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy brief instead</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
