"use client";

import Image from "next/image";
import { motion, AnimatePresence, useInView, useReducedMotion } from "framer-motion";
import { Sprout, Users, Wifi } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import SectionLabel from "@/components/ui/SectionLabel";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { cn } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1] as const;
const NEON = "#00ff88";

type Farmer = {
  id: string;
  name: string;
  age: number;
  city: string;
  district: string;
  role: string;
  story: string;
  x: number;
  y: number;
  accent: string;
  avatar: string;
  hub?: true;
};

const farmers: Farmer[] = [
  {
    id: "ali",
    name: "Ali",
    age: 22,
    city: "Narayanganj",
    district: "Dhaka Division",
    role: "Farmer's son · 3rd generation",
    story:
      "Ali grew up on his father's plot. With Farmex IoT hubs and rooftop training, he's turning a family legacy into a digital agri career.",
    x: 52,
    y: 41,
    hub: true,
    accent: "from-[#00ff88]/30 to-leaf/20",
    avatar: "/images/pitch/ali.png",
  },
  {
    id: "riya",
    name: "Riya",
    age: 19,
    city: "Sylhet",
    district: "Sylhet Division",
    role: "Youth agri-lead · NGO partner",
    story:
      "Riya connects tea-region youth to vertical farming modules - proof that smart farms belong in every district.",
    x: 73,
    y: 23,
    accent: "from-data/30 to-[#00ff88]/20",
    avatar: "/images/pitch/riya.png",
  },
  {
    id: "karim",
    name: "Karim",
    age: 24,
    city: "Chittagong",
    district: "Chittagong Division",
    role: "RAS technician · Port city hub",
    story:
      "Karim runs aquaponics on coastal rooftops, supplying fresh fish and greens to neighborhoods within 5 km.",
    x: 80,
    y: 49,
    accent: "from-solar/25 to-[#00ff88]/15",
    avatar: "/images/pitch/karim.png",
  },
  {
    id: "nadia",
    name: "Nadia",
    age: 21,
    city: "Khulna",
    district: "Khulna Division",
    role: "Farm shop operator · Delta zone",
    story:
      "Nadia's hub serves 30 families from a single rooftop - farm to door in under 30 minutes, zero cold chain.",
    x: 35,
    y: 57,
    accent: "from-leaf/25 to-moss/40",
    avatar: "/images/pitch/nadia.png",
  },
  {
    id: "shahid",
    name: "Shahid",
    age: 23,
    city: "Rajshahi",
    district: "Rajshahi Division",
    role: "LED grow specialist · North belt",
    story:
      "Shahid upgraded his father's seasonal crops to year-round LED tunnels - 10× yield on the same footprint.",
    x: 27,
    y: 31,
    accent: "from-data/20 to-solar/20",
    avatar: "/images/pitch/shahid.png",
  },
  {
    id: "mira",
    name: "Mira",
    age: 20,
    city: "Rangpur",
    district: "Rangpur Division",
    role: "Digital farm intern · Youth network",
    story:
      "Mira mentors school-leavers into agri-tech apprenticeships - keeping the next generation on the land.",
    x: 36,
    y: 17,
    accent: "from-[#00ff88]/20 to-data/20",
    avatar: "/images/pitch/mira.png",
  },
];

const networkLinks = [
  { from: 0, to: 1 },
  { from: 1, to: 2 },
  { from: 2, to: 3 },
  { from: 3, to: 4 },
  { from: 4, to: 5 },
  { from: 5, to: 0 },
  { from: 0, to: 3 },
];

/** Smooth cubic bezier between two map coordinates */
function cubicPath(
  from: { x: number; y: number },
  to: { x: number; y: number },
  bend = 0.2,
) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const c1x = from.x + dx * 0.3 + dy * bend;
  const c1y = from.y + dy * 0.3 - dx * bend;
  const c2x = from.x + dx * 0.7 - dy * bend * 0.6;
  const c2y = from.y + dy * 0.7 + dx * bend * 0.6;
  return `M ${from.x} ${from.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${to.x} ${to.y}`;
}

const stats = [
  { icon: Users, value: 1, suffix: "M+", label: "Young Alis ready to lead" },
  { icon: Sprout, value: 64, suffix: "", label: "Districts · one network" },
  { icon: Wifi, value: 350, suffix: "K", label: "Rooftop empowerment hubs" },
];

