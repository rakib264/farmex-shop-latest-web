"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import FarmexLogo from "@/components/ui/FarmexLogo";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Problem", href: "#problem" },
  { label: "Solution", href: "#solution" },
  { label: "Technology", href: "#technology" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Market", href: "#market" },
  { label: "Model", href: "#business-model" },
  { label: "Team", href: "#team" },
  { label: "Impact", href: "#impact" },
  { label: "Partners", href: "#partners" },
  { label: "Traction", href: "#traction" },
  { label: "Contact", href: "#contact" },
];

const primaryNavItems = navItems.slice(0, 5);
const moreNavItems = navItems.slice(5);

const ease = [0.22, 1, 0.36, 1] as const;

function NavMoreDropdown() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    const onPointerDown = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("mousedown", onPointerDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onPointerDown);
    };
  }, [open]);

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="true"
        className={cn(
          "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-sm transition duration-300",
          open
            ? "border-leaf/40 bg-leaf/10 text-leaf"
            : "border-transparent text-fog hover:border-leaf/20 hover:bg-leaf/5 hover:text-leaf",
        )}
      >
        More
        <ChevronDown
          className={cn("h-4 w-4 transition-transform duration-300", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.22, ease }}
            className="absolute right-0 top-[calc(100%+0.65rem)] z-[120] w-[15.5rem] overflow-hidden rounded-2xl border border-leaf/20 bg-soil/95 shadow-[0_20px_50px_rgba(0,0,0,0.45),0_0_40px_rgba(46,204,113,0.06)] backdrop-blur-xl"
          >
            <div className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-leaf/35 to-transparent" />
            <p className="px-4 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.24em] text-fog/55">
              Explore more
            </p>
            <ul className="p-2 pt-1">
              {moreNavItems.map((item, index) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.03, duration: 0.2, ease }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-center justify-between rounded-xl px-3 py-2.5 text-sm text-fog transition hover:bg-leaf/10 hover:text-leaf"
                  >
                    <span>{item.label}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 translate-x-1 opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-70"
                      aria-hidden="true"
                    />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[100] border-b transition-colors duration-300 ${
          open ? "border-leaf/20 bg-soil" : "border-leaf/10 bg-soil/80 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <FarmexLogo variant="nav" priority asLink />

          <nav className="hidden items-center gap-5 lg:flex xl:gap-6">
            {primaryNavItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="whitespace-nowrap text-sm text-fog transition hover:text-leaf"
              >
                {item.label}
              </Link>
            ))}
            <NavMoreDropdown />
            <a
              href="#contact"
              className="ml-1 whitespace-nowrap rounded-full bg-leaf px-5 py-2 text-sm font-semibold text-soil transition hover:bg-[#3de87a] hover:shadow-[0_0_24px_rgba(46,204,113,0.25)]"
            >
              Navigate the Future
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="relative z-[110] rounded-full border border-leaf/40 p-2 text-mist transition hover:border-leaf hover:bg-leaf/10 lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[90] bg-soil lg:hidden"
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-grid-overlay opacity-[0.05]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(46,204,113,0.08),transparent_60%)]" />
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease }}
            className="fixed inset-x-0 bottom-0 top-20 z-[95] overflow-y-auto overscroll-contain lg:hidden"
          >
            <nav className="mx-auto flex min-h-full max-w-lg flex-col px-6 pb-10 pt-4 sm:px-8">
              <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-fog/60">
                Explore Farmex
              </p>

              <ul className="divide-y divide-leaf/10">
                {navItems.map((item, index) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + index * 0.04, duration: 0.35, ease }}
                  >
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      className="group flex items-center justify-between py-4 transition"
                    >
                      <span className="font-display text-2xl text-mist transition group-hover:text-leaf sm:text-[1.65rem]">
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-fog/40 transition group-hover:text-leaf/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <motion.a
                href="#contact"
                onClick={closeMenu}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.35, ease }}
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-leaf px-6 py-3.5 font-display text-sm font-semibold text-soil transition hover:bg-[#3de87a]"
              >
                Navigate the Future
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
