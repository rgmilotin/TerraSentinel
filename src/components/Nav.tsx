"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Radar, MapPinned, SlidersHorizontal, Compass, Target, FileText, BookOpen } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Radar },
  { href: "/facilities", label: "Facilities", icon: MapPinned },
  { href: "/simulator", label: "Simulator", icon: SlidersHorizontal },
  { href: "/site-explorer", label: "Site Explorer", icon: Compass },
  { href: "/sdgs", label: "SDGs", icon: Target },
  { href: "/solution", label: "Our Solution", icon: FileText }
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-border bg-base/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-copper to-emerald shadow-glow-copper">
            <Radar className="h-5 w-5 text-[#0B0F0D]" strokeWidth={2.5} />
          </span>
          <span className="font-heading text-lg font-bold tracking-tight text-text-primary">
            Terra<span className="text-copper-light">Sentinel</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  active
                    ? "bg-surface-elevated text-copper-light"
                    : "text-text-secondary hover:bg-surface-elevated/60 hover:text-text-primary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/methodology"
            className="ml-1 flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm font-medium text-text-secondary transition-colors duration-200 hover:border-copper/50 hover:text-copper-light"
          >
            <BookOpen className="h-3.5 w-3.5" />
            Methodology
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface-elevated text-text-primary lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-40 bg-black/60 lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
              className="fixed right-0 top-0 z-50 flex h-full w-[82%] max-w-sm flex-col gap-2 border-l border-border bg-surface p-6 pt-24 lg:hidden"
            >
              {NAV_LINKS.map((link) => {
                const Icon = link.icon;
                const active = pathname === link.href || (link.href !== "/" && pathname?.startsWith(link.href));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`flex items-center gap-3 rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      active ? "bg-surface-elevated text-copper-light" : "text-text-secondary hover:bg-surface-elevated/60"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {link.label}
                  </Link>
                );
              })}
              <Link
                href="/methodology"
                className="mt-2 flex items-center gap-3 rounded-xl border border-border px-4 py-3 text-base font-medium text-text-secondary hover:border-copper/50 hover:text-copper-light"
              >
                <BookOpen className="h-5 w-5" />
                Methodology
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
