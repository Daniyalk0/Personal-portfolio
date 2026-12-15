"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useAnimationControls,
} from "framer-motion";
import { useEffect, useRef } from "react";

interface CursorRevealImageProps {
  baseImage: string;
  revealImage: string;
  className?: string;
  radius?: number;
  baseOffsetY?: number;
}

export default function CursorRevealImage({
  baseImage,
  revealImage,
  className = "",
  radius = 110,
  baseOffsetY = 8,
}: CursorRevealImageProps) {
  const imageRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(-200);
  const reveal = useMotionValue(0);

  const floatControls = useAnimationControls();

  useEffect(() => {
    floatControls.start({
      y: [0, -8, 0],
      rotate: [0, 0.5, 0, -0.5, 0],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      },
    });
  }, [floatControls]);

  const x = useSpring(mouseX, {
    stiffness: 180,
    damping: 26,
    mass: 0.5,
  });

  const y = useSpring(mouseY, {
    stiffness: 180,
    damping: 26,
    mass: 0.5,
  });

  const opacity = useSpring(reveal, {
    stiffness: 160,
    damping: 25,
  });

  const mask = useMotionTemplate`
    radial-gradient(
      circle ${radius}px at ${x}px ${y}px,
      black 0%,
      black 65%,
      transparent 100%
    )
  `;

  const handleHeroEnter = () => {
    floatControls.stop();
  };

  const handleHeroLeave = () => {
    floatControls.start({
      y: [0, -18, 0],
      rotate: [0, 1.2, 0, -1.2, 0],
      transition: {
        duration: 3.5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    });
  };

  useEffect(() => {
    const image = imageRef.current;
    const hero = image?.closest("section");

    if (!hero || !image) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      const rect = image.getBoundingClientRect();

      mouseX.set(event.clientX - rect.left);
      mouseY.set(event.clientY - rect.top);
    };

    const handleEnter = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      reveal.set(1);
    };

    const handleLeave = () => {
      reveal.set(0);
    };

    hero.addEventListener("pointermove", handleMove);
    hero.addEventListener("pointerenter", handleEnter);
    hero.addEventListener("pointerleave", handleLeave);

    return () => {
      hero.removeEventListener("pointermove", handleMove);
      hero.removeEventListener("pointerenter", handleEnter);
      hero.removeEventListener("pointerleave", handleLeave);
    };
  }, [mouseX, mouseY, reveal]);

  return (
    <motion.div
      animate={floatControls}
      ref={imageRef}
      className={`pointer-events-none absolute inset-0 flex items-center justify-center ${className}`}
    >
      {/* Grayscale base image */}
      <img
        src={baseImage}
        alt=""
        draggable={false}
        style={{
          transform: `translateY(${baseOffsetY}px)`,
        }}
        className="absolute inset-0 h-full w-full object-contain -top-4"
      />

      {/* Colored image revealed through cursor mask */}
      <motion.img
        src={revealImage}
        alt=""
        draggable={false}
        style={{
          maskImage: mask,
          WebkitMaskImage: mask,
          opacity,
        }}
        className="absolute inset-0 h-full w-full object-contain"
      />
    </motion.div>
  );
}
