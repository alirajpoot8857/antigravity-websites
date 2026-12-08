"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, prefersReducedMotion, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

export function ReservationCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion()) return;

      const items = sectionRef.current?.querySelectorAll(".cta-reveal");
      if (items && items.length > 0) {
        gsap.from(items, {
          opacity: 0,
          y: 28,
          duration: 0.9,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        });
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#C9A86A]/15 bg-[#070708] py-28 sm:py-36"
    >
      <div className="pointer-events-none absolute inset-0">
        <Image
          src="/images/story-kitchen.jpg"
          alt="Evening dining setting at NOIR"
          fill
          sizes="100vw"
          className="object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/75 to-[#070708]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <p className="cta-reveal font-mono text-[11px] tracking-[0.34em] text-[#C9A86A] uppercase">
          06 — Evening Seating
        </p>

        <h2 className="cta-reveal mt-5 font-serif text-5xl leading-[0.98] font-light text-[#F4EFE6] sm:text-7xl lg:text-8xl">
          YOUR TABLE
          <br />
          <span className="italic text-[#E2C792]">AWAITS.</span>
        </h2>

        <p className="cta-reveal mx-auto mt-6 max-w-lg text-sm leading-relaxed text-[#A89F91] sm:text-base">
          Reservations open thirty days in advance for our main dining salon and
          six-seat Chef’s Counter.
        </p>

        <div className="cta-reveal mt-10">
          <AnimatedButton
            href="/reservations"
            variant="primary"
            cursorLabel="BOOK"
          >
            MAKE A RESERVATION
            <ArrowUpRight className="h-4 w-4" />
          </AnimatedButton>
        </div>
      </div>
    </section>
  );
}
