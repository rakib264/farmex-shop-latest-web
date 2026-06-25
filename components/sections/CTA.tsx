"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Globe, Mail, MapPin, MessageCircle } from "lucide-react";
import SectionLabel from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

const contacts = [
  {
    label: "WhatsApp",
    value: "+88 01828123264",
    href: "https://wa.me/8801828123264",
    icon: MessageCircle,
    external: true,
  },
  {
    label: "Email",
    value: "redwan.rakib264@gmail.com",
    href: "mailto:redwan.rakib264@gmail.com",
    icon: Mail,
  },
  {
    label: "Website",
    value: "www.farmexshop.com",
    href: "https://www.farmexshop.com",
    icon: Globe,
    external: true,
  },
  {
    label: "Location",
    value: "Dhaka Leather, Hazaribagh, Dhanmondi, Dhaka-1209",
    href: "https://www.google.com/maps/search/?api=1&query=Dhaka+Leather%2C+Hazaribagh%2C+Dhanmondi%2C+Dhaka-1209",
    icon: MapPin,
    external: true,
    compact: true,
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function CTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="section-shell relative overflow-hidden bg-soil"
    >
      <div className="noise-layer" />
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-[0.06]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[min(100%,36rem)] -translate-x-1/2 rounded-full bg-leaf/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 left-1/4 h-48 w-48 rounded-full bg-data/[0.05] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-8 right-1/4 h-40 w-40 rounded-full bg-solar/[0.04] blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease }}
          className="relative overflow-hidden rounded-2xl border border-leaf/20 bg-gradient-to-br from-canopy/70 via-canopy/45 to-soil/90 p-8 text-center shadow-[0_12px_48px_rgba(0,0,0,0.4)] sm:p-12 lg:p-14"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-leaf/35 to-transparent" />
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-leaf/[0.08] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-48 w-48 rounded-full bg-data/[0.06] blur-3xl" />

          <div className="relative">
            <SectionLabel className="mx-auto">THANK YOU</SectionLabel>
            <h2 className="section-title mt-5 text-[clamp(2rem,6vw,3.25rem)]">
              Thank You
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-fog sm:text-base">
              Thank you for your attention. We look forward to collaborating -
              reach out anytime with questions about Farmex, partnerships, or
              investment.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {contacts.map((contact, index) => {
                const Icon = contact.icon;

                return (
                  <motion.a
                    key={contact.label}
                    href={contact.href}
                    target={contact.external ? "_blank" : undefined}
                    rel={contact.external ? "noopener noreferrer" : undefined}
                    initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: 0.1 + index * 0.08,
                      ease,
                    }}
                    className="group relative flex min-w-0 flex-col items-center rounded-xl border border-white/10 bg-soil/50 px-4 py-5 text-center transition duration-300 hover:-translate-y-1 hover:border-leaf/35 hover:bg-soil/70 hover:shadow-[0_8px_32px_rgba(0,0,0,0.3),0_0_24px_rgba(46,204,113,0.08)] sm:px-5 sm:py-6"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-leaf/20 bg-leaf/10 text-leaf transition duration-300 group-hover:border-leaf/40 group-hover:bg-leaf/15">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-4 font-mono text-[10px] uppercase tracking-[0.22em] text-fog/70">
                      {contact.label}
                    </span>
                    <span
                      className={cn(
                        "mt-2 font-display text-mist transition group-hover:text-leaf",
                        contact.compact
                          ? "text-sm leading-snug break-words"
                          : "break-all text-base sm:text-lg",
                      )}
                    >
                      {contact.value}
                    </span>
                    <ArrowUpRight
                      className="mt-3 h-4 w-4 text-leaf/0 transition duration-300 group-hover:text-leaf/80"
                      aria-hidden="true"
                    />
                  </motion.a>
                );
              })}
            </div>

            <motion.a
              href="mailto:redwan.rakib264@gmail.com"
              initial={reduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35, ease }}
              className="mt-10 inline-flex items-center gap-2 rounded-full border border-leaf/30 bg-leaf/15 px-6 py-3 font-display text-sm font-medium text-mist transition duration-300 hover:border-leaf/50 hover:bg-leaf/25 hover:shadow-[0_0_32px_rgba(46,204,113,0.15)] sm:text-base"
            >
              Let&apos;s Collaborate
              <ArrowUpRight className="h-4 w-4 text-leaf" aria-hidden="true" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
