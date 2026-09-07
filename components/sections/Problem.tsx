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
    accent: "from-chart-2 to-primary",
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
    accent: "from-destructive to-chart-3",
    icon: AlertTriangle,
    overlay: "from-destructive/25 via-transparent to-transparent",
  },
  {
    id: "inflation",
    value: 15,
    suffix: "%",
    title: "Supply Chain Inflation",
    copy: "Fragmented supply chains inflate food prices 7-15% for every consumer.",
    image: "/images/pitch/supply_chain.png",
    alt: "Bangladesh supply chain fragmentation driving food costs up",
    accent: "from-chart-3 to-primary",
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
            ? "border-primary/45 shadow-md"
            : "border-border group-hover:border-primary/35",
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
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-card via-card/88 to-transparent" />

        <div className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-popover/85 backdrop-blur-sm sm:left-4 sm:top-4 sm:h-9 sm:w-9">
          <Icon className="h-4 w-4 text-primary" strokeWidth={2.2} />
        </div>

        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4">
          <p className="stat-value text-3xl sm:text-4xl">
            <AnimatedCounter value={problem.value} suffix={problem.suffix} />
          </p>
        </div>
      </div>

      <motion.div
        className={cn("mt-3 h-1 rounded-full bg-gradient-to-r", problem.accent)}
        animate={{ width: isActive ? "3.5rem" : "2rem" }}
        transition={{ duration: 0.35, ease }}
      />

      <h3 className="mt-3 shrink-0 font-display text-base text-foreground sm:text-lg">
        {problem.title}
      </h3>
      <p className="mt-1 shrink-0 text-xs leading-relaxed text-muted-foreground sm:text-sm">
        {problem.copy}
      </p>
    </motion.article>
  );
}

export default function Problem() {
  const [activeFeatured, setActiveFeatured] = useState(featuredProblems[0].id);
  const reduceMotion = useReducedMotion();

  return (
    <section id="problem" className="section-shell overflow-hidden bg-card">
      <div className="noise-layer" />
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-70" />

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
            
            <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-xl">
              <div
                className="pointer-events-none absolute left-0 top-0 z-10 h-28 w-28 opacity-30 sm:h-36 sm:w-36"
                style={{
                  backgroundImage:
                    "linear-gradient(color-mix(in oklab, var(--chart-2) 45%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in oklab, var(--chart-2) 45%, transparent) 1px, transparent 1px)",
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
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background via-background/70 to-transparent" />
              </div>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35, duration: 0.5, ease }}
                className="absolute bottom-4 left-4 right-4 rounded-xl border border-border bg-popover/92 p-4 backdrop-blur-md sm:bottom-5 sm:left-5 sm:p-5"
              >
                <p className="eyebrow tracking-[0.2em]">
                  Dhaka · Unused capacity
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-foreground sm:text-3xl">
                  <AnimatedCounter value={875} suffix="M" /> sq ft idle
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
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
              className="font-display text-4xl font-semibold leading-[1.05] text-foreground sm:text-5xl"
            >
              Problem
            </motion.p>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08, ease }}
              className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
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
          className="surface relative mt-12 overflow-hidden p-5 sm:mt-14 sm:p-7 lg:p-8"
        >
          <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-70" />
          
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow tracking-[0.25em] sm:text-[11px]">
                The crisis runs deeper
              </p>
              <p className="mt-1 font-display text-xl text-foreground sm:text-2xl lg:text-3xl">
                Three more forces blocking food security
              </p>
            </div>
            <span className="chip shrink-0 py-1.5">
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
                  className="group rounded-xl border border-border bg-muted p-5 transition-colors duration-300 hover:border-primary/30 hover:bg-muted sm:p-6"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-primary/15">
                      <Icon className="h-5 w-5" strokeWidth={2.2} />
                    </div>
                    <p className="stat-value text-3xl sm:text-4xl">
                      <AnimatedCounter
                        value={item.value}
                        suffix={item.suffix}
                      />
                    </p>
                  </div>
                  <h4 className="mt-4 font-display text-lg text-foreground">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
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
