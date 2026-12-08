"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, prefersReducedMotion, registerGsapPlugins, useGSAP } from "@/lib/gsap";

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion()) return;

      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { scale: 1.14 },
          {
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      const reveals = contentRef.current?.querySelectorAll(".exp-reveal");
      if (reveals && reveals.length > 0) {
        gsap.from(reveals, {
          opacity: 0,
          y: 30,
          duration: 0.9,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 68%",
            once: true,
          },
        });
      }

      // Counter animations
      const counters = contentRef.current?.querySelectorAll<HTMLElement>(".exp-counter");
      counters?.forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(obj.val)}${suffix}`;
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[82vh] items-center overflow-hidden border-t border-[#C9A86A]/15 bg-[#070708] py-24 sm:py-32"
    >
      {/* Parallax Cinematic Backdrop */}
      <div
        ref={imageWrapRef}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <Image
          src="/images/experience-interior.jpg"
          alt="NOIR moody fine dining salon interior"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#070708]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-[#070708]/80" />
      </div>

      <div
        ref={contentRef}
        className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8"
      >
        <p className="exp-reveal font-mono text-[11px] tracking-[0.32em] text-[#C9A86A] uppercase">
          03 — Atmosphere & Ritual
        </p>

        <h2 className="exp-reveal mt-5 font-serif text-4xl leading-[1.04] font-light text-[#F4EFE6] sm:text-6xl lg:text-7xl">
          MORE THAN A MEAL.
          <br />
          <span className="italic text-[#E2C792]">AN EXPERIENCE.</span>
        </h2>

        <p className="exp-reveal mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-[#F4EFE6]/80 sm:text-base">
          Acoustic hush, calibrated candlelight, and unhurried tableside
          choreography transform dinner into a multi-act sensory performance.
        </p>

        <div className="exp-reveal mx-auto mt-14 grid max-w-3xl grid-cols-3 gap-6 border-t border-[#C9A86A]/25 pt-10">
          <div>
            <span
              className="exp-counter font-serif text-3xl font-light text-[#F4EFE6] sm:text-5xl"
              data-target="11"
              data-suffix=""
            >
              11
            </span>
            <p className="mt-2 text-[10px] tracking-[0.24em] text-[#C9A86A] uppercase sm:text-[11px]">
              Tasting Acts
            </p>
          </div>
          <div>
            <span
              className="exp-counter font-serif text-3xl font-light text-[#F4EFE6] sm:text-5xl"
              data-target="420"
              data-suffix="+"
            >
              420+
            </span>
            <p className="mt-2 text-[10px] tracking-[0.24em] text-[#C9A86A] uppercase sm:text-[11px]">
              Cellar Labels
            </p>
          </div>
          <div>
            <span
              className="exp-counter font-serif text-3xl font-light text-[#F4EFE6] sm:text-5xl"
              data-target="18"
              data-suffix=""
            >
              18
            </span>
            <p className="mt-2 text-[10px] tracking-[0.24em] text-[#C9A86A] uppercase sm:text-[11px]">
              Micro-Producers
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
