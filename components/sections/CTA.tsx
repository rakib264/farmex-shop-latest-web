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
      className="section-shell relative overflow-hidden bg-background"
    >
      <div className="noise-layer" />
      <div className="pointer-events-none absolute inset-0 bg-grid-overlay opacity-70" />

      <div className="relative mx-auto w-full max-w-6xl">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease }}
          className="surface relative overflow-hidden p-8 text-center shadow-xl sm:p-12 lg:p-14"
        >
          <div className="hairline-top" />

          <div className="relative">
            <SectionLabel className="mx-auto">THANK YOU</SectionLabel>
            <h2 className="section-title mt-4 text-[clamp(2rem,6vw,3.25rem)]">
              Thank You
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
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
                    className="group relative flex min-w-0 flex-col items-center rounded-xl border border-border bg-muted px-4 py-5 text-center transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:bg-muted hover:shadow-md sm:px-5 sm:py-6"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg border border-primary/20 bg-primary/10 text-primary transition-colors duration-300 group-hover:border-primary/40 group-hover:bg-primary/15">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </span>
                    <span className="eyebrow mt-4 tracking-[0.22em]">
                      {contact.label}
                    </span>
                    <span
                      className={cn(
                        "mt-2 font-display text-foreground transition-colors group-hover:text-primary",
                        contact.compact
                          ? "text-sm leading-snug break-words"
                          : "break-all text-base sm:text-lg",
                      )}
                    >
                      {contact.value}
                    </span>
                    <ArrowUpRight
                      className="mt-3 h-4 w-4 text-transparent transition duration-300 group-hover:text-primary"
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
              className="btn btn-primary btn-lg mt-10"
            >
              Let&apos;s Collaborate
              <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden="true" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
