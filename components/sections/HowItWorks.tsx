"use client";

import Image from "next/image";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  LayoutGroup,
} from "framer-motion";
import { Clock, MapPin, ShoppingBag, Sprout } from "lucide-react";
import { useCallback, useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

type ScreenId = "hub" | "browse" | "track";

const steps = [
  {
    id: "01",
    title: "Choose Your Nearest Farm",
    copy: "Pin a rooftop hub within a 5 km circle - see live inventory from farms blocks away, not warehouses across town.",
    icon: MapPin,
    screen: "hub" as ScreenId,
    highlight: { x: 20, y: 44 },
  },
  {
    id: "02",
    title: "Fresh Picks, Fast Browse",
    copy: "Fruits, fish, and greens harvested hours ago - browse by category with photos from the actual farm that will fulfill your order.",
    icon: Sprout,
    screen: "browse" as ScreenId,
    highlight: { x: 50, y: 38 },
  },
  {
    id: "03",
    title: "Farm to Cart in Minutes",
    copy: "One tap from hub to checkout. No middlemen, no cold chain - produce goes straight from rooftop to your basket.",
    icon: ShoppingBag,
    screen: "browse" as ScreenId,
    highlight: { x: 50, y: 54 },
  },
  {
    id: "04",
    title: "Delivered in Under 30 Minutes",
    copy: "Live GPS tracking from the farm shop to your door. Average delivery window under 30 mins across Dhaka pilot zones.",
    icon: Clock,
    screen: "track" as ScreenId,
    highlight: { x: 80, y: 42 },
  },
] as const;

/** Action pills anchored to each phone in farm-app.png */
const screenActions: {
  id: ScreenId;
  label: string;
  x: number;
  y: number;
}[] = [
  { id: "hub", label: "Pickup", x: 20.5, y: 79 },
  { id: "browse", label: "Book a fresh", x: 50, y: 79 },
  { id: "track", label: "Place Order", x: 79.5, y: 77 },
];

const ease = [0.22, 1, 0.36, 1] as const;
const springSnappy = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
  mass: 0.85,
};
const springSoft = {
  type: "spring" as const,
  stiffness: 280,
  damping: 32,
  mass: 1.1,
};
const springSpotlight = {
  type: "spring" as const,
  stiffness: 260,
  damping: 28,
  mass: 0.9,
};

