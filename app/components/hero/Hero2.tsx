"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import HeroIntro from "./HeroIntro";
import HeroName from "./HeroName";
import CursorRevealImage from "../ui/CursorRevealHero";
import MicroSlats from "../ui/MicroSlats";


export default function Hero2() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });


  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-labelledby="hero-title"
      className="
    relative isolate min-h-[100svh] overflow-hidden
    bg-[#5c0000]
    text-neutral-950
    pb-16
    md:pb-0
  "
    >
      <div className="absolute inset-0 h-full w-full">
        <MicroSlats
          preset="swell"
          color="#8B0000"
          glintColor="#FF4444"
          backgroundColor="#080808"
          slatWidth={10}
          slatHeight={10}
          gap={3}
          roundness={0.75}
          interactive
          cursorStrength={1}
          cursorSize={40}
          swirl={0}
          trail={1.4}
          lean={0}
          intro
          scale={1.5}
          speed={0.6}
          direction={250}
          chop={0.55}
          stretch={0}
          glint={0.45}
          contrast={1.25}
          perspective={0.55}
          fog={0.55}
          introDuration={1.5}
          paused={false}
        />
      </div>
      <motion.div
        aria-hidden="true"
        style={{ y: backgroundY }}
        className="absolute -inset-y-[20%] inset-x-0 -z-10 bg-gradient-to-br from-[#400202] via-[#ff1f1b] to-[#5a0808] max-md:transform-none!"
      >
        <div className="absolute top-0 right-0 h-[500px] w-[500px] rounded-full bg-white/10 blur-[120px]" />
      </motion.div>

      {/* Editorial grid */}
      {/* <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)]
          bg-[size:clamp(4rem,8vw,8rem)_clamp(4rem,8vw,8rem)]
          [mask-image:linear-gradient(to_bottom,black_0%,black_75%,transparent_100%)]
        "
      /> */}

      {/* Top framing line */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-x-4 top-0 h-px
          bg-white/20
          sm:inset-x-6
          lg:inset-x-10
        "
      />

      {/* Center editorial line */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute bottom-0 left-1/2
          hidden h-full w-px -translate-x-1/2
          bg-white/[0.08]
          lg:block
        "
      />

      <CursorRevealImage
        baseImage="/heroImg.png"
        revealImage="/heroImg2.png"
        className="z-0"
        radius={110}
        baseOffsetY={8}
      />

      <motion.div
        style={{ y: contentY }}
        className="pointer-events-none absolute inset-0 z-0 max-md:transform-none!"
      >
        <HeroName />
      </motion.div>

      <motion.div
        style={{ y: contentY }}
        className="pointer-events-none absolute inset-0 z-20 max-md:transform-none!"
      >
        <HeroIntro />
      </motion.div>

      {/* Editorial metadata - Updated text color for contrast */}
      <span
        aria-hidden="true"
        className="
          absolute left-4 top-28
          text-[10px] font-medium tracking-[0.25em]
          text-white/40
          sm:left-6
          lg:left-10
        "
      >
        01
      </span>

      <span
        aria-hidden="true"
        className="
          absolute right-4 top-28
          text-[10px] font-medium tracking-[0.25em]
          text-white/40
          sm:right-6
          lg:right-10
        "
      >
        WEB / 26
      </span>

      {/* Bottom gradient fade matching the new bg */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          inset-x-0 bottom-0 z-[15]
          h-[35%]
          bg-gradient-to-t
          from-[#000000]
          via-[#880200ad]
          to-transparent
        "
      />
    </section>
  );
}