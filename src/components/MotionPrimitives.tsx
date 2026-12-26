"use client";

import { motion, MotionConfig, type Variants } from "motion/react";
import type { ReactNode } from "react";

/** Calm, modern deceleration curve tailored for a healthcare brand. */
export const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

/** Viewport trigger shared across scroll reveals — "some" avoids tall mobile blocks staying hidden. */
export const VIEWPORT_ONCE = { once: true, amount: "some" as const };

/** Global motion configuration respecting OS reduced-motion preferences. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_SMOOTH },
  },
};

export function FadeIn({
  children,
  className = "",
  delay = 0,
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.55, delay, ease: EASE_SMOOTH }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const staggerContainer = (stagger: number, delayChildren: number): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: stagger,
      delayChildren,
    },
  },
});

export function StaggerGroup({
  children,
  className = "",
  stagger = 0.06,
  delay = 0,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  as?: "div" | "ul" | "ol";
}) {
  const Component = as === "ul" ? motion.ul : as === "ol" ? motion.ol : motion.div;
  return (
    <Component
      variants={staggerContainer(stagger, delay)}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      className={className}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className = "",
  as = "div",
  hoverLift = false,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
  hoverLift?: boolean;
}) {
  const Component = as === "li" ? motion.li : as === "article" ? motion.article : motion.div;
  return (
    <Component
      variants={fadeUpVariants}
      whileHover={hoverLift ? { y: -4, transition: { duration: 0.25, ease: EASE_SMOOTH } } : undefined}
      className={className}
    >
      {children}
    </Component>
  );
}
