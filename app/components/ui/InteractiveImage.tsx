"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect, useRef } from "react";

type InteractiveImageProps = {
  src: string;
  alt: string;
  className?: string;
  imageClassName?: string;
  intensity?: number;
};

const springConfig = {
  stiffness: 180,
  damping: 24,
  mass: 0.6,
};

export default function InteractiveImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  intensity = 1,
}: InteractiveImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);
  const hover = useMotionValue(0);
  const smoothHover = useSpring(hover, springConfig);

  const rotateX = useTransform(
    smoothY,
    [-1, 1],
    [4 * intensity, -4 * intensity],
  );
  const rotateY = useTransform(
    smoothX,
    [-1, 1],
    [-4 * intensity, 4 * intensity],
  );
  const imageX = useTransform(
    smoothX,
    [-1, 1],
    [5 * intensity, -5 * intensity],
  );
  const imageY = useTransform(
    smoothY,
    [-1, 1],
    [5 * intensity, -5 * intensity],
  );
  const spotlightLeft = useTransform(smoothX, [-1, 1], ["0%", "100%"]);
  const spotlightTop = useTransform(smoothY, [-1, 1], ["0%", "100%"]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const section = container.closest("section") ?? container;
    const reset = () => {
      pointerX.set(0);
      pointerY.set(0);
      hover.set(0);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || shouldReduceMotion) return;

      const sectionBounds = section.getBoundingClientRect();
      const imageBounds = container.getBoundingClientRect();
      if (!sectionBounds.width || !sectionBounds.height) return;

      const imageCenterX = imageBounds.left + imageBounds.width / 2;
      const imageCenterY = imageBounds.top + imageBounds.height / 2;
      const horizontalRange = Math.max(
        imageCenterX - sectionBounds.left,
        sectionBounds.right - imageCenterX,
      );
      const verticalRange = Math.max(
        imageCenterY - sectionBounds.top,
        sectionBounds.bottom - imageCenterY,
      );
      if (!horizontalRange || !verticalRange) return;

      const clamp = (value: number) => Math.max(-1, Math.min(1, value));
      pointerX.set(clamp((event.clientX - imageCenterX) / horizontalRange));
      pointerY.set(clamp((event.clientY - imageCenterY) / verticalRange));
      hover.set(1);
    };

    section.addEventListener("pointermove", handlePointerMove, true);
    section.addEventListener("pointerleave", reset, true);
    if (shouldReduceMotion) reset();

    return () => {
      section.removeEventListener("pointermove", handlePointerMove, true);
      section.removeEventListener("pointerleave", reset, true);
    };
  }, [hover, pointerX, pointerY, shouldReduceMotion]);

  return (
    <div
      ref={containerRef}
      className={`relative block overflow-hidden ${className}`}
      style={{ perspective: 1000 }}
    >
      <motion.img
        src={src}
        alt={alt}
        className={`block h-auto w-full ${imageClassName}`}
        style={{
          rotateX,
          rotateY,
          x: imageX,
          y: imageY,
          transformPerspective: 1000,
        }}
        draggable={false}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: spotlightLeft,
          top: spotlightTop,
          opacity: smoothHover,
          background:
            "radial-gradient(circle, rgba(255,255,255,0.16), transparent 70%)",
        }}
      />
    </div>
  );
}
