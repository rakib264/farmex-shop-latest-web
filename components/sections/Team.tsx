"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

const founders = [
  {
    name: "MD Rakib Hossain",
    role: "Co-founder & CEO",
    tagline:
      "Architecting Farmex's hyper-local farming network and precision-ag tech stack.",
    image: "/images/pitch/rakib.png",
    accent: "from-primary/20 to-transparent",
  },
  {
    name: "Kamrul Hasan Siam",
    role: "Co-founder & CMO",
    tagline:
      "Driving brand, community growth, and the farm-to-door movement across Bangladesh.",
    image: "/images/pitch/siam.png",
    accent: "from-chart-2/20 to-transparent",
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function Team() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="team" className="section-shell overflow-hidden bg-background">
      <div className="noise-layer" />
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-70" />
      
      <div className="relative mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <SectionLabel>OUR TEAM</SectionLabel>
          <h2 className="section-title mt-4">
            We&apos;re a Team of Founders and Tech Innovators
          </h2>
          <p className="section-copy mt-4">
            Two founders united by a mission to turn idle rooftops into
            thriving, chemical-free food systems - and build the platform that
            connects them to every doorstep.
          </p>
        </div>

        <div className="mt-10 grid gap-6 sm:mt-12 lg:grid-cols-2 lg:gap-8">
          {founders.map((founder, index) => (
            <motion.article
              key={founder.name}
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.65, delay: index * 0.12, ease }}
              className={cn(
                "team-founder-card surface-interactive group relative overflow-hidden",
                index === 1 && "lg:mt-10",
              )}
            >
              <div className="hairline-top" />

              <div
                className={cn(
                  "grid min-w-0 grid-cols-1 sm:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]",
                  index === 1 &&
                    "sm:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]",
                )}
              >
                <div
                  className={cn(
                    "relative aspect-square min-h-[240px] w-full overflow-hidden sm:min-h-0",
                    index === 1 && "sm:order-2",
                  )}
                >
                  <div className="absolute inset-3 overflow-hidden rounded-xl border border-border bg-muted sm:inset-4">
                    <Image
                      src={founder.image}
                      alt={founder.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 420px"
                      className="object-contain object-bottom p-2 transition duration-500 group-hover:scale-[1.03] sm:p-3"
                    />
                  </div>
                  <div className="eyebrow pointer-events-none absolute bottom-5 left-5 tracking-[0.3em] sm:bottom-6 sm:left-6">
                    0{index + 1}
                  </div>
                </div>

                <div
                  className={cn(
                    "flex min-w-0 flex-col justify-center p-6 sm:p-7 lg:p-8",
                    index === 1 && "sm:order-1 sm:text-right sm:items-end",
                  )}
                >
                  <span className="chip-primary">
                    Founder
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-foreground sm:text-[1.65rem] lg:text-3xl">
                    {founder.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium uppercase tracking-[0.18em] text-primary">
                    {founder.role}
                  </p>
                  <p
                    className={cn(
                      "mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground",
                      index === 1 && "sm:ml-auto",
                    )}
                  >
                    {founder.tagline}
                  </p>
                  <div
                    className={cn(
                      "mt-6 h-px w-12 bg-gradient-to-r from-primary/70 to-transparent",
                      index === 1 && "sm:ml-auto sm:bg-gradient-to-l",
                    )}
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
