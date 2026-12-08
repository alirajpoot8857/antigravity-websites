"use client";

import Image from "next/image";
import Link from "next/link";
import type { Dish } from "@/data/menu";

interface DishCardProps {
  dish: Dish;
  className?: string;
}

export function DishCard({ dish, className = "" }: DishCardProps) {
  return (
    <article
      className={`group relative flex flex-col border border-[#C9A86A]/15 bg-[#0E0E11] transition-colors duration-500 hover:border-[#C9A86A]/45 ${className}`}
      data-cursor="TASTE"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#151519]">
        <Image
          src={dish.image}
          alt={dish.name}
          fill
          sizes="(max-width: 768px) 85vw, (max-width: 1200px) 45vw, 340px"
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E0E11] via-transparent to-black/20 opacity-85" />

        {dish.courseNumber ? (
          <span className="absolute top-4 left-4 border border-[#C9A86A]/40 bg-[#070708]/80 px-2.5 py-1 font-mono text-[10px] tracking-[0.25em] text-[#C9A86A] backdrop-blur-sm">
            COURSE {dish.courseNumber}
          </span>
        ) : null}

        <span className="absolute top-4 right-4 font-serif text-xl font-light text-[#F4EFE6]">
          ${dish.price}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] tracking-[0.26em] text-[#C9A86A] uppercase">
            <span>{dish.category}</span>
            {dish.dietary?.[0] ? (
              <span className="text-[#A89F91]">{dish.dietary[0]}</span>
            ) : null}
          </div>

          <h3 className="mt-2.5 font-serif text-2xl font-light tracking-wide text-[#F4EFE6] transition-colors duration-300 group-hover:text-[#E2C792]">
            {dish.name}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#A89F91]">
            {dish.description}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-[#C9A86A]/15 pt-4">
          <span className="text-[11px] tracking-[0.2em] text-[#6E675D] uppercase">
            Signature Selection
          </span>
          <Link
            href="/menu"
            className="text-[11px] tracking-[0.22em] text-[#C9A86A] uppercase transition-colors hover:text-[#F4EFE6]"
          >
            View Menu →
          </Link>
        </div>
      </div>
    </article>
  );
}
