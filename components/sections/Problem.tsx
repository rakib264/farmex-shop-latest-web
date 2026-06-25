"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertTriangle,
  CloudRain,
  Sprout,
  TrendingUp,
  Users,
  Warehouse,
} from "lucide-react";
import { useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const springSoft = { type: "spring" as const, stiffness: 280, damping: 30 };

const featuredProblems = [
  {
    id: "space",
    value: 350,
    suffix: "K",
    title: "Wasted Urban Space",
    copy: "350,000 rooftops idle in Dhaka, 875M sq. ft. growing nothing.",
    image: "/images/pitch/dhaka-rooftops.png",
    alt: "Dense Dhaka skyline with thousands of unused flat rooftops",
    accent: "from-data to-leaf",
    icon: Warehouse,
  },
  {
    id: "adulteration",
    value: 76,
    suffix: "%",
    title: "Food Adulteration",
    copy: "76% of Bangladesh's food is adulterated - what you eat is unsafe.",
    image: "/images/pitch/food-adulteration.png",
    alt: "Fresh produce undermined by widespread food adulteration",
    accent: "from-red-500/80 to-solar",
    icon: AlertTriangle,
    overlay: "from-red-950/50 via-soil/20 to-transparent",
  },
  {
    id: "inflation",
    value: 15,
    suffix: "%",
    title: "Supply Chain Inflation",
    copy: "Fragmented supply chains inflate food prices 7-15% for every consumer.",
    image: "/images/pitch/supply_chain.png",
    alt: "Bangladesh supply chain fragmentation driving food costs up",
    accent: "from-solar to-leaf/60",
    icon: TrendingUp,
  },
];

const deeperProblems = [
  {
    value: 17,
    suffix: "%",
    title: "Climate Vulnerability",
    copy: "Bangladesh loses 17% of farmland to flooding and climate stress yearly.",
    icon: CloudRain,
  },
  {
    value: 95,
    suffix: "%",
    title: "Stuck In The Past",
    copy: "95% of Bangladesh farming is conventional - innovation left behind.",
    icon: Sprout,
  },
  {
    value: 40,
    suffix: "%",
    title: "Farmer Income Loss",
    copy: "Middlemen steal 40% of farmer income before food reaches your table.",
    icon: Users,
  },
];

function FeaturedProblem({
  problem,
  index,
  isActive,
  onActivate,
  reduceMotion,
}: {
  problem: (typeof featuredProblems)[number];
  index: number;
  isActive: boolean;
  onActivate: () => void;
  reduceMotion: boolean;
}) {
  const Icon = problem.icon;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.55,
        delay: reduceMotion ? 0 : 0.15 + index * 0.1,
        ease,
      }}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      tabIndex={0}
      className={cn(
        "group flex h-full cursor-default flex-col outline-none transition duration-300",
        isActive && "scale-[1.01]",
      )}
    >
      <div
        className={cn(
          "relative min-h-[140px] flex-1 overflow-hidden rounded-2xl border transition duration-300 sm:min-h-[160px]",
          isActive
            ? "border-leaf/40 shadow-[0_0_40px_rgba(46,204,113,0.15)]"
            : "border-leaf/15 group-hover:border-leaf/30",
        )}
      >
        <Image
          src={problem.image}
          alt={problem.alt}
          fill
          sizes="(max-width: 768px) 100vw, 20vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        {"overlay" in problem && problem.overlay && (
          <div
            className={cn("absolute inset-0 bg-gradient-to-t", problem.overlay)}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-soil via-soil/30 to-transparent" />

        <div className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-leaf/30 bg-soil/80 backdrop-blur-sm sm:left-4 sm:top-4 sm:h-9 sm:w-9">
          <Icon className="h-4 w-4 text-leaf" strokeWidth={2.2} />
        </div>

        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4">
          <p className="font-display text-3xl font-bold text-solar sm:text-4xl">
            <AnimatedCounter value={problem.value} suffix={problem.suffix} />
          </p>
        </div>
      </div>

      <motion.div
        className={cn("mt-3 h-1 rounded-full bg-gradient-to-r", problem.accent)}
        animate={{ width: isActive ? "3.5rem" : "2rem" }}
        transition={{ duration: 0.35, ease }}
      />

      <h3 className="mt-3 shrink-0 font-display text-base text-mist sm:text-lg">
        {problem.title}
      </h3>
      <p className="mt-1 shrink-0 text-xs leading-relaxed text-fog sm:text-sm">
        {problem.copy}
      </p>
    </motion.article>
  );
}

