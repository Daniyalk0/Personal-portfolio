"use client";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { useRef } from "react";
import { MaskedReveal } from "./Masked-reveal";
// import { MaskedReveal } from "@/components/MaskedReveal";

interface SectionHeadingProps {
  title: string;
  highlight?: string;
  delay?: number;
  duration?: number;
  dot?: string;
}

export default function SectionHeading({
  title,
  highlight,
  delay = 0.2,
  duration = 1.2,
  dot,
}: SectionHeadingProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

   const headingY = useTransform(
  scrollYProgress,
  [0, 1],
  reducedMotion ? [0, 0] : [-100, 100],
);
  

  return (
    <section ref={sectionRef}>
      <motion.div
        style={{
          y: headingY,
        }}
        className="max-md:!transform-none"
      >
        <MaskedReveal delay={delay} duration={duration} direction="up">
          <h2 className="text-[clamp(4.5rem,10vw,10rem)] font-semibold uppercase leading-[0.78] tracking-[-0.075em]">
            {title}
            <span className="text-red-600">{dot}</span>
            <br />
            <span className="text-red-600">{highlight}</span>
          </h2>
        </MaskedReveal>
      </motion.div>
    </section>
  );
}
