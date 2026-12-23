"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { Briefcase, Magnifier, MapPin } from "@gravity-ui/icons";
import {
  MotionConfig,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";

const TRENDING = ["Product Designer", "AI Engineering", "Dev-ops Engineer"];

// [left %, top %, size px]
const STARS = [
  [6, 18, 2],
  [14, 62, 1],
  [22, 34, 1],
  [31, 12, 2],
  [9, 82, 2],
  [38, 74, 1],
  [52, 8, 1],
  [63, 22, 2],
  [71, 66, 1],
  [78, 38, 2],
  [84, 14, 1],
  [90, 72, 2],
  [95, 46, 1],
  [68, 84, 2],
  [27, 90, 1],
];

const inputClass =
  "w-full min-w-0 border-0 bg-transparent text-sm text-white shadow-none placeholder:text-white/50";

// parent: shows the children one after another
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

// child: fade in and slide up
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

// counts from 0 to the given number
function CountUp({ to }) {
  const reduceMotion = useReducedMotion();
  const count = useMotionValue(0);
  const text = useTransform(count, (v) =>
    Math.round(v).toLocaleString("en-US"),
  );

  useEffect(() => {
    if (reduceMotion) {
      count.set(to);
      return;
    }
    const controls = animate(count, to, { duration: 2, ease: "easeOut" });
    return () => controls.stop();
  }, [count, to, reduceMotion]);

  return <motion.span>{text}</motion.span>;
}

export default function Hero() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");

  function handleSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (location.trim()) params.set("location", location.trim());
    router.push(`/jobs?${params.toString()}`);
  }

  return (
    <MotionConfig reducedMotion="user">
      <section className="relative flex items-center justify-center overflow-hidden px-4 py-20">
        {/* twinkling stars */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          {STARS.map(([left, top, size], i) => (
            <motion.span
              key={`${left}-${top}`}
              className="absolute rounded-full bg-white"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
              }}
              initial={{ opacity: 0.7 }}
              animate={{ opacity: reduceMotion ? 0.7 : [0.2, 1, 0.2] }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 2 + (i % 4),
                      delay: (i % 5) * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
            />
          ))}
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative z-10 flex w-full max-w-3xl flex-col items-center text-center"
        >
          <motion.p
            variants={fadeUp}
            className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/60"
          >
            <Briefcase className="size-4 text-orange-500" />
            <span className="font-bold text-white">
              <CountUp to={50000} />+
            </span>
            New jobs this month
          </motion.p>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-4xl font-medium tracking-tight sm:text-5xl"
          >
            Find Your Dream Job Today
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-xl text-sm leading-relaxed text-white/70 sm:text-base"
          >
            HireLoop connects top talent with world-class companies. Browse
            thousands of curated opportunities and land your next role — faster.
          </motion.p>

          <motion.div variants={fadeUp} className="mt-8 w-full">
            <form
              onSubmit={handleSearch}
              className="flex w-full flex-col gap-2 rounded-2xl border border-white/15 bg-white/5 p-2 backdrop-blur-md transition duration-300 focus-within:border-indigo-400 focus-within:shadow-[0_0_30px_rgba(99,102,241,0.45)] sm:flex-row sm:items-center"
            >
              <label className="flex flex-1 items-center gap-2 px-3">
                <Magnifier className="size-5 shrink-0 text-white/80" />
                <Input
                  aria-label="Job title, skill or company"
                  placeholder="Job title, skill or company"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className={inputClass}
                />
              </label>

              <span
                aria-hidden="true"
                className="hidden h-6 w-px bg-white/15 sm:block"
              />

              <label className="flex flex-1 items-center gap-2 px-3">
                <MapPin className="size-5 shrink-0 text-white/80" />
                <Input
                  aria-label="Location or Remote"
                  placeholder="Location or Remote"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className={inputClass}
                />
              </label>

              <motion.div
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                className="w-full sm:w-auto"
              >
                <Button
                  type="submit"
                  isIconOnly
                  aria-label="Search jobs"
                  className="w-full rounded-xl bg-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.7)] sm:w-10"
                >
                  <Magnifier className="size-5" />
                </Button>
              </motion.div>
            </form>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-5 flex flex-wrap items-center justify-center gap-2"
          >
            <span className="mr-1 text-xs text-white/60">
              Trending Position
            </span>
            {TRENDING.map((item) => (
              <motion.div
                key={item}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  size="sm"
                  variant="ghost"
                  onPress={() => setQuery(item)}
                  className="rounded-full bg-white/10 text-xs text-white/90 hover:bg-white/20"
                >
                  {item}
                </Button>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}
