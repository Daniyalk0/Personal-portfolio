"use client";

import { motion, useReducedMotion } from "motion/react";
import SectionHeading from "./ui/SectionHeading";

const services = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Responsive, polished interfaces built with React, Next.js, TypeScript, and modern UI patterns.",
    tag: "NEXT.JS / REACT",
    category: "INTERFACE ENGINEERING",
  },
  {
    number: "02",
    title: "Full-Stack Development",
    description:
      "End-to-end web applications with APIs, authentication, databases, payments, and reliable architecture.",
    tag: "FULL-STACK",
    category: "PRODUCT DEVELOPMENT",
  },
  {
    number: "03",
    title: "Backend & APIs",
    description:
      "Backend services, REST APIs, PostgreSQL databases, authentication, validation, and secure data flows.",
    tag: "APIS / DATABASES",
    category: "SERVER ENGINEERING",
  },
  {
    number: "04",
    title: "Interactive Experiences",
    description:
      "Distinctive interfaces brought to life through animation, smooth interactions, and creative frontend techniques.",
    tag: "MOTION / INTERACTION",
    category: "INTERACTION DESIGN",
  },
];

export default function Services() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#000000] px-6 py-16 font-sans text-[#ffefef] md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1600px]">
        {/* Header */}
        <header className="mb-14 border-b border-white/15 pb-6 md:mb-20">
          <div className="mb-12 flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/55">
              03 / Services
            </span>

            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
              Selected Capabilities
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              {/* <motion.h2
                initial={{ opacity: 0, y: reducedMotion ? 0 : 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="text-[clamp(4rem,11vw,11rem)] font-semibold uppercase leading-[0.78] tracking-[-0.075em]"
              >
                Services<span className="text-[#e53935]">.</span>
              </motion.h2> */}

              <SectionHeading title="Services" dot="." />
            </div>

            <div className="lg:col-span-4 lg:pb-2">
              <p className="max-w-sm text-sm leading-[1.8] text-white/50">
                From expressive interfaces to full-stack products, I build
                digital experiences where design and engineering meet.
              </p>
            </div>
          </div>

          <div className="mt-10 flex justify-end">
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
              04 — Core Capabilities
            </span>
          </div>
        </header>

        {/* Service Cards */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
          {services.map((service, index) => (
            <ServiceCard
              key={service.number}
              service={service}
              index={index}
              reducedMotion={!!reducedMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
  reducedMotion,
}: {
  service: (typeof services)[number];
  index: number;
  reducedMotion: boolean;
}) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: reducedMotion ? 0 : 35,
      }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.75,
        delay: reducedMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reducedMotion ? undefined : { y: -4 }}
      className="group relative flex min-h-[200px]  flex-col justify-between overflow-hidden border border-white/15 bg-[#080808] p-6 transition-colors duration-500 hover:border-[#e53935]/60 sm:min-h-[220px] sm:p-8 lg:p-10"
    >
      {/* Hover Background */}
      <motion.div
        aria-hidden
        className="absolute inset-0 origin-bottom bg-[#e53935]"
        initial={{ scaleY: 0 }}
        whileHover={reducedMotion ? undefined : { scaleY: 1 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Top */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#e53935] transition-colors duration-300 group-hover:text-white">
            {service.number}
          </span>

          <span className="h-px w-8 bg-[#e53935] transition-all duration-300 group-hover:w-12 group-hover:bg-white" />
        </div>

        <span className="font-mono text-lg text-[#e53935] transition-all duration-300 group-hover:rotate-45 group-hover:text-white">
          ↗
        </span>
      </div>

      {/* Content */}
      <div className="relative z-10 mt-16">
        <p className="mb-5 font-mono text-[9px] uppercase tracking-[0.2em] text-white/35 transition-colors duration-300 group-hover:text-white/70">
          {service.tag}
        </p>

        <h3 className="max-w-lg text-4xl leading-[0.95] tracking-[-0.045em] text-[#ffefef] transition-colors duration-300 group-hover:text-white sm:text-5xl lg:text-6xl">
          {service.title}
        </h3>

        <p className="mt-6 max-w-md text-sm leading-[1.8] text-white/45 transition-colors duration-300 group-hover:text-white/80">
          {service.description}
        </p>
      </div>

      {/* Footer */}
      <div className="relative z-10 mt-10 flex items-center justify-between border-t border-white/15 pt-5 transition-colors duration-300 group-hover:border-white/40">
        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/35 transition-colors duration-300 group-hover:text-white/70">
          {service.category}
        </span>

        <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#e53935] transition-colors duration-300 group-hover:text-white">
          Capabilities /
        </span>
      </div>
    </motion.article>
  );
}

