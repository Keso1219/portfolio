import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Results",
  description:
    "Three real AI and workflow systems built for Swedish teams: +20% brokerage revenue, 6 hours/day saved in e-commerce ops, and 130,000 SEK/year CRM savings.",
};

export default function CasesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
