"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  MapPin,
} from "lucide-react";
import { trackEngagement } from "@/lib/analytics";
import { ParticleHeading } from "@/components/motion/ParticleHeadline";
import { TiltCard3D } from "@/components/motion/TiltCard3D";
import { LogoMarquee, MarqueeItem } from "@/components/motion/LogoMarquee";
import { SectionIlluminate } from "@/components/motion/SectionIlluminate";
import { CertificationsCarousel } from "@/components/CertificationsCarousel";
import { SwedishSmbFaq } from "@/components/SwedishSmbFaq";

const TOOLS_ROW_ONE: MarqueeItem[] = [
  { name: "Claude", category: "Team Workflows" },
  { name: "ChatGPT Business", category: "Daily Writing" },
  { name: "Microsoft 365 Copilot", category: "Office & Outlook" },
  { name: "Google Workspace", category: "Docs & Gmail" },
  { name: "Slack", category: "Team Briefs" },
];

const TOOLS_ROW_TWO: MarqueeItem[] = [
  { name: "Background AI Agents", category: "Runs Alongside Your Tools" },
  { name: "Custom Integrations", category: "Email, Slack & Sheets" },
  { name: "Gothenburg & Remote", category: "Swedish & English" },
  { name: "No New Per-Seat SaaS", category: "Cost Discipline" },
  { name: "100% Client Ownership", category: "Zero Lock-In" },
];

