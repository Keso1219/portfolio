import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Custom Workflow Builds & AI Agents",
  description:
    "Custom workflows and background AI agents built inside or alongside the systems your Swedish team already uses. Fixed scope, 1 to 2 weeks delivery, 100% client ownership.",
};

export default function BuildsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
