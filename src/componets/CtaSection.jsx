"use client";

import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";

// dome size (inside a 1000 x 600 drawing area)
const CX = 500;
const CY = 660;
const RX = 560;
const RY = 580;
const RINGS = [1, 0.88, 0.76, 0.64, 0.52, 0.4];
const ANGLES = Array.from({ length: 25 }, (_, i) => i * 7.5); // 0 to 180

export default function CtaSection() {
  const router = useRouter();

  return (
    <section className="relative isolate overflow-hidden bg-[#07070d]">
      {/* Blue dome + grid lines in one SVG, so they always match */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1000 600"
        preserveAspectRatio="none"
        className="absolute inset-0 -z-20 h-full w-full"
      >
        <defs>
          <radialGradient id="ctaDome">
            <stop offset="35%" stopColor="#232878" stopOpacity="0" />
            <stop offset="65%" stopColor="#2b328c" stopOpacity="0.55" />
            <stop offset="85%" stopColor="#4650b4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#8291eb" stopOpacity="0.95" />
          </radialGradient>
        </defs>

        {/* colour */}
        <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="url(#ctaDome)" />

        <g fill="none" stroke="#c7d2fe" strokeOpacity="0.25">
          {/* curved lines */}
          {RINGS.map((r) => (
            <ellipse
              key={r}
              cx={CX}
              cy={CY}
              rx={RX * r}
              ry={RY * r}
              vectorEffect="non-scaling-stroke"
            />
          ))}

          {/* straight lines from the centre to the edge */}
          {ANGLES.map((deg) => {
            const t = (deg * Math.PI) / 180;
            const x = (r) => (CX + RX * r * Math.cos(t)).toFixed(2);
            const y = (r) => (CY - RY * r * Math.sin(t)).toFixed(2);

            return (
              <line
                key={deg}
                x1={x(0.4)}
                y1={y(0.4)}
                x2={x(1)}
                y2={y(1)}
                vectorEffect="non-scaling-stroke"
              />
            );
          })}
        </g>
      </svg>

      {/* Fade to dark at the bottom */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent from-45% to-[#07070d]"
      />

      {/* Content */}
      <div className="mx-auto flex min-h-[570px] max-w-7xl flex-col items-center justify-center px-5 pb-28 pt-24 text-center sm:min-h-[620px] sm:px-8">
        <h2 className="max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] sm:text-5xl md:text-6xl">
          Your next role is
          <br />
          already looking for you
        </h2>

        <p className="mt-6 max-w-2xl text-sm leading-7 text-gray-200 sm:text-base">
          Build a profile in three minutes. The matches start arriving tomorrow
          morning.
        </p>

        <div className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Button
            size="lg"
            onPress={() => router.push("/auth/signup")}
            className="h-12 w-full rounded-xl bg-[#fff9e8] px-7 text-sm font-semibold text-[#17151b] shadow-[0_0_30px_rgba(255,249,232,0.3)] transition-all duration-300 hover:scale-105 hover:bg-white sm:w-auto"
          >
            Create a free account
          </Button>

          <Button
            variant="outline"
            size="lg"
            onPress={() =>
              document
                .getElementById("pricing")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="h-12 w-full rounded-xl border border-white/30 bg-white/[0.04] px-7 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-white/60 hover:bg-white/10 sm:w-auto"
          >
            View pricing
          </Button>
        </div>
      </div>
    </section>
  );
}
