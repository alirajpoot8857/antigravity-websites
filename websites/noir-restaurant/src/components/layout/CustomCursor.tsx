"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer || prefersReducedMotion()) return;

    setEnabled(true);
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const xRing = gsap.quickTo(ring, "x", { duration: 0.32, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.32, ease: "power3.out" });
    const xDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power2.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power2.out" });

    const onMove = (e: MouseEvent) => {
      gsap.set([ring, dot], { opacity: 1 });
      xRing(e.clientX);
      yRing(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        "[data-cursor], a, button"
      ) as HTMLElement | null;

      if (!target) {
        setLabel("");
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(201, 168, 106, 0.45)",
          backgroundColor: "transparent",
          duration: 0.25,
        });
        return;
      }

      const customLabel = target.getAttribute("data-cursor") || "";
      setLabel(customLabel);

      gsap.to(ring, {
        scale: customLabel ? 2.1 : 1.5,
        borderColor: "rgba(201, 168, 106, 0.9)",
        backgroundColor: customLabel ? "rgba(201, 168, 106, 0.14)" : "transparent",
        duration: 0.25,
      });
    };

    const onLeave = () => {
      gsap.set([ring, dot], { opacity: 0 });
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90]">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#C9A86A]/45 opacity-0 backdrop-blur-[1px]"
      >
        {label ? (
          <span className="text-[7px] font-medium tracking-[0.2em] text-[#F4EFE6] uppercase">
            {label}
          </span>
        ) : null}
      </div>
      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C9A86A] opacity-0"
      />
    </div>
  );
}
