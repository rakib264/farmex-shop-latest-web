"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Play, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

const YOUTUBE_ID = "8782qKuttE0";
const ease = [0.22, 1, 0.36, 1] as const;

const headline = [
  { text: "Navigating The", accent: false },
  { text: "Future Of", accent: false },
  { text: "Urban Farming", accent: true },
];

const stats = [
  { value: "350K+", label: "Idle Dhaka rooftops" },
  { value: "0%", label: "Chemical pesticides" },
  { value: "<30m", label: "Farm-to-door delivery" },
];

function VideoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background/92 p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Farmex brand film"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.35, ease }}
            className="relative w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary btn-md absolute -top-12 right-0 sm:-top-14"
              aria-label="Close video"
            >
              Close
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="overflow-hidden rounded-2xl border border-border shadow-2xl">
              <div className="relative aspect-video w-full bg-card">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1`}
                  title="Farmex - Navigating The Future Of Urban Farming"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function PlayButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="hero-play-btn group absolute inset-0 z-10 flex flex-col items-center justify-center gap-4"
      aria-label="Play Farmex brand film"
    >
      <span className="relative flex h-[4.5rem] w-[4.5rem] items-center justify-center sm:h-20 sm:w-20">
        <span
          className="hero-play-ring absolute inset-0 rounded-full border border-primary/35"
          aria-hidden="true"
        />
        <span
          className="hero-play-ring hero-play-ring--delayed absolute inset-0 rounded-full border border-chart-2/30"
          aria-hidden="true"
        />
        <span className="relative flex h-full w-full items-center justify-center rounded-full bg-primary shadow-glow-primary transition duration-300 group-hover:scale-105 group-hover:shadow-glow-strong">
          <Play
            className="ml-1 h-7 w-7 fill-primary-foreground text-primary-foreground sm:h-8 sm:w-8"
            aria-hidden="true"
          />
        </span>
      </span>
      <span className="rounded-full border border-border bg-card/80 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.28em] text-foreground backdrop-blur-sm transition-colors group-hover:border-primary/40 group-hover:text-primary">
        Watch our story
      </span>
    </button>
  );
}

export default function Hero() {
  const [videoOpen, setVideoOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const closeVideo = useCallback(() => setVideoOpen(false), []);
  const openVideo = useCallback(() => setVideoOpen(true), []);

  return (
    <>
      <section
        id="home"
        className="relative flex min-h-[100dvh] flex-col justify-center overflow-hidden bg-background px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-12"
      >
        <Image
          src="/images/pitch/dhaka-rooftops.png"
          alt=""
          fill
          priority
          className="object-cover object-center opacity-[0.22]"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background/92 to-card/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_40%,color-mix(in_oklab,var(--primary)_10%,transparent),transparent_58%)]" />
        <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-70" />
        <div className="noise-layer" />

        <div className="relative mx-auto w-full max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 xl:gap-16">
            <div className="order-2 lg:order-1">
              

              <motion.div
                initial="hidden"
                animate="visible"
                variants={{
                  visible: {
                    transition: { staggerChildren: reduceMotion ? 0 : 0.12 },
                  },
                }}
                className="space-y-1 sm:space-y-2"
              >
                {headline.map((line) => (
                  <motion.h1
                    key={line.text}
                    variants={{
                      hidden: { y: reduceMotion ? 0 : 40, opacity: 0 },
                      visible: { y: 0, opacity: 1 },
                    }}
                    transition={{ duration: 0.7, ease }}
                    className={`font-display text-[clamp(2.5rem,8vw,5.25rem)] font-semibold leading-[0.95] tracking-tight ${
                      line.accent
                        ? "bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent"
                        : "text-foreground"
                    }`}
                  >
                    {line.text}
                  </motion.h1>
                ))}
              </motion.div>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35, ease }}
                className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:mt-7 sm:text-lg"
              >
                Bangladesh&apos;s first hyper-local, data-driven urban
                agriculture platform - turning idle rooftops into chemical-free
                farms and connecting them to your doorstep.
              </motion.p>

              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45, ease }}
                className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9"
              >
                <Link
                  href="#solution"
                  className="btn btn-primary btn-lg"
                >
                  Explore the Vision
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={openVideo}
                  className="btn btn-secondary btn-lg"
                >
                  <Play
                    className="h-4 w-4 fill-primary text-primary"
                    aria-hidden="true"
                  />
                  Watch Film
                </button>
              </motion.div>
            </div>

            <motion.div
              initial={
                reduceMotion ? false : { opacity: 0, scale: 0.96, y: 24 }
              }
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease }}
              className="order-1 lg:order-2"
            >
              <div className="hero-video-frame relative mx-auto w-full max-w-xl lg:max-w-none">
                

                <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                  <div className="hairline-top z-[1]" />

                  <div className="relative aspect-[16/10] w-full sm:aspect-video">
                    <Image
                      src="/images/pitch/farm-rooftop-vertical.jpg"
                      alt="Farmex live rooftop vertical farm in Dhaka"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 540px"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-card/80 to-transparent" />
                    <PlayButton onClick={openVideo} />
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-border bg-card px-4 py-3 sm:px-5">
                    <div>
                      <p className="eyebrow tracking-[0.22em]">
                        Brand Film
                      </p>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        Live rooftop systems · Dhaka
                      </p>
                    </div>
                    <span className="chip-primary tracking-wider">
                      2 min
                    </span>
                  </div>
                </div>

                
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55, ease }}
            className="mt-14 grid gap-4 border-t border-border pt-8 sm:mt-16 sm:grid-cols-3 sm:gap-6"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-baseline gap-3 sm:flex-col sm:items-start sm:gap-1"
              >
                <span className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {stat.value}
                </span>
                <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground sm:text-[11px] sm:tracking-[0.2em]">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="eyebrow tracking-[0.3em]">
              Scroll
            </span>
            <span className="hero-scroll-line h-10 w-px bg-gradient-to-b from-primary/70 to-transparent" />
          </div>
        </motion.div>
      </section>

      <VideoModal open={videoOpen} onClose={closeVideo} />
    </>
  );
}
