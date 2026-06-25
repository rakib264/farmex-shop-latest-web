"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
  duration?: number;
};

export default function AnimatedCounter({
  value,
  suffix = "",
  duration = 2,
}: AnimatedCounterProps) {
  const counterRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!counterRef.current) return;

    const element = counterRef.current;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      element.textContent = `${value}${suffix}`;
      return;
    }

    const state = { current: 0 };

    const observer = new IntersectionObserver(
      ([entry], obs) => {
        if (!entry.isIntersecting) return;

        gsap.to(state, {
          current: value,
          duration,
          ease: "power2.out",
          onUpdate: () => {
            element.textContent = `${Math.round(state.current)}${suffix}`;
          },
        });

        obs.disconnect();
      },
      { threshold: 0.5 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [value, suffix, duration]);

  return <span ref={counterRef}>0{suffix}</span>;
}