export default function HowItWorks() {
  const [activeId, setActiveId] = useState<string>(steps[0].id);
  const reduceMotion = useReducedMotion();
  const active = steps.find((s) => s.id === activeId) ?? steps[0];

  const setStep = useCallback((id: string) => setActiveId(id), []);

  return (
    <section id="how-it-works" className="section-shell bg-background">
      <div className="noise-layer" />
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-70" />

      <div className="relative mx-auto w-full max-w-7xl">
        <SectionLabel>FARM TO DOOR</SectionLabel>
        <h2 className="section-title mt-4">Farm to Door. Minutes, Not Days.</h2>
        <p className="section-copy mt-4">
          The Farmex app connects your neighborhood to the nearest rooftop farm
          - pick a hub, order fresh, and track delivery in real time.
        </p>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12 xl:grid-cols-2">
          {/* Step flow */}
          <div className="order-2 lg:order-1">
            <div className="mb-5 flex flex-wrap gap-2">
              {["5 km radius", "< 30 min delivery", "Zero cold chain"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="chip font-mono text-[10px] font-medium uppercase tracking-wider"
                  >
                    {chip}
                  </span>
                ),
              )}
            </div>

            <LayoutGroup>
              <div
                className="space-y-2.5"
                role="tablist"
                aria-label="How Farmex works"
              >
                {steps.map((step) => {
                  const Icon = step.icon;
                  const isActive = activeId === step.id;

                  return (
                    <motion.button
                      key={step.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      layout
                      onClick={() => setStep(step.id)}
                      onMouseEnter={() => setStep(step.id)}
                      transition={springSoft}
                      className={cn(
                        "group relative w-full overflow-hidden rounded-2xl border p-4 text-left sm:p-5",
                        isActive
                          ? "border-primary/40 bg-card shadow-md"
                          : "border-border bg-muted hover:border-primary/30 hover:bg-card",
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="step-active-bar"
                          className="absolute inset-y-3 left-0 w-[3px] rounded-full bg-primary shadow-none"
                          transition={springSnappy}
                        />
                      )}

                      <div className="flex items-start gap-4">
                        <motion.div
                          layout
                          transition={springSoft}
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
                            isActive
                              ? "border-primary/40 bg-primary/12 text-primary"
                              : "border-border bg-card text-muted-foreground group-hover:border-primary/30 group-hover:text-primary",
                          )}
                        >
                          <Icon className="h-4 w-4" strokeWidth={2.2} />
                        </motion.div>

                        <div className="min-w-0 flex-1">
                          <p className="font-mono text-xs text-muted-foreground">
                            {step.id}
                          </p>
                          <motion.p
                            layout
                            className={cn(
                              "mt-0.5 font-display text-lg sm:text-xl",
                              isActive ? "text-foreground" : "text-foreground",
                            )}
                          >
                            {step.title}
                          </motion.p>

                          <AnimatePresence initial={false} mode="sync">
                            {isActive && (
                              <motion.div
                                key={`copy-${step.id}`}
                                initial={{
                                  opacity: 0,
                                  height: 0,
                                  marginTop: 0,
                                }}
                                animate={{
                                  opacity: 1,
                                  height: "auto",
                                  marginTop: 8,
                                }}
                                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                transition={{
                                  opacity: { duration: 0.28, ease },
                                  height: { ...springSoft },
                                  marginTop: { duration: 0.28, ease },
                                }}
                                className="overflow-hidden"
                              >
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                  {step.copy}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>

          {/* App showcase */}
          <div className="order-1 lg:order-2">
            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-br from-primary/15 via-chart-2/5 to-transparent blur-2xl" />
              <div className="pointer-events-none absolute -right-4 top-1/4 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />

              <div className="relative overflow-hidden rounded-2xl border border-primary/25 bg-gradient-to-br from-card/50 via-background/90 to-card/30 p-4 sm:p-6">
                <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-70" />

                <div className="relative mb-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="eyebrow tracking-[0.25em]">
                      Farmex consumer app
                    </p>
                    <p className="mt-0.5 font-display text-lg text-foreground">
                      Pickup → Fresh → Order
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-primary sm:text-xs">
                    Live prototype
                  </span>
                </div>

                <div className="relative">
                  <Image
                    src="/images/pitch/farm-app.png"
                    alt="Farmex mobile app - pickup from a nearby farm hub, book fresh produce, and place your order with live tracking"
                    width={1200}
                    height={900}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="h-auto w-full"
                    priority={false}
                  />

                  {/* Per-phone focus vignettes */}
                  {screenActions.map((action) => {
                    const isFocused = active.screen === action.id;
                    const width =
                      action.id === "hub"
                        ? "34%"
                        : action.id === "browse"
                          ? "34%"
                          : "34%";
                    const left =
                      action.id === "hub"
                        ? "0%"
                        : action.id === "browse"
                          ? "33%"
                          : "66%";

                    return (
                      <motion.div
                        key={action.id}
                        className="pointer-events-none absolute top-[4%] rounded-2xl"
                        style={{ left, width, height: "88%" }}
                        animate={{
                          opacity: isFocused ? 1 : 0,
                          backgroundColor: isFocused
                            ? "color-mix(in oklab, var(--primary) 8%, transparent)"
                            : "transparent",
                          boxShadow: isFocused
                            ? "inset 0 0 0 1px color-mix(in oklab, var(--primary) 28%, transparent), var(--glow-soft)"
                            : "inset 0 0 0 1px transparent, 0 0 0 transparent",
                        }}
                        transition={{ duration: 0.45, ease }}
                      />
                    );
                  })}

                  {/* Dim inactive phones */}
                  <motion.div
                    className="pointer-events-none absolute inset-0"
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, ease }}
                  >
                    <motion.div
                      className="absolute inset-y-[4%] left-0 w-[33%] rounded-l-2xl"
                      animate={{
                        backgroundColor:
                          active.screen === "hub"
                            ? "transparent"
                            : "var(--scrim)",
                      }}
                      transition={{ duration: 0.45, ease }}
                    />
                    <motion.div
                      className="absolute inset-y-[4%] left-[33%] w-[34%]"
                      animate={{
                        backgroundColor:
                          active.screen === "browse"
                            ? "transparent"
                            : "var(--scrim)",
                      }}
                      transition={{ duration: 0.45, ease }}
                    />
                    <motion.div
                      className="absolute inset-y-[4%] right-0 w-[33%] rounded-r-2xl"
                      animate={{
                        backgroundColor:
                          active.screen === "track"
                            ? "transparent"
                            : "var(--scrim)",
                      }}
                      transition={{ duration: 0.45, ease }}
                    />
                  </motion.div>

                  {/* Smooth travelling spotlight */}
                  <motion.div
                    className="pointer-events-none absolute z-10"
                    animate={{
                      left: `${active.highlight.x}%`,
                      top: `${active.highlight.y}%`,
                    }}
                    transition={
                      reduceMotion ? { duration: 0.01 } : springSpotlight
                    }
                    style={{ x: "-50%", y: "-50%" }}
                  >
                    {!reduceMotion && (
                      <>
                        <motion.span
                          className="absolute left-1/2 top-1/2 h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/35 sm:h-16 sm:w-16"
                          animate={{ scale: [1, 1.55], opacity: [0.4, 0] }}
                          transition={{
                            duration: 2.4,
                            repeat: Infinity,
                            ease: "easeOut",
                          }}
                        />
                        <motion.span
                          className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 sm:h-10 sm:w-10"
                          animate={{ scale: [0.95, 1.2], opacity: [0.35, 0.1] }}
                          transition={{
                            duration: 2.4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: 0.4,
                          }}
                        />
                      </>
                    )}
                    <span className="relative block h-3 w-3 rounded-full border-2 border-foreground bg-primary shadow-glow-primary sm:h-3.5 sm:w-3.5" />
                  </motion.div>

                  {/* Action pills - Pickup · Book a fresh · Place Order */}
                  {screenActions.map((action) => {
                    const isActive = active.screen === action.id;

                    return (
                      <motion.div
                        key={action.id}
                        className="pointer-events-none absolute z-20 -translate-x-1/2"
                        style={{ left: `${action.x}%`, top: `${action.y}%` }}
                        animate={{
                          y: isActive ? -3 : 0,
                          scale: isActive ? 1.06 : 1,
                        }}
                        transition={springSnappy}
                      >
                        <motion.span
                          animate={{
                            borderColor: isActive
                              ? "color-mix(in oklab, var(--foreground) 35%, transparent)"
                              : "color-mix(in oklab, var(--primary) 45%, transparent)",
                            backgroundColor: isActive
                              ? "var(--primary)"
                              : "color-mix(in oklab, var(--card) 92%, transparent)",
                            color: isActive
                              ? "var(--primary-foreground)"
                              : "var(--foreground)",
                            boxShadow: isActive
                              ? "var(--glow-primary), 0 0 0 1px var(--hairline) inset"
                              : "var(--shadow-md), 0 0 0 1px color-mix(in oklab, var(--primary) 22%, transparent) inset",
                          }}
                          transition={{ duration: 0.38, ease }}
                          className="inline-block whitespace-nowrap rounded-full border px-3 py-1.5 text-[10px] font-bold tracking-wide shadow-lg backdrop-blur-sm sm:px-3.5 sm:py-2 sm:text-[11px]"
                        >
                          {action.label}
                        </motion.span>
                      </motion.div>
                    );
                  })}
                </div>

                <p className="relative mt-4 text-center text-xs text-muted-foreground">
                  Mirpur pilot · Real farms on map · Sub-30-minute last mile
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
