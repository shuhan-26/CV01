"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

type ActionClapperProps = {
  targetId: string;
};

export function HeroSpotlight() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const opacity = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 28 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 28 });
  const smoothOpacity = useSpring(opacity, { stiffness: 65, damping: 26 });
  const background = useMotionTemplate`radial-gradient(440px circle at ${smoothX}px ${smoothY}px, rgba(212, 157, 91, ${smoothOpacity}), transparent 72%)`;
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;

    const handlePointerMove = (event: PointerEvent) => {
      const bounds = spotlightRef.current?.parentElement?.getBoundingClientRect();
      if (!bounds) return;

      const isInside =
        event.clientX >= bounds.left &&
        event.clientX <= bounds.right &&
        event.clientY >= bounds.top &&
        event.clientY <= bounds.bottom;

      opacity.set(isInside ? 1 : 0);
      if (isInside) {
        pointerX.set(event.clientX - bounds.left);
        pointerY.set(event.clientY - bounds.top);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [opacity, pointerX, pointerY, prefersReducedMotion]);

  return (
    <motion.div
      ref={spotlightRef}
      className="hero-spotlight"
      style={{ background }}
      aria-hidden="true"
    />
  );
}

export function ActionClapper({ targetId }: ActionClapperProps) {
  const [isSlamming, setIsSlamming] = useState(false);
  const didScroll = useRef(false);
  const prefersReducedMotion = useReducedMotion();
  const duration = prefersReducedMotion ? 0 : 0.22;

  const handleClapperComplete = () => {
    if (!isSlamming || didScroll.current) return;

    didScroll.current = true;
    document.getElementById(targetId)?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
    setIsSlamming(false);
  };

  return (
    <motion.button
      className="action-clapper"
      type="button"
      disabled={isSlamming}
      onClick={() => {
        didScroll.current = false;
        setIsSlamming(true);
      }}
      animate={{ scale: isSlamming ? 0.98 : 1, y: isSlamming ? 2 : 0 }}
      transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="clapper-graphic" aria-hidden="true">
        <motion.span
          className="clapper-top"
          initial={false}
          animate={{ rotate: isSlamming ? 0 : -8 }}
          transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={handleClapperComplete}
        />
        <span className="clapper-base" />
      </span>
      <span className="clapper-copy">
        <span>ACTION</span>
        <strong>翻开剧本</strong>
      </span>
    </motion.button>
  );
}
