"use client";

import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Fish,
  Layers3,
  Sprout,
  Store,
  Warehouse,
  Waves,
  Radio,
} from "lucide-react";
import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";

/** Must match the source PNG dimensions exactly */
const MAP_WIDTH = 4360;
const MAP_HEIGHT = 2717;

type Hotspot = {
  id: string;
  label: string;
  tag: string;
  description: string;
  /** Percentage position within the image bounds (0-100) */
  x: number;
  y: number;
  icon: typeof Fish;
};

/**
 * Coordinates calibrated against the full PNG canvas
 * (including black margins around the grey platform).
 */
const hotspots: Hotspot[] = [
  {
    id: "ras-tanks",
    label: "RAS Fish Tanks",
    tag: "Aquaculture",
    description:
      "Recirculating aquaculture system - nutrient-rich water feeds the crops, fish thrive in a closed loop.",
    x: 35,
    y: 33,
    icon: Fish,
  },
  {
    id: "nft-channels",
    label: "NFT Channels",
    tag: "Hydronics",
    description:
      "Nutrient film technique pipes bridge fish waste to plant roots - 90% less water than soil farming.",
    x: 40,
    y: 38,
    icon: Waves,
  },
  {
    id: "greenhouse",
    label: "Climate Greenhouse",
    tag: "Protected crop",
    description:
      "Micro-climate control for high-value crops - humidity, temperature, and light tuned per variety.",
    x: 22,
    y: 44,
    icon: Warehouse,
  },
  {
    id: "farm-shop",
    label: "Hyper-Local Farm Shop",
    tag: "Last mile",
    description:
      "Produce picked hours ago, sold 200 m from where it grew - 30% cheaper, zero cold-chain loss.",
    x: 44,
    y: 54,
    icon: Store,
  },
  {
    id: "vertical-towers",
    label: "Vertical Towers",
    tag: "10× density",
    description:
      "Multi-tier LED racks stack 6-7 layers of leafy greens in the same rooftop footprint.",
    x: 84,
    y: 32,
    icon: Layers3,
  },
  {
    id: "grow-beds",
    label: "Grow Beds & A-Frames",
    tag: "Soil-free",
    description:
      "Flat NFT tables and tiered A-frame racks for lettuce, herbs, and vine crops - harvest-ready in weeks.",
    x: 54,
    y: 52,
    icon: Sprout,
  },
  {
    id: "iot-layer",
    label: "IoT + ML Layer",
    tag: "Smart farm",
    description:
      "Sensors track pH, EC, dissolved O₂, and temperature - ML adjusts feed rates and cuts waste by 40%.",
    x: 56,
    y: 16,
    icon: Radio,
  },
];

const spring = {
  type: "spring" as const,
  stiffness: 380,
  damping: 28,
  mass: 0.8,
};
const springSoft = {
  type: "spring" as const,
  stiffness: 260,
  damping: 26,
  mass: 1,
};

