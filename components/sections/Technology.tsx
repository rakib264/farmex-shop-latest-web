"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";

const ease = [0.22, 1, 0.36, 1] as const;
const springSoft = {
  type: "spring" as const,
  stiffness: 260,
  damping: 30,
  mass: 1,
};

const technologies = [
  {
    name: "Aquaponics",
    image: "/images/pitch/aquaponics.png",
    alt: "Rooftop aquaponics - NFT towers linked to circular fish tanks in Dhaka",
    objectPosition: "55% 45%",
  },
  {
    name: "RAS Technology",
    image: "/images/pitch/ras.png",
    alt: "Recirculating aquaculture circular fish tanks on a Dhaka rooftop",
    objectPosition: "88% 72%",
  },
  {
    name: "Vertical Farming",
    image: "/images/pitch/robotic-vertical.jpg",
    alt: "Automated vertical farming towers on rooftop",
  },
  {
    name: "LED Grow Lights",
    image: "/images/pitch/led-farm.jpg",
    alt: "LED grow lights illuminating indoor crops",
  },
  {
    name: "AI Disease Detection",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=240&h=240&fit=crop&q=80",
    alt: "Smart agriculture crop health monitoring",
  },
  {
    name: "Smart Monitoring",
    image: "/images/pitch/greenhouse-iot.png",
    alt: "IoT sensors monitoring greenhouse climate",
  },
];

function TechBadge({
  tech,
  index,
  reduceMotion,
}: {
  tech: (typeof technologies)[number];
  index: number;
  reduceMotion: boolean;
}) {
  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, x: 52, y: 44 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        ...springSoft,
        delay: reduceMotion ? 0 : 0.12 + index * 0.11,
      }}
      whileHover={reduceMotion ? {} : { y: -3, scale: 1.02 }}
      className="group flex items-center gap-3 rounded-full border border-leaf/30 bg-gradient-to-r from-moss via-canopy to-moss/90 p-1.5 pr-4 shadow-[0_4px_24px_rgba(0,0,0,0.25)] sm:gap-3.5 sm:pr-5"
    >
      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border-2 border-mist/25 shadow-inner sm:h-12 sm:w-12">
        <Image
          src={tech.image}
          alt={tech.alt}
          fill
          sizes="48px"
          className="object-cover transition duration-500 group-hover:scale-110"
          style={
            "objectPosition" in tech && tech.objectPosition
              ? { objectPosition: tech.objectPosition }
              : undefined
          }
        />
      </div>
      <span className="font-display text-sm font-medium text-mist sm:text-base">
        {tech.name}
      </span>
    </motion.article>
  );
}

export default function Technology() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="technology"
      className="section-shell overflow-hidden bg-canopy"
    >
      <div className="noise-layer" />
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-20" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-leaf/8 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-data/8 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl">
        <SectionLabel>Technology</SectionLabel>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          {/* Collage - farm-tech.png */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -48 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, ease }}
            className="relative mx-auto w-full max-w-lg lg:max-w-none"
          >
            <div className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-leaf/20 via-data/10 to-transparent blur-2xl" />

            {/* Pitch-inspired gradient frame */}
            <div className="relative rounded-[1.75rem] bg-gradient-to-br from-leaf via-data/80 to-moss p-[3px] shadow-[0_0_60px_rgba(46,204,113,0.15)] sm:rounded-[2rem] sm:p-1">
              <div className="overflow-hidden rounded-[1.6rem] bg-soil sm:rounded-[1.85rem]">
                <Image
                  src="/images/pitch/farm-tech.png"
                  alt="Farmex rooftop farm collage - vertical towers, aquaponics tanks, and fresh produce in Dhanmondi"
                  width={900}
                  height={900}
                  sizes="(max-width: 1024px) 90vw, 45vw"
                  className="h-auto w-full"
                  priority={false}
                />
              </div>
            </div>

            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.4, ease }}
              className="absolute -bottom-3 -right-2 rounded-full border border-leaf/30 bg-soil/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-data backdrop-blur-sm sm:-bottom-4 sm:-right-4 sm:text-xs"
            >
              Dhanmondi · Live site
            </motion.span>
          </motion.div>

          {/* Tech stack + copy */}
          <div className="flex flex-col gap-8 lg:gap-10">
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
              {technologies.map((tech, index) => (
                <TechBadge
                  key={tech.name}
                  tech={tech}
                  index={index}
                  reduceMotion={!!reduceMotion}
                />
              ))}
            </div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 64 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: reduceMotion ? 0 : 0.55,
                ease,
              }}
              className="relative flex gap-4 sm:gap-5 lg:mt-auto"
            >
              <motion.div
                initial={reduceMotion ? false : { scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: reduceMotion ? 0 : 0.65,
                  ease,
                }}
                className="w-1.5 origin-top shrink-0 rounded-full bg-gradient-to-b from-data via-leaf to-leaf/40 shadow-[0_0_16px_rgba(0,255,179,0.35)]"
                aria-hidden
              />

              <div className="min-w-0">
                <h2 className="font-display text-2xl font-semibold leading-tight text-mist sm:text-3xl lg:text-4xl">
                  1 Farm. 6 Tech. 30 Families. Zero Carbon.
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-fog sm:text-lg">
                  Our first live rooftop farm in Dhanmondi - solar powered,
                  employing 3, and feeding a neighborhood.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["Solar powered", "3 jobs created", "30 families fed"].map(
                    (stat, i) => (
                      <motion.span
                        key={stat}
                        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{
                          delay: reduceMotion ? 0 : 0.75 + i * 0.08,
                          ease,
                        }}
                        className="rounded-full border border-leaf/25 bg-soil/60 px-3 py-1 text-xs text-fog"
                      >
                        {stat}
                      </motion.span>
                    ),
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
