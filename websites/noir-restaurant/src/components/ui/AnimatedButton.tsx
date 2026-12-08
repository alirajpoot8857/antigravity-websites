"use client";

import Link from "next/link";
import { useRef, type ReactNode } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

interface AnimatedButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "outline" | "ghost";
  children: ReactNode;
  className?: string;
  cursorLabel?: string;
}

export function AnimatedButton({
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  children,
  className = "",
  cursorLabel = "SELECT",
}: AnimatedButtonProps) {
  const btnRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (
      prefersReducedMotion() ||
      window.matchMedia("(pointer: coarse)").matches ||
      !btnRef.current
    ) {
      return;
    }
    const rect = btnRef.current.getBoundingClientRect();
    const relX = e.clientX - rect.left - rect.width / 2;
    const relY = e.clientY - rect.top - rect.height / 2;
    gsap.to(btnRef.current, {
      x: relX * 0.2,
      y: relY * 0.2,
      duration: 0.35,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, {
      x: 0,
      y: 0,
      duration: 0.45,
      ease: "elastic.out(1, 0.5)",
    });
  };

  const baseStyles =
    "group relative inline-flex items-center justify-center gap-3 overflow-hidden px-7 py-3.5 text-xs font-medium tracking-[0.22em] uppercase transition-colors duration-300 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#C9A86A]";

  const variantStyles = {
    primary:
      "border border-[#C9A86A] bg-[#C9A86A] text-[#070708] hover:text-[#F4EFE6]",
    outline:
      "border border-[#C9A86A]/55 bg-transparent text-[#F4EFE6] hover:border-[#C9A86A] hover:text-[#070708]",
    ghost:
      "border border-transparent bg-transparent text-[#C9A86A] hover:text-[#F4EFE6] px-2 py-2",
  }[variant];

  const fillLayer =
    variant === "primary" ? (
      <span
        aria-hidden="true"
        className="absolute inset-0 -translate-y-full bg-[#070708] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0"
      />
    ) : variant === "outline" ? (
      <span
        aria-hidden="true"
        className="absolute inset-0 translate-y-full bg-[#C9A86A] transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:translate-y-0"
      />
    ) : null;

  const content = (
    <>
      {fillLayer}
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </>
  );

  return (
    <div
      ref={btnRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
      data-cursor={cursorLabel}
    >
      {href ? (
        <Link href={href} className={`${baseStyles} ${variantStyles} ${className}`}>
          {content}
        </Link>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          className={`${baseStyles} ${variantStyles} ${
            disabled ? "cursor-not-allowed opacity-50" : ""
          } ${className}`}
        >
          {content}
        </button>
      )}
    </div>
  );
}
