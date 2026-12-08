"use client";

import { useRef } from "react";
import { gsap, prefersReducedMotion, registerGsapPlugins, useGSAP } from "@/lib/gsap";

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion()) return;

      const words = containerRef.current?.querySelectorAll(".heading-word");
      const meta = containerRef.current?.querySelectorAll(".heading-meta");

      if (meta && meta.length > 0) {
        gsap.from(meta, {
          opacity: 0,
          y: 16,
          duration: 0.7,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 86%",
            once: true,
          },
        });
      }

      if (words && words.length > 0) {
        gsap.from(words, {
          yPercent: 110,
          opacity: 0,
          duration: 0.85,
          stagger: 0.05,
          ease: "power4.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 84%",
            once: true,
          },
        });
      }
    },
    { scope: containerRef }
  );

  const lines = title.split("\n");

  return (
    <div
      ref={containerRef}
      className={`${
        align === "center" ? "mx-auto text-center" : "text-left"
      } ${className}`}
    >
      <div
        className={`heading-meta mb-4 flex items-center gap-3 text-[11px] tracking-[0.28em] text-[#C9A86A] uppercase ${
          align === "center" ? "justify-center" : "justify-start"
        }`}
      >
        {index ? <span className="font-mono text-[#A89F91]">{index}</span> : null}
        {index ? <span className="h-px w-6 bg-[#C9A86A]/45" /> : null}
        <span>{eyebrow}</span>
      </div>

      <h2 className="font-serif text-4xl leading-[1.06] font-light tracking-[-0.01em] text-[#F4EFE6] sm:text-5xl lg:text-6xl">
        {lines.map((line, lineIdx) => (
          <span key={lineIdx} className="block">
            {line.split(" ").map((word, wordIdx) => (
              <span
                key={`${lineIdx}-${wordIdx}`}
                className="inline-block overflow-hidden align-bottom"
              >
                <span className="heading-word inline-block">
                  {word}
                  {wordIdx < line.split(" ").length - 1 ? "\u00A0" : ""}
                </span>
              </span>
            ))}
          </span>
        ))}
      </h2>

      {subtitle ? (
        <p
          className={`heading-meta mt-5 max-w-xl text-sm leading-relaxed text-[#A89F91] sm:text-base ${
            align === "center" ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
