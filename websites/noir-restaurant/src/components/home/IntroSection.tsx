"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { gsap, prefersReducedMotion, registerGsapPlugins, useGSAP } from "@/lib/gsap";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealImage } from "@/components/ui/RevealImage";
import { AnimatedButton } from "@/components/ui/AnimatedButton";

export function IntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      registerGsapPlugins();
      if (prefersReducedMotion()) return;

      const copyBlocks = sectionRef.current?.querySelectorAll(".intro-copy");
      if (copyBlocks && copyBlocks.length > 0) {
        gsap.from(copyBlocks, {
          opacity: 0,
          y: 26,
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
          {/* Left: Asymmetric Dual Image Composition */}
          <div className="relative lg:col-span-6">
            <RevealImage
              src="/images/intro-plating.jpg"
              alt="Precision culinary preparation at NOIR"
              aspectClass="aspect-[4/5]"
              parallax
              cursorLabel="CRAFT"
              className="w-full border border-[#C9A86A]/15 sm:w-[88%]"
            />

            <div className="mt-6 w-3/4 border border-[#C9A86A]/25 bg-[#070708] p-2 sm:absolute sm:right-0 sm:-bottom-10 sm:mt-0 sm:w-[48%] lg:-right-6">
              <RevealImage
                src="/images/intro-cellar.jpg"
                alt="NOIR private vintage wine cellar"
                aspectClass="aspect-[4/5]"
                sizes="(max-width: 768px) 60vw, 280px"
                cursorLabel="CELLAR"
              />
            </div>
          </div>

          {/* Right: Editorial Storytelling */}
          <div className="lg:col-span-6 lg:pl-8">
            <SectionHeading
              index="01"
              eyebrow="The Essence"
              title={"BEYOND THE\nORDINARY."}
            />

            <div className="intro-copy mt-8 space-y-5 text-base leading-relaxed text-[#A89F91]">
              <p>
                Conceived as a nocturnal study in shadow, texture, and flavor,
                NOIR strips away excess to leave only what is unforgettable.
                Every plate begins with rare micro-seasonal European harvests,
                cooked over live binchotan embers and finished with classical
                French reductions.
              </p>
              <p>
                Inside our forty-two-seat dining room, time slows to the rhythm
                of poured vintages, hand-thrown stoneware, and quiet theatrical
                precision.
              </p>
            </div>

            <div className="intro-copy mt-10 grid grid-cols-2 gap-6 border-y border-[#C9A86A]/15 py-6">
              <div>
                <span className="font-serif text-3xl font-light text-[#E2C792]">
                  42
                </span>
                <p className="mt-1 text-[11px] tracking-[0.2em] text-[#A89F91] uppercase">
                  Intimate Covers
                </p>
              </div>
              <div>
                <span className="font-serif text-3xl font-light text-[#E2C792]">
                  420+
                </span>
                <p className="mt-1 text-[11px] tracking-[0.2em] text-[#A89F91] uppercase">
                  Cellar Selections
                </p>
              </div>
            </div>

            <div className="intro-copy mt-9">
              <AnimatedButton href="/our-story" variant="outline" cursorLabel="STORY">
                Discover Our Story
                <ArrowRight className="h-4 w-4" />
              </AnimatedButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
