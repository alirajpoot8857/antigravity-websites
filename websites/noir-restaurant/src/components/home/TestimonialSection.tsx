"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function TestimonialSection() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section className="relative border-t border-[#C9A86A]/12 bg-[#09090B] py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            index="05"
            eyebrow="Reflections"
            title={"VOICES FROM\nTHE TABLE."}
          />

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#C9A86A]/35 text-[#F4EFE6] transition-colors hover:border-[#C9A86A] hover:bg-[#C9A86A] hover:text-[#070708]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center border border-[#C9A86A]/35 text-[#F4EFE6] transition-colors hover:border-[#C9A86A] hover:bg-[#C9A86A] hover:text-[#070708]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="relative mt-14 border border-[#C9A86A]/20 bg-[#0E0E11] p-8 sm:p-14">
          {/* Oversized Quotation Mark */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-4 left-6 font-serif text-8xl leading-none text-[#C9A86A]/20 select-none sm:top-6 sm:left-10 sm:text-9xl"
          >
            “
          </span>

          <div className="relative z-10 min-h-[190px] sm:min-h-[160px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              >
                <p className="pt-6 font-serif text-xl leading-relaxed font-light text-[#F4EFE6] sm:text-3xl sm:leading-snug">
                  {current.quote}
                </p>

                <div className="mt-8 flex flex-col justify-between gap-3 border-t border-[#C9A86A]/15 pt-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="text-sm font-medium tracking-[0.18em] text-[#C9A86A] uppercase">
                      {current.author}
                    </p>
                    <p className="mt-1 text-xs text-[#A89F91]">{current.context}</p>
                  </div>
                  <span className="font-mono text-xs tracking-[0.24em] text-[#F4EFE6]/80 uppercase">
                    {current.rating}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide Dots */}
          <div className="mt-8 flex items-center gap-2">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`View review ${idx + 1}`}
                className={`h-1 transition-all duration-300 ${
                  idx === index ? "w-10 bg-[#C9A86A]" : "w-4 bg-[#C9A86A]/25"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