function HotspotMarker({
  spot,
  index,
  isActive,
  isDimmed,
  reduceMotion,
  onActivate,
}: {
  spot: Hotspot;
  index: number;
  isActive: boolean;
  isDimmed: boolean;
  reduceMotion: boolean;
  onActivate: () => void;
}) {
  const Icon = spot.icon;
  const stagger = index * 0.35;

  return (
    <motion.button
      type="button"
      aria-label={`${spot.label}: ${spot.description}`}
      aria-pressed={isActive}
      initial={false}
      animate={{
        opacity: isDimmed ? 0.45 : 1,
        scale: isDimmed ? 0.92 : 1,
      }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="absolute z-10 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 focus-visible:ring-offset-background sm:h-11 sm:w-11"
      style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
    >
      {!reduceMotion && !isDimmed && (
        <>
          <motion.span
            className="pointer-events-none absolute inset-0 rounded-full border border-primary/25"
            animate={{
              scale: isActive ? [1, 1.55] : [1, 1.45],
              opacity: isActive ? [0.45, 0] : [0.28, 0],
            }}
            transition={{
              duration: isActive ? 1.8 : 2.8,
              repeat: Infinity,
              ease: [0.22, 1, 0.36, 1],
              delay: stagger,
            }}
          />
          <motion.span
            className="pointer-events-none absolute inset-0 rounded-full bg-primary/10"
            animate={{
              scale: isActive ? [0.85, 1.35] : [0.9, 1.2],
              opacity: isActive ? [0.35, 0] : [0.2, 0],
            }}
            transition={{
              duration: isActive ? 1.8 : 3.2,
              repeat: Infinity,
              ease: [0.22, 1, 0.36, 1],
              delay: stagger + 0.5,
            }}
          />
        </>
      )}

      <motion.span
        animate={
          reduceMotion
            ? { y: 0, scale: isActive ? 1.12 : 1 }
            : {
                y: isActive ? 0 : [0, -3, 0],
                scale: isActive ? 1.12 : [1, 1.04, 1],
              }
        }
        transition={
          isActive
            ? spring
            : {
                y: {
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: stagger,
                },
                scale: {
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: stagger,
                },
              }
        }
        className={cn(
          "relative flex h-7 w-7 items-center justify-center rounded-full border-2 backdrop-blur-md sm:h-9 sm:w-9",
          isActive
            ? "border-primary bg-primary text-primary-foreground shadow-md"
            : "border-primary/40 bg-card text-primary shadow-xs",
        )}
      >
        <Icon className="h-3 w-3 sm:h-4 sm:w-4" strokeWidth={2.2} />
      </motion.span>

      <AnimatePresence>
        {isActive && (
          <motion.span
            initial={{ opacity: 0, y: 8, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.94 }}
            transition={springSoft}
            className="pointer-events-none absolute left-1/2 top-[calc(100%+4px)] z-20 w-max max-w-[160px] -translate-x-1/2 whitespace-nowrap rounded-lg border border-primary/35 bg-background/95 px-2 py-0.5 text-center text-[10px] font-medium text-foreground shadow-lg backdrop-blur-md sm:top-[calc(100%+6px)] sm:max-w-[180px] sm:px-2.5 sm:py-1 sm:text-xs"
          >
            {spot.label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function FarmSystemMap() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();
  const active = hotspots.find((h) => h.id === activeId) ?? null;

  const clearActive = useCallback(() => setActiveId(null), []);

  return (
    <div className="flex h-full min-w-0 flex-col md:w-full">
      <div className="mb-4 flex min-h-[52px] flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow text-[11px] tracking-[0.2em]">
            Interactive system map
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Hover or tap each node to explore RAS &amp; aquaponics components
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-primary/25 bg-card/60 px-3 py-1 text-xs text-muted-foreground">
          7 integrated modules
        </span>
      </div>

      <div
        className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-card/50 via-background/80 to-card/40 p-3 sm:p-4"
        onMouseLeave={clearActive}
      >
        <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-70" />
        <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-chart-2/10 blur-3xl" />

        {/*
          Aspect-ratio box locks hotspot % coords to the image pixels.
          Using intrinsic w-full + h-auto (not fill + object-contain in a flex box)
          prevents letterboxing drift on every breakpoint.
        */}
        <div className="relative mx-auto w-full max-w-full shrink-0">
          <motion.div
            animate={{
              scale: activeId && !reduceMotion ? 1.012 : 1,
              filter: activeId ? "brightness(1.06)" : "brightness(1)",
            }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/images/pitch/hlvf-isometric.png"
              alt="Hyper local vertical farm - RAS and aquaponics system layout"
              width={MAP_WIDTH}
              height={MAP_HEIGHT}
              sizes="(max-width: 768px) 100vw, 60vw"
              className="h-auto w-full rounded-lg"
              priority
            />
          </motion.div>

          {/* Hotspot layer - exactly overlays the rendered image */}
          <div className="absolute inset-0 overflow-hidden rounded-lg">
            <AnimatePresence>
              {active && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.4 }}
                  className="pointer-events-none absolute inset-0 bg-muted"
                />
              )}
            </AnimatePresence>

            <AnimatePresence>
              {active && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background: `radial-gradient(circle at ${active.x}% ${active.y}%, color-mix(in oklab, var(--primary) 24%, transparent) 0%, transparent 42%)`,
                  }}
                />
              )}
            </AnimatePresence>

            {hotspots.map((spot, index) => (
              <HotspotMarker
                key={spot.id}
                spot={spot}
                index={index}
                isActive={activeId === spot.id}
                isDimmed={activeId !== null && activeId !== spot.id}
                reduceMotion={!!reduceMotion}
                onActivate={() => setActiveId(spot.id)}
              />
            ))}
          </div>
        </div>

        <div className="relative mt-3 min-h-[80px] shrink-0 sm:min-h-[96px]">
          <AnimatePresence mode="wait">
            {active ? (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={springSoft}
                className="overflow-hidden rounded-xl border border-primary/25 bg-background/90 p-3.5 backdrop-blur-sm sm:p-4"
              >
                <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/10 blur-2xl" />
                <div className="relative flex items-start gap-3 sm:gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-primary sm:h-11 sm:w-11">
                    <active.icon
                      className="h-4 w-4 sm:h-5 sm:w-5"
                      strokeWidth={2.2}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-display text-base text-foreground sm:text-lg">
                        {active.label}
                      </h4>
                      <span className="rounded-full bg-chart-2/10 px-2 py-0.5 eyebrow tracking-wider">
                        {active.tag}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {active.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex h-full items-center justify-center px-2 text-center text-sm text-muted-foreground"
              >
                <span className="inline-flex items-center gap-2">
                  <motion.span
                    className="inline-block h-2 w-2 rounded-full bg-primary"
                    animate={reduceMotion ? {} : { opacity: [0.5, 1, 0.5] }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                  Move across the map to inspect each farm module
                </span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
