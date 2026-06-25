"use client";

import Image from "next/image";
import SectionLabel from "@/components/ui/SectionLabel";

const logos = [
  { src: "/images/pitch/logo-fivdb.png", alt: "FIVDB" },
  { src: "/images/pitch/logo-bylc.png", alt: "BYLC" },
  { src: "/images/pitch/logo-banglalink.png", alt: "Banglalink" },
  { src: "/images/pitch/logo-shisuk.png", alt: "SHISUK" },
  { src: "/images/pitch/logo-ica.png", alt: "YLCA" },
  { src: "/images/pitch/logo-ipage.png", alt: "iPAGE" },
];

function LogoSet({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <ul
      className={`flex shrink-0 items-center gap-5 sm:gap-6${ariaHidden ? " marquee-clone" : ""}`}
      aria-hidden={ariaHidden || undefined}
    >
      {logos.map((logo) => (
        <li
          key={`${ariaHidden ? "dup-" : ""}${logo.alt}`}
          className="flex h-[88px] w-[200px] shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.07] px-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm transition duration-300 hover:border-leaf/30 hover:bg-white/[0.12] sm:h-24 sm:w-[220px] sm:px-6"
        >
          <div className="relative h-14 w-full sm:h-16">
            <Image
              src={logo.src}
              alt={ariaHidden ? "" : `${logo.alt} - Farmex ecosystem partner`}
              fill
              sizes="(max-width: 640px) 180px, 200px"
              className="object-contain object-center brightness-110 contrast-110"
            />
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function Partners() {
  return (
    <section id="partners" className="section-shell overflow-hidden bg-canopy">
      <div className="noise-layer" />
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-15" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="max-w-2xl">
          <SectionLabel>ECOSYSTEM PARTNERS</SectionLabel>
          <h2 className="section-title mt-4">
            Built Through Collaborative Networks
          </h2>
          <p className="mt-4 text-sm text-fog sm:text-base">
            NGOs, youth networks, and industry allies powering Farmex&apos;s
            mission across Bangladesh.
          </p>
        </div>

        <div className="partners-marquee relative mt-12 overflow-hidden sm:mt-14">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-canopy via-canopy/90 to-transparent sm:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-canopy via-canopy/90 to-transparent sm:w-32" />

          <div className="marquee-track flex w-max animate-marquee items-center gap-5 py-2 sm:gap-6">
            <LogoSet />
            <LogoSet ariaHidden />
          </div>
        </div>

        <p className="mt-8 text-center font-mono text-[10px] uppercase tracking-[0.25em] text-fog/50">
          Trusted by leading development &amp; innovation partners
        </p>
      </div>
    </section>
  );
}
