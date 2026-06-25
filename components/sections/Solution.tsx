"use client";

import { motion } from "framer-motion";
import { Brain, Droplets, Store } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import FarmSystemMap from "@/components/sections/solution/FarmSystemMap";
import LiveFarmShowcase from "@/components/sections/solution/LiveFarmShowcase";
import { cn } from "@/lib/utils";

const pillars = [
  {
    title: "Data Grows the Crop",
    copy: "IoT + ML optimize every nutrient, every drop, waste cut by 40%.",
    icon: Brain,
    accent: "from-data/20 to-transparent",
  },
  {
    title: "Rooftop to Plate",
    copy: "RAS & aquaponics. 90% less water. 100% traceable.",
    icon: Droplets,
    accent: "from-leaf/20 to-transparent",
  },
  {
    title: "Cut the Middleman",
    copy: "Farm shops 200m from your door, 30% cheaper, 100% fresh.",
    icon: Store,
    accent: "from-solar/15 to-transparent",
  },
];

export default function Solution() {
  return (
    <section id="solution" className="section-shell bg-soil">
      <div className="noise-layer" />
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-30" />

      <div className="relative mx-auto w-full max-w-7xl">
        <SectionLabel>SOLUTION</SectionLabel>
        <h2 className="section-title mt-4">The City Is the New Farmland</h2>
        <p className="section-copy mt-4">
          350,000 idle rooftops. Zero pesticides. 10× more yield per sq. ft.
        </p>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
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
                className="group relative overflow-hidden rounded-2xl border border-leaf/20 bg-canopy/40 p-6 transition-shadow hover:border-leaf/35 hover:shadow-[0_0_40px_rgba(46,204,113,0.12)]"
              >
                <div
                  className={cn(
                    "pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br blur-2xl transition-opacity group-hover:opacity-100 opacity-60",
                    pillar.accent,
                  )}
                />
                <div className="relative">
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-leaf/25 bg-leaf/10 text-leaf">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </div>
                  <h3 className="font-display text-2xl text-mist">{pillar.title}</h3>
                  <p className="mt-3 text-fog">{pillar.copy}</p>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-[3fr_2fr] md:items-stretch md:gap-8">
          <FarmSystemMap />
          <LiveFarmShowcase />
        </div>
      </div>
    </section>
  );
}