function FarmerAvatar({
  farmer,
  size = "md",
  className,
}: {
  farmer: Farmer;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dim = size === "sm" ? 40 : size === "lg" ? 56 : 48;
  return (
    <div
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full border-2 border-[#00ff88]/50 shadow-[0_0_16px_rgba(0,255,136,0.2)]",
        farmer.hub && "border-solar/70 ring-2 ring-solar/30",
        className,
      )}
      style={{ width: dim, height: dim }}
    >
      <Image
        src={farmer.avatar}
        alt={`${farmer.name} - young farmer at Farmex hub, ${farmer.city}`}
        width={150}
        height={150}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

function NetworkMap({
  activeIndex,
  hoveredIndex,
  onHover,
  onSelect,
  reduceMotion,
  mapReady,
}: {
  activeIndex: number;
  hoveredIndex: number | null;
  onHover: (index: number | null) => void;
  onSelect: (index: number) => void;
  reduceMotion: boolean;
  mapReady: boolean;
}) {
  const focusIndex = hoveredIndex ?? activeIndex;

  return (
    <div className="relative mx-auto aspect-[4/5] w-full max-w-md sm:max-w-lg lg:max-w-none lg:aspect-[5/6]">
      <div
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background:
            "radial-gradient(ellipse 70% 65% at 50% 48%, rgba(0,255,136,0.14) 0%, transparent 68%)",
        }}
      />

      <Image
        src="/images/pitch/bd-map.png"
        alt="Bangladesh - Farmex young farmer empowerment network"
        fill
        sizes="(max-width: 1024px) 90vw, 50vw"
        className="object-contain opacity-70 mix-blend-lighten"
        priority={false}
      />

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden
      >
        <defs>
          <linearGradient id="impact-line" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={NEON} stopOpacity="0.85" />
            <stop offset="100%" stopColor="#2ECC71" stopOpacity="0.55" />
          </linearGradient>
          <filter id="impact-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {networkLinks.map((link, i) => {
          const from = farmers[link.from];
          const to = farmers[link.to];
          const d = cubicPath(from, to, 0.18 + (i % 3) * 0.04);

          return (
            <g key={`link-${i}`}>
              <motion.path
                d={d}
                fill="none"
                stroke="url(#impact-line)"
                strokeWidth="0.28"
                strokeLinecap="round"
                filter="url(#impact-glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: mapReady ? 1 : 0,
                  opacity: mapReady ? 0.55 : 0,
                }}
                transition={
                  reduceMotion
                    ? { duration: 0.01 }
                    : { duration: 0.9, ease, delay: i * 0.08 }
                }
              />
              {mapReady && !reduceMotion && (
                <path
                  d={d}
                  fill="none"
                  stroke={NEON}
                  strokeWidth="0.55"
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray="6 94"
                  className="impact-path-pulse"
                  style={{ animationDelay: `${i * 0.45}s` }}
                  opacity={0.9}
                />
              )}
            </g>
          );
        })}
      </svg>

      {farmers.map((farmer, i) => {
        const isActive = activeIndex === i;
        const isHovered = hoveredIndex === i;
        const isFocus = focusIndex === i;
        const showTooltip = isHovered || (isActive && hoveredIndex === null);

        return (
          <motion.button
            key={farmer.id}
            type="button"
            aria-label={`${farmer.name}, ${farmer.district}`}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00ff88]"
            style={{ left: `${farmer.x}%`, top: `${farmer.y}%` }}
            onMouseEnter={() => onHover(i)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(i)}
            onBlur={() => onHover(null)}
            onClick={() => onSelect(i)}
            animate={{
              scale: isHovered ? 1.18 : isActive ? 1.1 : 1,
            }}
            transition={{ duration: 0.28, ease }}
          >
            {isFocus && !reduceMotion && (
              <span
                className="impact-node-ring absolute -inset-1.5 rounded-full border border-[#00ff88]/50"
                aria-hidden
              />
            )}

            <FarmerAvatar
              farmer={farmer}
              size="sm"
              className={cn(
                "transition-shadow duration-300",
                isActive && "shadow-[0_0_24px_rgba(0,255,136,0.55)]",
                isHovered && "border-[#00ff88] shadow-[0_0_28px_rgba(0,255,136,0.65)]",
              )}
            />

            <AnimatePresence>
              {showTooltip && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.94 }}
                  transition={{ duration: 0.22, ease }}
                  className="pointer-events-none absolute left-1/2 top-[calc(100%+8px)] z-30 w-max max-w-[160px] -translate-x-1/2 rounded-lg border border-[#00ff88]/35 bg-[#0a2e1a]/95 px-2.5 py-2 text-left shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-md"
                >
                  <p className="font-display text-xs font-semibold text-mist">{farmer.name}</p>
                  <p className="mt-0.5 text-[10px] text-[#00ff88]">{farmer.district}</p>
                  <p className="mt-1 text-[10px] leading-snug text-fog">{farmer.role}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}

      <div className="pointer-events-none absolute left-3 top-3 rounded-full border border-solar/35 bg-[#0a2e1a]/85 px-2.5 py-1 backdrop-blur-sm sm:left-4 sm:top-4">
        <span className="font-mono text-[9px] uppercase tracking-wider text-solar sm:text-[10px]">
          Empowerment hub
        </span>
      </div>
    </div>
  );
}