export default function Problem() {
  const [activeFeatured, setActiveFeatured] = useState(featuredProblems[0].id);
  const reduceMotion = useReducedMotion();

  return (
    <section id="problem" className="section-shell overflow-hidden bg-canopy">
      <div className="noise-layer" />
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-15" />

      <div className="relative mx-auto w-full max-w-7xl">
        <SectionLabel>PROBLEM</SectionLabel>

        {/* Top - equal 50/50 columns, matched height */}
        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:items-stretch lg:gap-10 xl:gap-12">
          {/* Left - Dhaka hero */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease }}
            className="relative flex min-h-[380px] flex-col lg:min-h-[520px]"
          >
            <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-br from-data/10 via-leaf/5 to-transparent blur-2xl" />

            <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-leaf/25 bg-soil shadow-[0_0_60px_rgba(0,0,0,0.35)]">
              <div
                className="pointer-events-none absolute left-0 top-0 z-10 h-28 w-28 opacity-30 sm:h-36 sm:w-36"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(0,255,179,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,179,0.4) 1px, transparent 1px)",
                  backgroundSize: "14px 14px",
                  maskImage:
                    "linear-gradient(135deg, black 40%, transparent 70%)",
                }}
              />

              <div className="relative min-h-[320px] flex-1 lg:min-h-0">
                <Image
                  src="/images/pitch/dhaka-rooftops.png"
                  alt="Aerial view of dense Dhaka - hundreds of thousands of idle rooftops"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-soil via-soil/25 to-soil/5" />
              </div>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35, duration: 0.5, ease }}
                className="absolute bottom-4 left-4 right-4 rounded-xl border border-leaf/30 bg-soil/90 p-4 backdrop-blur-md sm:bottom-5 sm:left-5 sm:p-5"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-data">
                  Dhaka · Unused capacity
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-mist sm:text-3xl">
                  <AnimatedCounter value={875} suffix="M" /> sq ft idle
                </p>
                <p className="mt-1 text-xs text-fog sm:text-sm">
                  Rooftop farmland waiting to feed the city
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right - headline + featured pillars */}
          <div className="flex min-h-[380px] flex-col lg:min-h-[520px]">
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease }}
              className="font-display text-4xl font-semibold leading-[1.05] text-mist sm:text-5xl"
            >
              Problem
            </motion.p>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08, ease }}
              className="mt-4 max-w-xl text-base leading-relaxed text-fog sm:text-lg"
            >
              Wasted space, adulterated supply, and middlemen markups are
              silently starving Bangladesh&apos;s cities of safe, affordable
              food.
            </motion.p>

            <div className="mt-6 grid min-h-0 flex-1 grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-3 lg:mt-8 lg:gap-4">
              {featuredProblems.map((problem, index) => (
                <FeaturedProblem
                  key={problem.id}
                  problem={problem}
                  index={index}
                  isActive={activeFeatured === problem.id}
                  onActivate={() => setActiveFeatured(problem.id)}
                  reduceMotion={!!reduceMotion}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom - full-width deeper crisis band */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.15, ease }}
          className="relative mt-10 overflow-hidden rounded-2xl border border-leaf/20 bg-soil/80 p-5 sm:mt-12 sm:p-7 lg:p-8"
        >
          <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-20" />
          <div className="pointer-events-none absolute -left-20 top-0 h-48 w-48 rounded-full bg-data/5 blur-3xl" />
          <div className="pointer-events-none absolute -right-16 bottom-0 h-40 w-40 rounded-full bg-solar/5 blur-3xl" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-data sm:text-xs">
                The crisis runs deeper
              </p>
              <p className="mt-1 font-display text-xl text-mist sm:text-2xl lg:text-3xl">
                Three more forces blocking food security
              </p>
            </div>
            <span className="w-fit shrink-0 rounded-full border border-leaf/20 bg-canopy/60 px-3 py-1.5 text-xs text-fog">
              Systemic · Structural · Urgent
            </span>
          </div>

          <div className="relative mt-6 grid gap-4 sm:grid-cols-3 lg:mt-8 lg:gap-6">
            {deeperProblems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    ...springSoft,
                    delay: reduceMotion ? 0 : 0.12 + index * 0.1,
                  }}
                  whileHover={reduceMotion ? {} : { y: -4 }}
                  className="group rounded-xl border border-leaf/15 bg-canopy/40 p-5 transition hover:border-leaf/30 hover:bg-canopy/55 sm:p-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-leaf/20 bg-soil/60 text-leaf transition group-hover:border-leaf/35 group-hover:bg-leaf/10">
                      <Icon className="h-5 w-5" strokeWidth={2.2} />
                    </div>
                    <p className="font-display text-3xl font-bold text-solar sm:text-4xl">
                      <AnimatedCounter
                        value={item.value}
                        suffix={item.suffix}
                      />
                    </p>
                  </div>
                  <h4 className="mt-4 font-display text-lg text-mist">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-fog">
                    {item.copy}
                  </p>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
