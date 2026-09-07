"use client";

import { motion } from "framer-motion";
import { Brain, Droplets, Store } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import FarmSystemMap from "@/components/sections/solution/FarmSystemMap";
import LiveFarmShowcase from "@/components/sections/solution/LiveFarmShowcase";

const pillars = [
  {
    title: "Data Grows the Crop",
    copy: "IoT + ML optimize every nutrient, every drop, waste cut by 40%.",
    icon: Brain,
  },
  {
    title: "Rooftop to Plate",
    copy: "RAS & aquaponics. 90% less water. 100% traceable.",
    icon: Droplets,
  },
  {
    title: "Cut the Middleman",
    copy: "Farm shops 200m from your door, 30% cheaper, 100% fresh.",
    icon: Store,
  },
];

export default function Solution() {
  return (
    <section id="solution" className="section-shell bg-background">
      <div className="noise-layer" />
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-70" />

      <div className="relative mx-auto w-full max-w-7xl">
        <SectionLabel>SOLUTION</SectionLabel>
        <h2 className="section-title mt-4">The City Is the New Farmland</h2>
        <p className="section-copy mt-4">
          350,000 idle rooftops. Zero pesticides. 10× more yield per sq. ft.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-3 lg:gap-5">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -3 }}
                className="surface-interactive group relative overflow-hidden p-6"
              >
                <div className="relative">
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-primary/25 bg-primary/10 text-primary transition-colors duration-300 group-hover:border-primary/45 group-hover:bg-primary/15">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground sm:text-2xl">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">{pillar.copy}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-[3fr_2fr] md:items-stretch md:gap-8">
          <FarmSystemMap />
          <LiveFarmShowcase />
        </div>
      </div>
    </section>
  );
}
