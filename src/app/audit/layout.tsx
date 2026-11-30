import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Request a 15-Minute Bottleneck Audit",
  description:
    "Tell me the one slow task eating your team's week. Reply within 1 business day with a free 10-minute DIY fix or 2 to 3 times for a focused 15-minute call.",
};

export default function AuditLayout({ children }: { children: React.ReactNode }) {
  return children;
}