export default function Impact() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(mapRef, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();
  const activeFarmer = farmers[activeIndex];

  const selectFarmer = useCallback((index: number) => {
    setActiveIndex(index);
    setUserPaused(true);
  }, []);

  useEffect(() => {
    if (isInView) {
      const t = setTimeout(() => setMapReady(true), reduceMotion ? 0 : 200);
      return () => clearTimeout(t);
    }
  }, [isInView, reduceMotion]);

  useEffect(() => {
    if (reduceMotion || !isInView || userPaused) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % farmers.length);
    }, 3200);

    return () => clearInterval(timer);
  }, [reduceMotion, isInView, userPaused]);

  return (
    <section
      id="impact"
      className="section-shell overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0a2e1a 0%, #071a0f 55%, #0a2e1a 100%)" }}
    >
      <div className="noise-layer" />
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-10" />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(0,255,136,0.08) 0%, transparent 70%)" }}
      />

      <div className="relative mx-auto w-full max-w-7xl">
        <SectionLabel>BIG IMPACT</SectionLabel>

        <div className="mt-4 grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <h2 className="section-title">Young Hands. Smart Farms. Big Impact.</h2>
            <p className="mt-5 text-base leading-relaxed text-fog sm:text-lg">
              Millions of young <span className="font-semibold text-mist">Alis</span> across
              Bangladesh are ready - they just need tools, training, and community. Farmex connects
              them hub by hub, transforming a family legacy into a thriving digital agriculture
              career.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {stats.map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.label}
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, duration: 0.45, ease }}
                    className="rounded-xl border border-[#00ff88]/20 bg-[#0a2e1a]/80 p-4"
                  >
                    <Icon className="h-4 w-4 text-[#00ff88]" strokeWidth={2.2} />
                    <p className="mt-2 font-display text-2xl font-bold text-solar">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} duration={1.8} />
                    </p>
                    <p className="mt-0.5 text-xs text-fog">{stat.label}</p>
                  </motion.div>
                );
              })}
            </div>

            <div className="relative mt-8 min-h-[180px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFarmer.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.38, ease }}
                  className="absolute inset-0 overflow-hidden rounded-2xl border border-[#00ff88]/25 bg-[#0a2e1a]/90 p-5 sm:p-6"
                >
                  <div
                    className={cn(
                      "pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br opacity-50 blur-2xl",
                      activeFarmer.accent,
                    )}
                  />
                  <div className="relative flex items-start gap-4">
                    <FarmerAvatar farmer={activeFarmer} size="lg" />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl text-mist">{activeFarmer.name}</h3>
                        <span className="rounded-full bg-[#00ff88]/10 px-2 py-0.5 text-xs text-[#00ff88]">
                          {activeFarmer.age} · {activeFarmer.city}
                        </span>
                        {activeFarmer.hub && (
                          <span className="rounded-full border border-solar/30 bg-solar/10 px-2 py-0.5 text-xs text-solar">
                            Hub founder
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-[#00ff88]/80">
                        {activeFarmer.role}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-fog">{activeFarmer.story}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {farmers.map((farmer, i) => (
                <button
                  key={farmer.id}
                  type="button"
                  onClick={() => selectFarmer(i)}
                  className={cn(
                    "flex items-center gap-2 rounded-full border px-2 py-1 pr-3 text-xs font-medium transition",
                    activeIndex === i
                      ? "border-[#00ff88]/55 bg-[#00ff88]/12 text-mist shadow-[0_0_20px_rgba(0,255,136,0.15)]"
                      : "border-[#00ff88]/15 bg-[#0a2e1a]/60 text-fog hover:border-[#00ff88]/35",
                  )}
                >
                  <span className="relative h-6 w-6 overflow-hidden rounded-full border border-[#00ff88]/40">
                    <Image
                      src={farmer.avatar}
                      alt=""
                      width={24}
                      height={24}
                      className="h-full w-full object-cover"
                    />
                  </span>
                  {farmer.name}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            ref={mapRef}
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease }}
            className="relative overflow-hidden rounded-2xl border border-[#00ff88]/20 p-4 sm:p-6 lg:p-8"
            style={{ background: "rgba(10, 46, 26, 0.75)" }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-30"
              style={{
                background:
                  "radial-gradient(ellipse 80% 70% at 50% 45%, rgba(0,255,136,0.18) 0%, transparent 65%)",
              }}
            />
            <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-15" />

            <div className="relative mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#00ff88]">
                  National youth network
                </p>
                <p className="mt-0.5 text-sm text-fog">Connecting farmers · Building hubs</p>
              </div>
              <span className="rounded-full border border-[#00ff88]/25 bg-[#0a2e1a]/80 px-2.5 py-1 font-mono text-[10px] text-[#00ff88]">
                {farmers.length}/{farmers.length} linked
              </span>
            </div>

            <NetworkMap
              activeIndex={activeIndex}
              hoveredIndex={hoveredIndex}
              onHover={setHoveredIndex}
              onSelect={selectFarmer}
              reduceMotion={!!reduceMotion}
              mapReady={mapReady}
            />

            <p className="relative mt-4 text-center text-xs text-fog/60">
              Conventional agriculture → digital farms · One connected Bangladesh
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
