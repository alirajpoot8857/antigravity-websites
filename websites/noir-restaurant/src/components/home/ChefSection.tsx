"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealImage } from "@/components/ui/RevealImage";

export function ChefSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion()) return;

      const items = sectionRef.current?.querySelectorAll(".chef-fade");
      if (items && items.length > 0) {
        gsap.from(items, {
          opacity: 0,
          y: 24,
          duration: 0.85,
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
      className="relative border-t border-[#C9A86A]/12 bg-[#070708] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <SectionHeading
              index="04"
              eyebrow="Culinary Direction"
              title={"ALEXANDER\nLAURENT."}
            />

            <p className="chef-fade mt-3 font-mono text-[11px] tracking-[0.24em] text-[#C9A86A] uppercase">
              Executive Chef & Co-Founder • Fictional Brand Profile
            </p>

            <div className="chef-fade mt-7 space-y-5 text-base leading-relaxed text-[#A89F91]">
              <p>
                Trained across classic ateliers in Lyon, Copenhagen, and Kyoto,
                Chef Alexander Laurent founded NOIR to unite classical French
                sauciership with contemporary minimalist plating.
              </p>
              <p>
                His cuisine rejects unnecessary theatrics in favor of crystalline
                flavors—long-simmered stocks, wild coastal catch, and seasonal
                fungi treated with architectural discipline.
              </p>
            </div>

            <blockquote className="chef-fade mt-9 border-l border-[#C9A86A] pl-6">
              <p className="font-serif text-2xl leading-snug font-light italic text-[#F4EFE6] sm:text-3xl">
                “True luxury is quiet. When an ingredient is extraordinary, our
                only responsibility is to illuminate its soul.”
              </p>
              <footer className="mt-3 text-xs tracking-[0.24em] text-[#C9A86A] uppercase">
                — Alexander Laurent
              </footer>
            </blockquote>
          </div>

          {/* Portrait */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="relative mx-auto max-w-md lg:ml-auto lg:max-w-lg">
              <div className="pointer-events-none absolute -top-4 -right-4 h-full w-full border border-[#C9A86A]/25" />
              <RevealImage
                src="/images/chef-laurent.jpg"
                alt="Fictional Executive Chef Alexander Laurent plating a signature dish"
                aspectClass="aspect-[3/4]"
                parallax
                cursorLabel="CHEF"
                className="relative z-10 border border-[#C9A86A]/20"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
