"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Target, TrendingDown, TrendingUp } from "lucide-react";
import { useCallback, useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const springSnappy = { type: "spring" as const, stiffness: 380, damping: 32 };

const tiers = [
  {
    id: "tam",
    label: "TAM",
    fullName: "Total Addressable Market",
    value: "$12B",
    desc: "Urban e-commerce grocery total market size",
    insight:
      "Every urban household buying groceries online across Bangladesh's major cities - the full ceiling.",
    inset: 0,
    analystNote: "12B USD · National urban digital grocery spend",
  },
  {
    id: "sam",
    label: "SAM",
    fullName: "Serviceable Addressable Market",
    value: "$2B",
    desc: "Serviceable addressable market",
    insight:
      "Dhaka metro + secondary cities where Farmex rooftop hubs and 30-min delivery are physically viable.",
    inset: 14,
    analystNote: "2B USD · ~17% of TAM · Hyper-local corridor",
  },
  {
    id: "som",
    label: "SOM",
    fullName: "Serviceable Obtainable Market",
    value: "$300M",
    desc: "Serviceable obtainable market",
    insight:
      "Realistic 3-year capture with 50 live hubs, B2C app scale, and farm-shop density in core zones.",
    inset: 26,
    analystNote: "300M USD · ~15% of SAM · Rollout phase",
  },
  {
    id: "target",
    label: "Target",
    fullName: "Farmex Target Share",
    value: "10%",
    desc: "Target market share of SOM",
    insight:
      "$30M revenue at 10% SOM share - defensible via zero cold-chain, 5 km radius, and rooftop cost edge.",
    inset: 30,
    isCenter: true,
    analystNote: "30M USD ARR · 10% of SOM · Year-3 goal",
  },
] as const;

type TierId = (typeof tiers)[number]["id"];

function MarketDiagram({
  activeId,
  reduceMotion,
}: {
  activeId: TierId;
  reduceMotion: boolean;
}) {
  const active = tiers.find((t) => t.id === activeId)!;

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[420px]">
      <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-br from-leaf/5 via-transparent to-data/5" />

      {tiers.map((tier) => {
        const isActive = activeId === tier.id;
        const isDimmed = activeId !== tier.id;

        if ("isCenter" in tier && tier.isCenter) {
          return (
            <motion.div
              key={tier.id}
              className="absolute flex items-center justify-center rounded-full border-2"
              style={{ inset: `${tier.inset}%` }}
              animate={{
                borderColor: isActive
                  ? "rgba(245,200,66,0.9)"
                  : isDimmed
                    ? "rgba(245,200,66,0.15)"
                    : "rgba(245,200,66,0.45)",
                backgroundColor: isActive
                  ? "rgba(245,200,66,0.18)"
                  : isDimmed
                    ? "rgba(245,200,66,0.03)"
                    : "rgba(245,200,66,0.08)",
                boxShadow: isActive
                  ? "0 0 48px rgba(245,200,66,0.35), inset 0 0 24px rgba(245,200,66,0.1)"
                  : "none",
                scale: isActive && !reduceMotion ? 1.04 : 1,
              }}
              transition={{ duration: 0.4, ease }}
            >
              {isActive && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center px-3 text-center"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-data sm:text-[11px]">
                    Target
                  </p>
                  <p className="mt-0.5 font-display text-2xl font-bold leading-none text-solar sm:text-3xl">
                    10%
                  </p>
                </motion.div>
              )}
            </motion.div>
          );
        }

        return (
          <motion.div
            key={tier.id}
            className="absolute rounded-full border-2"
            style={{ inset: `${tier.inset}%` }}
            animate={{
              borderColor: isActive
                ? "rgba(46,204,113,0.85)"
                : isDimmed
                  ? "rgba(46,204,113,0.1)"
                  : "rgba(46,204,113,0.35)",
              boxShadow: isActive
                ? "0 0 36px rgba(46,204,113,0.25), inset 0 0 20px rgba(46,204,113,0.06)"
                : "none",
              scale: isActive && !reduceMotion ? 1.015 : 1,
              opacity: isDimmed ? 0.35 : 1,
            }}
            transition={{ duration: 0.4, ease }}
          />
        );
      })}

      {/* Center label - TAM / SAM / SOM (target label lives inside its circle) */}
      {activeId !== "target" && (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeId}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.3, ease }}
            className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-data">
              {active.label}
            </p>
            <p className="mt-1 font-display text-3xl font-bold text-solar sm:text-4xl">
              {active.value}
            </p>
            <p className="mt-1 max-w-[140px] text-[10px] leading-snug text-fog sm:text-xs">
              {active.fullName}
            </p>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}

