import { Card } from "@heroui/react";
import { Briefcase, Factory, Person, Star } from "@gravity-ui/icons";
import Hero from "@/componets/Hero";
import JobsSection from "./JobSection";

const stats = [
  {
    id: 1,
    label: "Active Jobs",
    value: "50K",
    icon: Briefcase,
  },
  {
    id: 2,
    label: "Companies",
    value: "12K",
    icon: Factory,
  },
  {
    id: 3,
    label: "Job Seekers",
    value: "2M",
    icon: Person,
  },
  {
    id: 4,
    label: "Satisfaction Rate",
    value: "97%",
    icon: Star,
  },
];

export default function GlobalStats() {
  return (
    <section className="relative isolate min-h-[480px] overflow-hidden bg-[#17151b] py-10 sm:min-h-[520px]">
      {/* hero section */}
      <section className="mb-50">
        <Hero></Hero>
      </section>
      {/* Globe Background */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat opacity-90"
        style={{
          backgroundImage: "url('/images/globe.png')",
        }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-10 bg-black/20" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#17151b]/40 via-transparent to-[#17151b]/90" />

      {/* Main Container */}
      <div className="mx-auto flex min-h-[480px] max-w-7xl flex-col justify-between px-5 pb-8 pt-28 sm:min-h-[520px] sm:px-8 sm:pb-10 sm:pt-36">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-semibold leading-snug tracking-tight text-gray-300 drop-shadow-lg">
            Assisting over <span className="text-gray-300">15,000</span> job
            seekers
            <br />
            find their dream positions.
          </h2>
        </div>

        {/* Statistics Cards */}
        <div className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <Card
                key={stat.id}
                variant="transparent"
                className="min-h-[145px] rounded-xl border border-white/10 bg-white/[0.03] shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/40 sm:min-h-[165px]"
              >
                <Card.Content className="flex h-full flex-col justify-between p-4 sm:p-5">
                  {/* Icon */}
                  <Icon className="h-4 w-4 text-gray-200" />

                  {/* Statistics Value */}
                  <div>
                    <h3 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                      {stat.value}
                    </h3>

                    <p className="mt-2 text-xs font-medium text-gray-300 sm:text-sm">
                      {stat.label}
                    </p>
                  </div>
                </Card.Content>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
    
  );
}
