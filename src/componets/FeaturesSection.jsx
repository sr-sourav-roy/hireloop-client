"use client";

import { Card } from "@heroui/react";
import {
  ArrowUpRight,
  Bookmark,
  ChartColumn,
  ChartLine,
  FileText,
  Gear,
  Magnifier,
  Sparkles,
} from "@gravity-ui/icons";

const FEATURES = [
  {
    icon: Magnifier,
    title: "Smart Search",
    text: "Find your ideal job with advanced filters.",
  },
  {
    icon: ChartLine,
    title: "Salary Insights",
    text: "Get real salary data to negotiate confidently.",
  },
  {
    icon: ChartColumn,
    title: "Top Companies",
    text: "Apply to vetted companies that are hiring.",
  },
  {
    icon: Bookmark,
    title: "Saved Jobs",
    text: "Manage apps & favorites on your dashboard.",
  },
  {
    icon: Sparkles,
    title: "One-Click Apply",
    text: "Simplify your job applications for an easier process!",
  },
  {
    icon: FileText,
    title: "Resume Builder",
    text: "Create professional resumes with modern templates.",
  },
  {
    icon: Gear,
    title: "Skill-Based Matching",
    text: "Discover jobs that match your skills and experience.",
  },
  {
    icon: ArrowUpRight,
    title: "Career Growth Resources",
    text: "Boost your career with quick interview tips.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-[linear-gradient(to_bottom,#07070d_0%,#2e2e33_30%,#2e2e33_75%,#07070d_100%)] px-4 py-28 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-white/70">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-indigo-500"
            />
            Features job
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-indigo-500"
            />
          </p>

          <h2 className="mx-auto mt-4 max-w-md text-3xl font-semibold leading-tight sm:text-4xl">
            Everything you need to succeed
          </h2>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ icon: Icon, title, text }) => (
            <Card
              key={title}
              className="group flex flex-row items-start gap-4 rounded-2xl border border-transparent bg-transparent p-4 text-white shadow-none transition duration-300 hover:-translate-y-2 hover:border-indigo-400/60 hover:bg-white/10 hover:shadow-[0_10px_40px_rgba(99,102,241,0.35)]"
            >
              <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-white/5 transition-colors group-hover:bg-indigo-500">
                <Icon className="size-6" />
              </div>

              <Card.Header className="min-w-0">
                <Card.Title className="text-sm font-semibold text-white">
                  {title}
                </Card.Title>
                <Card.Description className="mt-2 text-xs leading-relaxed text-white/60">
                  {text}
                </Card.Description>
              </Card.Header>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
