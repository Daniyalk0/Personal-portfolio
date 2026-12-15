"use client";

import React, { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { MaskedReveal } from "@/app/components/ui/Masked-reveal";
import { TextReveal } from "@/app/components/ui/Text-reveal";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headingY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [120, -120],
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full overflow-hidden bg-[#000000] px-6 py-16 font-sans text-[#ffefef] md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Header */}
        <header className="mb-14 border-b border-white/15 pb-6 md:mb-20">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-white/55">
              02 / About
            </span>

            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">
              The Developer / 2026
            </span>
          </div>
        </header>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Heading */}
          <div className="relative border-b border-white/15 pb-12 lg:col-span-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-10">
            <motion.div style={{ y: headingY }}>
              <p className="mb-8 text-[10px] font-mono uppercase tracking-[0.2em] text-[#e53935]">
                A little about myself
              </p>

              <MaskedReveal delay={0.2} duration={1.2} direction="up">
                <h2 className="text-[clamp(4.5rem,10vw,10rem)] font-semibold uppercase leading-[0.78] tracking-[-0.075em]">
                  About
                  <br />
                  <span className="text-red-600">Me.</span>
                </h2>
              </MaskedReveal>

              <div className="mt-12 hidden max-w-xs lg:block">
                <TextReveal
                  text="Curiosity drives the process. Craftsmanship defines the result."
                  highlight="Craftsmanship"
                  highlightClass="text-[#e53935]"
                  className="text-sm leading-relaxed text-white/45"
                />
              </div>
            </motion.div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-7 lg:pl-12">
            {/* Intro */}
            <div className="grid grid-cols-1 gap-10 py-10 md:grid-cols-[1fr_220px] md:gap-12 md:py-0">
              <div className="flex flex-col justify-between">
                <MaskedReveal delay={0.35} duration={1.2} direction="up">
                  <p className="max-w-xl font-serif text-2xl italic leading-tight text-[#ffefef] sm:text-3xl md:text-4xl">
                    I build digital experiences that balance thoughtful design
                    with meaningful functionality.
                  </p>
                </MaskedReveal>

                <div className="mt-10 max-w-lg md:mt-16">
                  <TextReveal
                    text="I'm Daniyal, a developer interested in building products from the ground up. My work spans frontend engineering, backend systems, and AI-powered applications. I enjoy solving problems, exploring new technologies, and turning ideas into reliable digital products."
                    highlight="frontend engineering backend systems AI-powered applications"
                    highlightClass="text-[#e53935] font-medium"
                    className="text-sm leading-[1.9] text-white/50 sm:text-base"
                  />
                </div>
              </div>

              {/* Portrait */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative aspect-[3/4] overflow-hidden bg-[#171313]"
              >
                <Image
                  src="/daniyal-portrait.png"
                  alt="Daniyal"
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 220px"
                  className="object-cover grayscale transition-transform duration-700 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4">
                  <p className="text-[9px] font-mono uppercase tracking-[0.2em] text-white/80">
                    Daniyal Khan
                  </p>
                  <p className="mt-1 text-[8px] font-mono uppercase tracking-[0.15em] text-[#e53935]">
                    Developer / 2026
                  </p>
                </div>
              </motion.div>
            </div>

            {/* Divider */}
            <div className="my-2 border-t border-white/15" />

            {/* Bottom Information */}
            <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 md:py-12">
              <div>
                <span className="mb-4 block text-[9px] font-mono uppercase tracking-[0.2em] text-[#e53935]">
                  01 / Approach
                </span>

                <p className="max-w-xs text-sm leading-relaxed text-white/50">
                  I value clean architecture, purposeful interfaces, and
                  solutions that work beyond the surface.
                </p>
              </div>

              <div>
                <span className="mb-4 block text-[9px] font-mono uppercase tracking-[0.2em] text-[#e53935]">
                  02 / Interests
                </span>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Frontend",
                    "Full Stack",
                    "Backend",
                    "Artificial Intelligence",
                    "Product Development",
                  ].map((item) => (
                    <span
                      key={item}
                      className="border border-white/15 px-3 py-2 text-[9px] font-mono uppercase tracking-[0.12em] text-white/60 transition-colors duration-300 hover:border-[#e53935] hover:text-[#e53935]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Closing Statement */}
        <div className="mt-10 border-t border-white/15 pt-8 md:mt-16 md:pt-12">
          <TextReveal
            text="Good software is not just built. It is considered, refined, and crafted."
            highlight="considered, refined, and crafted"
            highlightClass="text-red-600"
            className="max-w-5xl font-serif text-2xl italic leading-tight text-[#ffefef] sm:text-3xl md:text-5xl"
          />
        </div>
      </div>
    </section>
  );
}