const PROOF_CARDS = [
  {
    badge: "15-person brokerage · Gothenburg",
    metric: "+20% Revenue & 2× Capacity",
    detail: "Each of 7 brokers saved 7+ hrs/week inside Slack and Claude.",
  },
  {
    badge: "E-commerce ops · Western Sweden",
    metric: "6 Hours / Day Saved",
    detail: "Automated daily order and stock reconciliation across store and warehouse (99.9% accuracy).",
  },
  {
    badge: "Local gym business · Sweden",
    metric: "130,000 SEK / Year Saved",
    detail: "Replaced an enterprise CRM quote with an owned lead router.",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* EXECUTIVE HERO */}
      <section className="pt-10 pb-14 sm:pt-14 sm:pb-20 border-b border-[#D8D0C2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left 7 Cols */}
            <div className="lg:col-span-7">
              <div className="text-xs uppercase tracking-widest text-[#2563EB] font-semibold mb-4">
                AI training and workflow builds for small Swedish teams
              </div>

              <ParticleHeading
                as="h1"
                scatterRadius={50}
                className="text-4xl sm:text-6xl lg:text-[64px] text-[#161618] tracking-tight leading-[1.03] mb-5 font-bold"
              >
                Teaching humans what to{" "}
                <span className="text-[#2563EB]">actually do</span> with AI.
              </ParticleHeading>

              <p className="text-base sm:text-xl text-[#52504C] leading-relaxed mb-7 max-w-xl">
                I teach small teams to use Claude, ChatGPT, and Microsoft 365 on their real work in hands-on workshops (from focused 3.5-hour sessions to full-day programs). Or I build custom workflows and background AI agents that connect directly into the systems you already use.
              </p>

              {/* Clear Primary vs Secondary CTA Hierarchy */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-7">
                <Link
                  href="/audit"
                  onClick={() =>
                    trackEngagement("cta_clicked", { location: "hero_request_audit" })
                  }
                  className="inline-flex items-center justify-center gap-2 bg-[#161618] hover:bg-[#2563EB] text-[#F4F0EA] text-xs sm:text-sm uppercase tracking-wider px-6 py-4 rounded-sm shadow-[3px_3px_0px_#2563EB] hover:translate-y-[-1px] transition-all font-semibold"
                >
                  <span>Request a 15-minute audit</span>
                  <ArrowRight className="w-4 h-4 text-[#93C5FD]" />
                </Link>

                <Link
                  href="/cases"
                  onClick={() =>
                    trackEngagement("cta_clicked", { location: "hero_see_built" })
                  }
                  className="inline-flex items-center justify-center gap-2 bg-[#FBF9F5] hover:bg-[#EAE3D5] text-[#161618] border border-[#161618] text-xs sm:text-sm uppercase tracking-wider px-6 py-4 rounded-sm transition-colors font-semibold"
                >
                  <Layers className="w-4 h-4 text-[#3D7A5A]" />
                  <span>See what I&apos;ve built</span>
                </Link>
              </div>

              {/* Compact Grounded Trust Line */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#52504C]">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#3D7A5A]" />
                  Swedish &amp; English delivery (Gothenburg and remote)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#3D7A5A]" />
                  No new per-seat software
                </span>
              </div>
            </div>

            {/* Right 5 Cols: Studio Portrait Card */}
            <div className="lg:col-span-5">
              <div className="paper-card rounded-md p-4 sm:p-5 relative">
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#D8D0C2] text-xs text-[#52504C]">
                  <span className="font-semibold text-[#161618]">Kevin Sorani</span>
                  <span className="inline-flex items-center gap-1 text-[#3D7A5A] font-semibold">
                    <MapPin className="w-3 h-3" /> Gothenburg, SE
                  </span>
                </div>

                <div className="relative rounded-sm overflow-hidden border border-[#161618] bg-[#EAE3D5] aspect-square">
                  <img
                    src="/kevin-portrait.jpg"
                    alt="Kevin Sorani - AI workshop facilitator and workflow builder in Gothenburg"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute bottom-3 left-3 right-3 bg-[#161618]/92 backdrop-blur-sm text-[#F4F0EA] p-3.5 rounded-sm border border-[#3A3A40]">
                    <p className="text-xs sm:text-sm text-[#F4F0EA] leading-snug">
                      &ldquo;If a system takes a PhD to maintain, I won&apos;t build it. You get simple workflows your team actually enjoys using.&rdquo;
                    </p>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-[#D8D0C2] flex items-center justify-between text-xs">
                  <span className="text-[#52504C]">
                    Completed 7 Anthropic Academy courses
                  </span>
                  <a
                    href="https://www.linkedin.com/in/kevin-sorani-b70248312/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackEngagement("linkedin_cta_clicked", { location: "hero_portrait_card" })
                    }
                    className="inline-flex items-center gap-1 text-[#2563EB] hover:underline font-semibold"
                  >
                    LinkedIn <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* 3-PILLAR VERIFIED PROOF STRIP -> /cases */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROOF_CARDS.map((item) => (
              <TiltCard3D key={item.badge} maxTilt={8} className="rounded-md">
                <Link
                  href="/cases"
                  onClick={() =>
                    trackEngagement("cta_clicked", {
                      location: "home_proof_card",
                      card: item.badge,
                    })
                  }
                  className="paper-card rounded-md p-5 h-full flex flex-col justify-between group hover:shadow-xl"
                >
                  <div>
                    <span className="text-xs text-[#2563EB] font-semibold block mb-1.5">
                      {item.badge}
                    </span>
                    <div className="text-2xl sm:text-3xl font-bold text-[#161618] mb-1.5 group-hover:text-[#2563EB] transition-colors">
                      {item.metric}
                    </div>
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <p className="text-xs sm:text-sm text-[#52504C]">{item.detail}</p>
                    <ArrowRight className="w-4 h-4 text-[#2563EB] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              </TiltCard3D>
            ))}
          </div>

          {/* EARLY TRUST: 7 ANTHROPIC ACADEMY COURSES STRIP */}
          <div className="mt-8">
            <CertificationsCarousel />
          </div>
        </div>
      </section>

      {/* BUYER-RELEVANT TOOLS MARQUEE */}
      <section className="py-7 border-b border-[#D8D0C2] bg-[#EAE3D5]/40">
        <div className="space-y-3">
          <LogoMarquee items={TOOLS_ROW_ONE} durationSec={34} />
          <LogoMarquee items={TOOLS_ROW_TWO} reverse durationSec={38} />
        </div>
      </section>

      {/* TWO OFFER TRACKS */}
      <SectionIlluminate>
        <section className="py-14 sm:py-16 border-b border-[#D8D0C2]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
              <div>
                <div className="text-xs uppercase tracking-widest text-[#2563EB] font-semibold mb-2">
                  Two Ways to Work Together
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-[#161618] tracking-tight">
                  Train your team, or hand me the bottleneck.
                </h2>
              </div>
              <p className="text-sm text-[#52504C] max-w-sm">
                Inside your daily tools or via standalone background agents connected to them. No new per-seat software.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="paper-card rounded-md p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#2563EB] font-semibold mb-2">
                    Track A · Hands-On Training
                  </div>
                  <h3 className="text-2xl font-bold text-[#161618] mb-2">
                    AI Fluency Workshops
                  </h3>
                  <p className="text-sm text-[#52504C] leading-relaxed mb-6">
                    Zero slides. Scaled from focused 3.5-hour sessions to full-day team programs depending on group size and goals. Your team brings their real weekly tasks and leaves with working workflows inside their own Claude, ChatGPT, or Microsoft 365 accounts.
                  </p>
                </div>
                <Link
                  href="/workshops"
                  onClick={() =>
                    trackEngagement("cta_clicked", { location: "home_track_a_agenda" })
                  }
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#161618] hover:text-[#2563EB] transition-colors"
                >
                  <span>See workshop format &amp; agenda</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>

              <div className="paper-card rounded-md p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#3D7A5A] font-semibold mb-2">
                    Track B · Done-For-You Build
                  </div>
                  <h3 className="text-2xl font-bold text-[#161618] mb-2">
                    Custom workflows and AI agents
                  </h3>
                  <p className="text-sm text-[#52504C] leading-relaxed mb-6">
                    I automate your most repetitive weekly work either inside your existing tools or via standalone custom workflows and background AI agents that operate outside them and deliver clean results straight into Slack, email, or your spreadsheets.
                  </p>
                </div>
                <Link
                  href="/builds"
                  onClick={() =>
                    trackEngagement("cta_clicked", { location: "home_track_b_builds" })
                  }
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold text-[#161618] hover:text-[#3D7A5A] transition-colors"
                >
                  <span>See how workflow builds work</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </SectionIlluminate>

      {/* SWEDISH SMB FAQ */}
      <SwedishSmbFaq />

      {/* BOTTOM CONVERSION CARD */}
      <section className="py-14 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-charcoal-grid text-[#F4F0EA] rounded-md p-7 sm:p-10 border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <div className="text-xs uppercase tracking-widest text-[#93C5FD] font-semibold mb-2">
                Start With 15 Minutes
              </div>
              <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-2">
                Not sure which one you need? Start with 15 minutes.
              </h2>
              <p className="text-sm text-[#D4D4D8] leading-relaxed">
                Tell me the one task that eats your week. If it&apos;s a 10-minute fix, I&apos;ll send you the setup for free. No pitch.
              </p>
            </div>
            <Link
              href="/audit"
              onClick={() =>
                trackEngagement("cta_clicked", { location: "home_bottom_request_audit" })
              }
              className="inline-flex items-center justify-center gap-2 bg-[#F4F0EA] hover:bg-[#93C5FD] text-[#161618] text-xs sm:text-sm uppercase tracking-wider px-6 py-4 rounded-sm font-semibold transition-colors shrink-0"
            >
              <span>Request a 15-minute audit</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