export default function MarketSize() {
  const [activeId, setActiveId] = useState<TierId>("tam");
  const reduceMotion = useReducedMotion();
  const active = tiers.find((t) => t.id === activeId)!;

  const activate = useCallback((id: TierId) => setActiveId(id), []);

  return (
    <section id="market" className="section-shell overflow-hidden bg-soil">
      <div className="noise-layer" />
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-20" />
      <div className="pointer-events-none absolute -right-32 top-1/3 h-80 w-80 rounded-full bg-leaf/6 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl">
        <SectionLabel>MARKET SIZE</SectionLabel>
        <h2 className="section-title mt-4 max-w-3xl">
          A $12B Urban Grocery Market. Farmex Targets 10% of SOM.
        </h2>

        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          {/* Tier cards */}
          <div className="order-2 lg:order-1">
            <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-fog/70">
              Hover or tap each tier to explore the funnel
            </p>

            <div className="space-y-3" role="tablist" aria-label="Market size tiers">
              {tiers.map((tier, index) => {
                const isActive = activeId === tier.id;
                const isDimmed = activeId !== tier.id;

                return (
                  <motion.button
                    key={tier.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    initial={reduceMotion ? false : { opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.45, delay: index * 0.08, ease }}
                    onMouseEnter={() => activate(tier.id)}
                    onClick={() => activate(tier.id)}
                    className={cn(
                      "group relative w-full overflow-hidden rounded-2xl border p-4 text-left transition-shadow sm:p-5",
                      isActive
                        ? "border-leaf/45 bg-canopy/55 shadow-[0_0_32px_rgba(46,204,113,0.12)]"
                        : "border-leaf/15 bg-canopy/25 hover:border-leaf/28",
                      isDimmed && "opacity-55 hover:opacity-80",
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="market-active-bar"
                        className="absolute inset-y-3 left-0 w-[3px] rounded-full bg-leaf shadow-[0_0_12px_rgba(46,204,113,0.5)]"
                        transition={springSnappy}
                      />
                    )}

                    <div className="flex items-start justify-between gap-4 pl-2">
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-data">
                          {tier.label}
                        </p>
                        <p
                          className={cn(
                            "mt-1 font-display text-3xl font-bold transition-colors sm:text-4xl",
                            isActive ? "text-solar" : "text-solar/75",
                          )}
                        >
                          {tier.value}
                        </p>
                        <p className="mt-1 text-sm text-fog">{tier.desc}</p>
                      </div>

                      <div
                        className={cn(
                          "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition",
                          isActive
                            ? "border-leaf/40 bg-leaf/15 text-leaf"
                            : "border-leaf/15 bg-soil/50 text-fog/60",
                        )}
                      >
                        {tier.id === "target" ? (
                          <Target className="h-4 w-4" />
                        ) : tier.id === "tam" ? (
                          <TrendingUp className="h-4 w-4" />
                        ) : (
                          <TrendingDown className="h-4 w-4" />
                        )}
                      </div>
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.p
                          initial={{ opacity: 0, height: 0, marginTop: 0 }}
                          animate={{ opacity: 1, height: "auto", marginTop: 12 }}
                          exit={{ opacity: 0, height: 0, marginTop: 0 }}
                          transition={{ duration: 0.28, ease }}
                          className="overflow-hidden pl-2 text-sm leading-relaxed text-fog/90"
                        >
                          {tier.insight}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Diagram + analyst panel */}
          <div className="order-1 flex flex-col items-center lg:order-2">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, ease }}
              className="relative w-full max-w-md rounded-2xl border border-leaf/20 bg-canopy/30 p-6 sm:p-8"
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-grid-overlay opacity-25" />
              <MarketDiagram activeId={activeId} reduceMotion={!!reduceMotion} />
            </motion.div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeId}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease }}
                className="mt-6 w-full max-w-md rounded-xl border border-leaf/20 bg-soil/80 px-5 py-4 backdrop-blur-sm"
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-data">
                  Analyst view · {active.label}
                </p>
                <p className="mt-2 font-display text-lg text-mist">{active.fullName}</p>
                <p className="mt-1 text-sm text-fog">{active.analystNote}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {activeId === "tam" && (
                    <>
                      <span className="rounded-full border border-leaf/25 bg-canopy/50 px-2.5 py-0.5 text-xs text-fog">
                        Urban e-grocery
                      </span>
                      <span className="rounded-full border border-leaf/25 bg-canopy/50 px-2.5 py-0.5 text-xs text-fog">
                        Bangladesh metros
                      </span>
                    </>
                  )}
                  {activeId === "sam" && (
                    <>
                      <span className="rounded-full border border-leaf/25 bg-canopy/50 px-2.5 py-0.5 text-xs text-fog">
                        17% of TAM
                      </span>
                      <span className="rounded-full border border-leaf/25 bg-canopy/50 px-2.5 py-0.5 text-xs text-fog">
                        Rooftop viable
                      </span>
                    </>
                  )}
                  {activeId === "som" && (
                    <>
                      <span className="rounded-full border border-leaf/25 bg-canopy/50 px-2.5 py-0.5 text-xs text-fog">
                        50 hub rollout
                      </span>
                      <span className="rounded-full border border-leaf/25 bg-canopy/50 px-2.5 py-0.5 text-xs text-fog">
                        15% of SAM
                      </span>
                    </>
                  )}
                  {activeId === "target" && (
                    <>
                      <span className="rounded-full border border-solar/30 bg-solar/10 px-2.5 py-0.5 text-xs text-solar">
                        $30M ARR
                      </span>
                      <span className="rounded-full border border-solar/30 bg-solar/10 px-2.5 py-0.5 text-xs text-solar">
                        10% SOM share
                      </span>
                    </>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
