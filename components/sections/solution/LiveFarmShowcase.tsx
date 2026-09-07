"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MapPin, Radio } from "lucide-react";

const shots = [
  {
    src: "/images/pitch/cucumber-close.jpg",
    alt: "Fresh cucumber harvest at Farmex Dhanmondi rooftop farm",
    title: "Chemical-Free Cucumbers",
  },
  {
    src: "/images/pitch/farm-rooftop-vertical.jpg",
    alt: "Vertical NFT hydroponics linked to RAS at Dhanmondi",
    title: "RAS-Linked Vertical Arrays",
  },
];

export default function LiveFarmShowcase() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex h-full min-w-0 flex-col md:w-full">
      <div className="surface mb-4 flex min-h-[52px] flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            {!reduceMotion && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-50" />
            )}
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
          </span>
          <div>
            <p className="eyebrow tracking-[0.25em]">
              Live operational farm
            </p>
            <p className="font-display text-lg text-foreground">Dhanmondi, Dhaka</p>
          </div>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border bg-muted p-3 sm:p-4">
        <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-70" />

        <div className="relative grid min-h-[280px] flex-1 grid-rows-2 gap-3 sm:min-h-[320px] md:min-h-0">
          {shots.map((shot, index) => (
            <motion.article
              key={shot.src}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.45,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative min-h-[130px] overflow-hidden rounded-xl border border-border bg-muted sm:min-h-[150px]"
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-card via-card/85 to-transparent" />
              
              <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-border bg-card/90 px-2 py-0.5 shadow-xs backdrop-blur-md sm:left-4 sm:top-4 sm:px-2.5 sm:py-1">
                <Radio className="h-3 w-3 text-primary" />
                <span className="font-mono text-[9px] font-medium uppercase tracking-wider text-primary sm:text-[10px]">
                  Live feed
                </span>
              </div>

              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                <p className="font-display text-base leading-tight text-foreground sm:text-lg lg:text-xl">
                  {shot.title}
                </p>
                <p className="mt-1 hidden items-center gap-1 text-[10px] text-primary opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:inline-flex">
                  <MapPin className="h-3 w-3" />
                  Farmex · Dhanmondi rooftop
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="relative mt-3 shrink-0 text-center text-[11px] leading-snug text-muted-foreground sm:text-xs">
          Real production site - same systems scaled across 350,000 idle Dhaka
          rooftops
        </p>
      </div>
    </div>
  );
}
