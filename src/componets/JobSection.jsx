"use client";

import Link from "next/link";
import { Card, Chip } from "@heroui/react";
import { ArrowRight, CircleDollar, House, MapPin } from "@gravity-ui/icons";

const JOBS = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  title: "Frontend Developer",
  description:
    "Showcase your commitment to diversity and inclusion by highlighting initiatives",
  location: "New York, USA",
  type: "Hybrid",
  salary: "€25–€40/hour",
}));

function JobChip({ icon: Icon, children }) {
  return (
    <Chip className="gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs text-white/85">
      <Icon className="size-3.5 text-indigo-300" />
      <Chip.Label>{children}</Chip.Label>
    </Chip>
  );
}

export default function JobsSection() {
  return (
    <section className="bg-[#07070d] px-4 py-28 text-white">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="flex items-center justify-center gap-3 font-mono text-xs uppercase tracking-widest text-white/70">
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-indigo-500"
            />
            Smart job discovery
            <span
              aria-hidden="true"
              className="size-1.5 rotate-45 bg-indigo-500"
            />
          </p>

          <h2 className="mx-auto mt-4 max-w-md text-3xl font-semibold leading-tight sm:text-4xl">
            The roles you&apos;d never find by searching
          </h2>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {JOBS.map((job) => (
            <Card
              key={job.id}
              className="rounded-2xl border border-white/10 bg-white/5 p-7 text-white transition duration-300 hover:-translate-y-2 hover:border-indigo-400/60 hover:bg-white/10 hover:shadow-[0_10px_40px_rgba(99,102,241,0.35)]"
            >
              <Card.Header>
                <Card.Title className="text-xl font-semibold text-white">
                  {job.title}
                </Card.Title>
                <Card.Description className="mt-2 text-sm leading-relaxed text-white/60">
                  {job.description}
                </Card.Description>
              </Card.Header>

              <Card.Content className="mt-6 flex flex-row flex-wrap gap-3">
                <JobChip icon={MapPin}>{job.location}</JobChip>
                <JobChip icon={House}>{job.type}</JobChip>
                <JobChip icon={CircleDollar}>{job.salary}</JobChip>
              </Card.Content>

              <Card.Footer className="mt-8">
                <Link
                  href={`/jobs/${job.id}`}
                  className="group flex items-center gap-2 text-sm font-medium hover:text-indigo-300"
                >
                  Apply Now
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Card.Footer>
            </Card>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link
            href="/jobs"
            className="rounded-lg bg-white px-6 py-2.5 text-sm font-semibold text-black hover:bg-white/90"
          >
            View all jobs
          </Link>
        </div>
      </div>
    </section>
  );
}
