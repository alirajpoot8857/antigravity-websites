"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion, registerGsapPlugins } from "@/lib/gsap";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [count, setCount] = useState(0);
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGsapPlugins();

    // Only play full preloader once per browser session for brisk repeat navigation
    const alreadyPlayed =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem("noir-preloader-seen") === "1";

    if (alreadyPlayed || prefersReducedMotion()) {
      if (overlayRef.current) {
        overlayRef.current.style.display = "none";
      }
      const rafId = window.requestAnimationFrame(() => setVisible(false));
      return () => window.cancelAnimationFrame(rafId);
    }

    const ctx = gsap.context(() => {
      const counterObj = { value: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          window.sessionStorage.setItem("noir-preloader-seen", "1");
          setVisible(false);
        },
      });

      tl.fromTo(
        logoRef.current,
        { opacity: 0, y: 18, letterSpacing: "0.5em" },
        {
          opacity: 1,
          y: 0,
          letterSpacing: "0.38em",
          duration: 0.6,
          ease: "power3.out",
        }
      )
        .to(
          counterObj,
          {
            value: 100,
            duration: 1.05,
            ease: "power2.inOut",
            onUpdate: () => {
              setCount(Math.round(counterObj.value));
            },
          },
          "-=0.3"
        )
        .to(
          progressRef.current,
          {
            scaleX: 1,
            duration: 1.05,
            ease: "power2.inOut",
          },
          "<"
        )
        .to(
          [logoRef.current, counterRef.current],
          {
            opacity: 0,
            y: -14,
            duration: 0.35,
            ease: "power2.in",
          },
          "+=0.08"
        )
        .to(
          overlayRef.current,
          {
            yPercent: -100,
            duration: 0.75,
            ease: "power4.inOut",
          },
          "-=0.15"
        );
    }, overlayRef);

    return () => ctx.revert();
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={overlayRef}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070708] px-6 select-none"
    >
      <div className="flex w-full max-w-xs flex-col items-center">
        <div
          ref={logoRef}
          className="font-serif text-3xl font-light tracking-[0.38em] text-[#F4EFE6] sm:text-4xl"
        >
          NOIR
        </div>
        <p className="mt-2 text-[10px] tracking-[0.35em] text-[#A89F91] uppercase">
          Modern Culinary Sanctuary
        </p>

        <div className="mt-8 h-px w-full overflow-hidden bg-[#C9A86A]/20">
          <div
            ref={progressRef}
            className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[#C9A86A]/60 via-[#E2C792] to-[#C9A86A]"
          />
        </div>

        <div
          ref={counterRef}
          className="mt-4 flex w-full items-center justify-between font-mono text-[11px] tracking-[0.22em] text-[#C9A86A]"
        >
          <span>ATELIER</span>
          <span>{String(count).padStart(2, "0")}%</span>
        </div>
      </div>
    </div>
  );
}
