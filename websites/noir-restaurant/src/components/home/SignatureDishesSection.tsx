"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { SIGNATURE_DISHES } from "@/data/menu";
import { gsap, prefersReducedMotion, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DishCard } from "@/components/ui/DishCard";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

export function SignatureDishesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinContainerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion()) return;

      const mm = gsap.matchMedia();

      // Desktop: Horizontal scroll-linked culinary gallery
      mm.add("(min-width: 1024px)", () => {
        const track = trackRef.current;
        const container = pinContainerRef.current;
        if (!track || !container) return;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - container.clientWidth);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: container,
            pin: true,
            scrub: 1,
            end: () => `+=${getScrollDistance()}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });

      // Mobile / Tablet: Clean staggered reveal
      mm.add("(max-width: 1023px)", () => {
        const cards = sectionRef.current?.querySelectorAll(".signature-card-item");
        if (cards && cards.length > 0) {
          gsap.from(cards, {
            opacity: 0,
            y: 28,
            duration: 0.75,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative border-t border-[#C9A86A]/12 bg-[#09090B]"
    >
      {/* Desktop Pinned Horizontal Showcase */}
      <div
        ref={pinContainerRef}
        className="hidden overflow-hidden lg:flex lg:min-h-screen lg:items-center lg:py-20"
      >
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-8 px-12 pr-24 will-change-transform"
        >
          {/* Editorial Intro Column */}
          <div className="flex w-[390px] shrink-0 flex-col justify-between py-6 pr-6">
            <div>
              <SectionHeading
                index="02"
                eyebrow="Signature Creations"
                title={"CURATED\nPLATES."}
                subtitle="Four emblem courses that define our nocturnal kitchen — balancing restraint, depth, and unmistakable luxury."
              />
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.22em] text-[#C9A86A]">
                <span>01 — 04</span>
                <span className="h-px flex-1 bg-[#C9A86A]/30" />
                <span>SCROLL →</span>
              </div>

              <AnimatedButton href="/menu" variant="outline" cursorLabel="MENU">
                Full Tasting Menu
                <ArrowRight className="h-4 w-4" />
              </AnimatedButton>
            </div>
          </div>

          {/* 4 Signature Dish Cards */}
          {SIGNATURE_DISHES.map((dish) => (
            <div key={dish.id} className="w-[360px] shrink-0">
              <DishCard dish={dish} className="h-full" />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile & Tablet Editorial Grid */}
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:hidden">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            index="02"
            eyebrow="Signature Creations"
            title={"CURATED\nPLATES."}
            subtitle="Four emblem courses that define our nocturnal kitchen."
          />
          <AnimatedButton href="/menu" variant="outline" cursorLabel="MENU">
            Full Menu
            <ArrowRight className="h-4 w-4" />
          </AnimatedButton>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {SIGNATURE_DISHES.map((dish) => (
            <div key={dish.id} className="signature-card-item">
              <DishCard dish={dish} className="h-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
