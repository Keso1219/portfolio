import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Fluency Workshops",
  description:
    "Zero slides. Flexible 3.5-hour to full-day hands-on AI workshops where your team leaves with working workflows inside Claude, ChatGPT, or Microsoft 365.",
};

export default function WorkshopsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
