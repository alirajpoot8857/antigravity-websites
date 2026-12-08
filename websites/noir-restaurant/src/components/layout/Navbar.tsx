"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/data/site";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#C9A86A]/15 bg-[#070708]/90 py-3.5 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-[#070708]/80 via-[#070708]/35 to-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A86A]"
            aria-label="NOIR Home"
          >
            <span className="flex h-8 w-8 items-center justify-center border border-[#C9A86A]/50 font-serif text-sm tracking-widest text-[#C9A86A] transition-colors duration-300 group-hover:border-[#C9A86A] group-hover:bg-[#C9A86A]/10">
              N
            </span>
            <span className="font-serif text-xl font-light tracking-[0.34em] text-[#F4EFE6] sm:text-2xl">
              {SITE_CONFIG.name}
            </span>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-8 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative py-1 text-[11px] font-medium tracking-[0.22em] uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A86A] ${
                    isActive
                      ? "text-[#C9A86A]"
                      : "text-[#F4EFE6]/80 hover:text-[#F4EFE6]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-0 left-0 h-px bg-[#C9A86A] transition-all duration-300 ease-out ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Reserve CTA + Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <AnimatedButton
                href="/reservations"
                variant="outline"
                cursorLabel="BOOK"
                className="px-5 py-2.5 text-[10px]"
              >
                Reserve a Table
              </AnimatedButton>
            </div>

            <button
              type="button"
              onClick={() =>
                setOpenPath((prev) => (prev === pathname ? null : pathname))
              }
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="flex h-10 w-10 items-center justify-center border border-[#C9A86A]/35 text-[#F4EFE6] transition-colors hover:border-[#C9A86A] hover:text-[#C9A86A] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#070708]/98 px-6 pt-28 pb-10 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {[...NAV_LINKS, { label: "Reservations", href: "/reservations" }].map(
                (item, index) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);

                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.06 * index,
                        duration: 0.4,
                        ease: [0.19, 1, 0.22, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setOpenPath(null)}
                        className={`flex items-baseline justify-between border-b border-[#C9A86A]/12 pb-3 font-serif text-3xl font-light tracking-wide transition-colors ${
                          isActive ? "text-[#C9A86A]" : "text-[#F4EFE6]"
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-xs text-[#A89F91]">
                          0{index + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                }
              )}
            </nav>

            <div className="space-y-4 border-t border-[#C9A86A]/20 pt-6">
              <div className="flex items-center justify-between text-xs tracking-[0.2em] text-[#A89F91] uppercase">
                <span>Evening Service</span>
                <span className="text-[#F4EFE6]">Tue — Sun</span>
              </div>
              <Link
                href="/reservations"
                onClick={() => setOpenPath(null)}
                className="flex w-full items-center justify-center gap-2 border border-[#C9A86A] bg-[#C9A86A] py-3.5 text-xs font-medium tracking-[0.24em] text-[#070708] uppercase"
              >
                <span>Reserve a Table</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
