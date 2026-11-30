"use client";

import React, { useEffect, useState } from "react";
import { AUDIT_PREFILL_STORAGE_KEY } from "@/components/BottleneckMachine";
import { AuditContactBench } from "@/components/AuditContactBench";
import { SwedishSmbFaq } from "@/components/SwedishSmbFaq";

export default function AuditPage() {
  const [messageDraft, setMessageDraft] = useState<string>("");
  const [estimateSummary, setEstimateSummary] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(AUDIT_PREFILL_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as { draft?: string; estimateBanner?: string };
      if (parsed.draft) setMessageDraft(parsed.draft);
      if (parsed.estimateBanner) setEstimateSummary(parsed.estimateBanner);
      sessionStorage.removeItem(AUDIT_PREFILL_STORAGE_KEY);
    } catch {
      // Ignore storage read errors
    }
  }, []);

  return (
    <>
      {/* TOP: Distraction-Free Email-First 15-Min Audit Form */}
      <AuditContactBench
        messageDraft={messageDraft}
        onMessageDraftChange={setMessageDraft}
        estimateSummary={estimateSummary}
        onClearEstimate={() => setEstimateSummary(null)}
      />

      {/* BOTTOM: Prominent Swedish SMB FAQ */}
      <SwedishSmbFaq />
    </>
  );
}
