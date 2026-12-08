"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, prefersReducedMotion, registerGsapPlugins, useGSAP } from "@/lib/gsap";

interface RevealImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
  parallax?: boolean;
  sizes?: string;
  cursorLabel?: string;
}

export function RevealImage({
  src,
  alt,
  aspectClass = "aspect-[4/5]",
  className = "",
  priority = false,
  parallax = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  cursorLabel,
}: RevealImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion()) return;

      const wrapper = wrapperRef.current;
      const media = mediaRef.current;
      if (!wrapper || !media) return;

      gsap.fromTo(
        wrapper,
        { clipPath: "inset(12% 0% 12% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 85%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        media,
        { scale: 1.14 },
        {
          scale: parallax ? 1.08 : 1,
          duration: 1.25,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapper,
            start: "top 85%",
            once: true,
          },
        }
      );

      if (parallax && !window.matchMedia("(max-width: 767px)").matches) {
        gsap.fromTo(
          media,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: wrapper,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    },
    { scope: wrapperRef }
  );

  return (
    <div
      ref={wrapperRef}
      data-cursor={cursorLabel}
      className={`relative overflow-hidden bg-[#0E0E11] ${aspectClass} ${className}`}
    >
      <div ref={mediaRef} className="relative h-full w-full will-change-transform">
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      </div>
    </div>
  );
}
