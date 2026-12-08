"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDownRight } from "lucide-react";
import { gsap, prefersReducedMotion, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const goldLineRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion()) return;

      const words = sectionRef.current?.querySelectorAll(".hero-word");
      const fadeEls = sectionRef.current?.querySelectorAll(".hero-fade");

      const tl = gsap.timeline({ delay: 0.15 });

      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.12 },
          { scale: 1.02, duration: 2.2, ease: "power2.out" }
        );

        if (!window.matchMedia("(max-width: 767px)").matches) {
          gsap.to(bgRef.current, {
            yPercent: 14,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      }

      if (goldLineRef.current) {
        tl.fromTo(
          goldLineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: "power3.inOut" },
          0.1
        );
      }

      if (words && words.length > 0) {
        tl.from(
          words,
          {
            yPercent: 115,
            opacity: 0,
            duration: 1.05,
            stagger: 0.08,
            ease: "power4.out",
          },
          0.2
        );
      }

      if (fadeEls && fadeEls.length > 0) {
        tl.from(
          fadeEls,
          {
            opacity: 0,
            y: 22,
            duration: 0.85,
            stagger: 0.12,
            ease: "power3.out",
          },
          0.55
        );
      }

      if (scrollIndicatorRef.current) {
        gsap.to(scrollIndicatorRef.current, {
          y: 8,
          repeat: -1,
          yoyo: true,
          duration: 1.4,
          ease: "sine.inOut",
        });
      }
    },
    { scope: sectionRef }
  );

  const headlineLines = ["AN ART OF", "EXCEPTIONAL", "DINING."];

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#070708] pt-28 pb-14 sm:items-center sm:pt-32 sm:pb-20"
    >
      {/* Background Cinematic Photography */}
      <div
        ref={bgRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/hero-dining.jpg"
          alt="NOIR candlelit luxury dining room with dark marble tables"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/55 to-[#070708]/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070708]/85 via-[#070708]/35 to-transparent" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-4xl">
          <div className="hero-fade mb-6 flex items-center gap-4">
            <span className="font-mono text-[11px] tracking-[0.3em] text-[#C9A86A] uppercase">
              NOIR • MAYFAIR
            </span>
            <div
              ref={goldLineRef}
              className="h-px w-16 origin-left bg-[#C9A86A] sm:w-28"
            />
            <span className="hidden text-[11px] tracking-[0.25em] text-[#A89F91] uppercase sm:inline">
              A Different Taste of Luxury
            </span>
          </div>

          <h1 className="font-serif text-[2.9rem] leading-[0.96] font-light tracking-[-0.02em] text-[#F4EFE6] sm:text-7xl lg:text-[6.25rem]">
            {headlineLines.map((line, lineIdx) => (
              <span key={lineIdx} className="block">
                {line.split(" ").map((word, wordIdx) => (
                  <span
                    key={`${lineIdx}-${wordIdx}`}
                    className="inline-block overflow-hidden align-bottom"
                  >
                    <span
                      className={`hero-word inline-block ${
                        lineIdx === 1 ? "italic text-[#E2C792]" : ""
                      }`}
                    >
                      {word}
                      {wordIdx < line.split(" ").length - 1 ? "\u00A0" : ""}
                    </span>
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="hero-fade mt-7 max-w-lg text-base leading-relaxed text-[#F4EFE6]/80 sm:text-lg">
            Where contemporary cuisine meets timeless elegance.
          </p>

          <div className="hero-fade mt-10 flex flex-wrap items-center gap-4 sm:gap-5">
            <AnimatedButton href="/menu" variant="primary" cursorLabel="MENU">
              Explore Our Menu
              <ArrowDownRight className="h-4 w-4" />
            </AnimatedButton>
            <AnimatedButton
              href="/reservations"
              variant="outline"
              cursorLabel="BOOK"
            >
              Reserve a Table
            </AnimatedButton>
          </div>
        </div>

        {/* Bottom Editorial Strip & Scroll Indicator */}
        <div className="hero-fade mt-16 flex items-end justify-between border-t border-[#C9A86A]/20 pt-6 lg:mt-24">
          <div className="hidden gap-12 text-[11px] tracking-[0.22em] text-[#A89F91] uppercase sm:flex">
            <div>
              <span className="block text-[#6E675D]">Tasting Service</span>
              <span className="mt-1 block text-[#F4EFE6]">18:00 — Late</span>
            </div>
            <div>
              <span className="block text-[#6E675D]">Culinary Direction</span>
              <span className="mt-1 block text-[#F4EFE6]">Alexander Laurent</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-[10px] tracking-[0.28em] text-[#C9A86A] uppercase">
            <span>Scroll to Enter</span>
            <div ref={scrollIndicatorRef} className="flex flex-col items-center">
              <span className="block h-7 w-px bg-gradient-to-b from-[#C9A86A] to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
