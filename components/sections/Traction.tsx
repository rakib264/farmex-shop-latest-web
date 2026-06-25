"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import SectionLabel from "@/components/ui/SectionLabel";

const COUNT_DURATION = 1800;
const STAGGER_MS = 140;

const ICON_STROKE = {
  fill: "none" as const,
  stroke: "#4ade80",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

type StatIconType =
  | "farmers"
  | "customers"
  | "categories"
  | "satisfaction"
  | "farms"
  | "community";

function StatIcon({ type, hero = false }: { type: StatIconType; hero?: boolean }) {
  return (
    <div
      className={`traction-stat-icon-badge${hero ? " traction-stat-icon-badge--hero" : ""}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" {...ICON_STROKE}>
        {type === "farmers" && (
          <>
            <circle cx="10" cy="8" r="2.25" />
            <path d="M10 10.25V16.5" />
            <path d="M7.5 13h5" />
            <path d="M8.25 16.5v2.75M11.75 16.5v2.75" />
            <path d="M17.5 6.5v4.75" />
            <path d="M17.5 6.5c-1 1.5-2.25 2.35-3.75 2.75" />
            <path d="M16.25 8.75c.65-.55 1.25-1.35 1.25-2.25" />
          </>
        )}
        {type === "customers" && (
          <>
            <path d="M7 10.5h10l-1 7.5H8L7 10.5z" />
            <path d="M9 10.5V8.75a3 3 0 0 1 6 0V10.5" />
            <path d="M9.5 13.5h5" />
          </>
        )}
        {type === "categories" && (
          <>
            <path d="M4.5 13.5c0-2.75 2-4.75 4.25-5 1.4-.15 2.75.35 3.65 1.25" />
            <path d="M12.2 9.75 15.5 8v8l-3.3-1.75" />
            <circle cx="7.75" cy="12.75" r="0.65" />
            <path d="M17.25 8c1.15.75 1.85 2.1 1.85 3.75" />
            <path d="M19.1 8v3.75" />
            <path d="M18.1 9.85c.75-.35 1.35-.95 1.5-1.75" />
          </>
        )}
        {type === "satisfaction" && (
          <path d="M12 4.5l1.6 3.24 3.58.52-2.59 2.52.61 3.56L12 13.35l-3.2 1.68.61-3.56-2.59-2.52 3.58-.52L12 4.5z" />
        )}
        {type === "farms" && (
          <>
            <path d="M5 18V11l7-5.5L19 11v7" />
            <path d="M5 18h14" />
            <path d="M9 18v-4.5M12 18v-4.5M15 18v-4.5" />
            <path d="M5 11h14" />
          </>
        )}
        {type === "community" && (
          <>
            <circle cx="7" cy="9" r="1.75" />
            <circle cx="17" cy="9" r="1.75" />
            <circle cx="12" cy="17.5" r="1.75" />
            <path d="M8.5 10.25 10.75 15.75M15.5 10.25 13.25 15.75M8.75 9h6.5" />
          </>
        )}
      </svg>
    </div>
  );
}

function easeOutCubic(t: number) {
  return 1 - (1 - t) ** 3;
}

function useSectionVisible(threshold = 0.22) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function useCountUp(value: number, visible: boolean, delayMs: number) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!visible) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCurrent(value);
      return;
    }

    let raf = 0;
    let timeout = 0;

    timeout = window.setTimeout(() => {
      const start = performance.now();

      const tick = (now: number) => {
        const elapsed = now - start;
        const t = Math.min(elapsed / COUNT_DURATION, 1);
        setCurrent(Math.round(easeOutCubic(t) * value));
        if (t < 1) raf = requestAnimationFrame(tick);
      };

      raf = requestAnimationFrame(tick);
    }, delayMs);

    return () => {
      window.clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [value, visible, delayMs]);

  return current;
}

function CardNoise() {
  return (
    <svg className="traction-stat-card__noise" aria-hidden="true">
      <rect width="100%" height="100%" filter="url(#traction-card-noise)" />
    </svg>
  );
}

function CardShine() {
  return <div className="traction-stat-card__shine" aria-hidden="true" />;
}

type StatCardProps = {
  visible: boolean;
  delayIndex: number;
  value: number;
  suffix?: string;
  label: string;
  icon: StatIconType;
  className?: string;
  children?: ReactNode;
  size?: "hero" | "lg" | "md" | "sm";
};

function StatCard({
  visible,
  delayIndex,
  value,
  suffix = "",
  label,
  icon,
  className = "",
  children,
  size = "md",
}: StatCardProps) {
  const count = useCountUp(value, visible, delayIndex * STAGGER_MS);
  const isHero = size === "hero";

  const sizeClass =
    size === "hero"
      ? "text-[clamp(3.25rem,14vw,4.5rem)] sm:text-7xl md:text-8xl lg:text-[6.5rem] lg:leading-none"
      : size === "lg"
        ? "text-[clamp(2.5rem,10vw,3.75rem)] sm:text-6xl"
        : size === "sm"
          ? "text-[clamp(2rem,8vw,3rem)] sm:text-5xl"
          : "text-[clamp(2.25rem,9vw,3.25rem)] sm:text-[3.25rem]";

  return (
    <article
      className={`traction-stat-card relative flex w-full min-w-0 flex-col justify-between p-5 sm:p-7 lg:p-8 ${isHero ? "traction-stat-card--hero" : ""} ${className}`}
    >
      <CardNoise />
      <CardShine />
      <StatIcon type={icon} hero={isHero} />
      <div className="relative z-[1] flex min-w-0 flex-1 flex-col justify-center pr-12 sm:pr-16 lg:pr-[4.5rem]">
        {children ?? (
          <p className={`traction-stat-number ${sizeClass}`}>
            {count}
            {suffix}
          </p>
        )}
      </div>
      <p className="relative z-[1] mt-3 shrink-0 sm:mt-5 traction-stat-label">{label}</p>
    </article>
  );
}

function SatisfactionCard({ visible, delayIndex }: { visible: boolean; delayIndex: number }) {
  const count = useCountUp(95, visible, delayIndex * STAGGER_MS);

  return (
    <article className="traction-stat-card traction-bento__satisfaction relative flex w-full min-w-0 flex-col p-5 sm:p-7 lg:p-8">
      <CardNoise />
      <CardShine />
      <StatIcon type="satisfaction" />
      <div className="relative z-[1] flex min-h-[4.5rem] min-w-0 flex-1 flex-col justify-center pr-12 sm:min-h-[5.5rem] sm:pr-16 lg:pr-20">
        <div className="traction-satisfaction-ring" aria-hidden="true">
          <svg viewBox="0 0 128 128">
            <circle cx="64" cy="64" r="54" stroke="rgba(255,220,80,0.07)" strokeWidth="3" fill="none" />
            <circle
              cx="64"
              cy="64"
              r="54"
              className={`traction-satisfaction-arc ${visible ? "is-visible" : ""}`}
              transform="rotate(-90 64 64)"
            />
          </svg>
        </div>
        <p className="relative traction-stat-number text-[clamp(2.5rem,10vw,3.75rem)] sm:text-6xl">
          {count}
          <span className="text-[0.65em]">%</span>
        </p>
      </div>
      <p className="relative z-[1] mt-3 shrink-0 sm:mt-4 traction-stat-label">Client Satisfaction</p>
    </article>
  );
}

function BuiltFarmsCard({ visible, delayIndex }: { visible: boolean; delayIndex: number }) {
  const count = useCountUp(2, visible, delayIndex * STAGGER_MS);

  return (
    <article className="traction-stat-card traction-bento__farms relative flex w-full min-w-0 min-h-[120px] flex-col justify-between p-5 sm:min-h-[152px] sm:p-7 lg:p-8">
      <CardNoise />
      <CardShine />
      <StatIcon type="farms" />
      <div className="relative z-[1] flex min-w-0 flex-1 flex-col justify-center pr-12 sm:pr-16">
        <p className="traction-stat-number text-[clamp(2.5rem,10vw,3.75rem)] sm:text-6xl">{count}</p>
      </div>
      <p className="relative z-[1] mt-3 shrink-0 sm:mt-5 traction-stat-label">Built Farms</p>
    </article>
  );
}

export default function Traction() {
  const { ref, visible } = useSectionVisible();

  return (
    <section
      id="traction"
      ref={ref}
      className="section-shell overflow-hidden"
      style={{ backgroundColor: "#0f2d1a" }}
    >
      <div className="noise-layer" />
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-[0.05]" />
      <div className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#4ade80]/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-1/4 h-80 w-80 rounded-full bg-[#f5c842]/[0.04] blur-3xl" />

      <svg aria-hidden className="absolute h-0 w-0 overflow-hidden">
        <defs>
          <filter id="traction-card-noise">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
          </filter>
        </defs>
      </svg>

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <SectionLabel>PLATFORM TRACTION</SectionLabel>
          <h2 className="section-title mt-4 text-[clamp(1.75rem,6vw,3rem)] leading-tight">
            Proof From the Ground: Farms, Customers, Communities
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-fog sm:text-base">
            Real numbers from live farms, growing communities, and the people we serve across
            Bangladesh.
          </p>
        </div>

        <div className="traction-bento mt-10 sm:mt-12 lg:mt-14">
          <StatCard
            visible={visible}
            delayIndex={0}
            value={500}
            suffix="+"
            label="Trained Farmers"
            icon="farmers"
            size="hero"
            className="traction-bento__hero min-h-[240px] sm:min-h-[380px] lg:min-h-[480px]"
          />

          <div className="traction-bento__side">
            <StatCard
              visible={visible}
              delayIndex={1}
              value={300}
              suffix="+"
              label="Served Customers"
              icon="customers"
              size="lg"
              className="traction-bento__customers min-h-[120px] sm:min-h-[148px]"
            />
            <StatCard
              visible={visible}
              delayIndex={2}
              value={30}
              suffix="+"
              label="Fish & Vegetable Categories"
              icon="categories"
              size="md"
              className="traction-bento__categories min-h-[120px] sm:min-h-[132px]"
            />
            <SatisfactionCard visible={visible} delayIndex={3} />
            <BuiltFarmsCard visible={visible} delayIndex={4} />
            <StatCard
              visible={visible}
              delayIndex={5}
              value={10}
              suffix="+"
              label="Active Community"
              icon="community"
              size="sm"
              className="traction-bento__community min-h-[120px] sm:min-h-[132px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
