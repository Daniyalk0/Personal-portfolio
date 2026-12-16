
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import SectionHeading from "./ui/SectionHeading";

const techGroups = [
  {
    number: "01",
    title: "Frontend",
    description: "Interfaces built for clarity, performance and interaction.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    number: "02",
    title: "Backend",
    description: "Building reliable systems and application logic.",
    technologies: ["Node.js", "Express.js", "Python", "FastAPI"],
  },
  {
    number: "03",
    title: "Database",
    description: "Structuring, storing and managing application data.",
    technologies: ["PostgreSQL", "MongoDB", "Redis"],
  },
  {
    number: "04",
    title: "AI / Engineering",
    description: "Exploring intelligent systems and AI-powered products.",
    technologies: ["LLMs", "RAG", "Groq API"],
  },
];

export default function TechStack() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % techGroups.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-black px-4 pt-16 pb-2 text-[#ffefef] md:px-10"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute right-0 top-0 h-[450px] w-[450px] rounded-full bg-red-900/10 blur-[140px]" />

      <div className="relative mx-auto max-w-8xl">
        {/* Header */}
        <div className="mb-20 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.3em] text-[#e53935]">
              03 / The toolkit
            </p>

            <SectionHeading title="Crafts" dot="." />
          </div>

          <p className="max-w-xs text-sm leading-relaxed text-white/40">
            Technologies, tools and systems I work with to turn ideas into
            functional digital experiences.
          </p>
        </div>

        {/* Interactive categories */}
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          {/* Category navigation */}
          <div className="border-t border-white/15">
            {techGroups.map((group, index) => (
              <button
                key={group.number}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                className="group relative flex w-full items-center gap-5 border-b border-white/15 py-7 text-left"
              >
                <span className="font-mono text-[10px] text-red-600">
                  {group.number}
                </span>

                <span
                  className={`text-2xl tracking-tight transition-colors duration-300 md:text-3xl ${
                    active === index
                      ? "text-[#ffefef]"
                      : "text-white/30 group-hover:text-white/70"
                  }`}
                >
                  {group.title}
                </span>

                <span className="ml-auto text-sm text-red-600">
                  {active === index ? "↗" : "+"}
                </span>

                {active === index && (
                  <motion.div
                    layoutId="active-tech-line"
                    className="absolute bottom-0 left-0 h-px w-full origin-left bg-red-600"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Active category display */}
          <div className="relative flex min-h-[340px] flex-col justify-center overflow-hidden border border-white/10 bg-[#090707] p-8 md:p-12">
            <motion.div
              animate={{ opacity: [0.15, 0.35, 0.15], scale: [1, 1.15, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-red-800/30 blur-[90px]"
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -10, filter: "blur(5px)" }}
                transition={{ duration: 0.35 }}
                className="relative"
              >
                <span className="font-mono text-xs tracking-[0.25em] text-red-600">
                  EXPERTISE / {techGroups[active].number}
                </span>

                <h3 className="mt-6 text-4xl tracking-tight md:text-6xl">
                  {techGroups[active].title}
                  <span className="text-red-600">.</span>
                </h3>

                <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/40">
                  {techGroups[active].description}
                </p>

                <div className="mt-12 flex flex-wrap gap-3">
                  {techGroups[active].technologies.map((tech, index) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.08 }}
                      className="border border-white/15 px-4 py-3 font-mono text-xs text-white/70 transition-colors duration-300 hover:border-red-600 hover:text-red-500"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <span className="absolute bottom-5 right-6 font-mono text-[9px] tracking-widest text-white/20">
              SELECT / EXPLORE
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 flex items-center justify-between border-t border-white/15 pt-7">
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/30">
            Always learning. Always building.
          </p>

          <span className="font-mono text-xs text-red-600">2026 ©</span>
        </div>
      </div>
    </section>
  );
}
