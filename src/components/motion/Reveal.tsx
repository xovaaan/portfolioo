"use client";

import React, { useRef } from "react";
import { motion, useInView, useAnimation, Variants, useReducedMotion, TargetAndTransition } from "framer-motion";
import { revealVariants, reducedMotionVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: "fadeUp" | "fadeLeft" | "fadeRight" | "scaleIn";
  delay?: number;
  duration?: number;
  width?: "fit-content" | "100%";
  staggerChildren?: number;
}

export const Reveal = ({
  children,
  className,
  variant = "fadeUp",
  delay = 0,
  duration = 0.5,
  width = "fit-content",
  staggerChildren = 0.1,
}: RevealProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const shouldReduceMotion = useReducedMotion();

  const variants = shouldReduceMotion ? reducedMotionVariants : revealVariants[variant];

  // Custom variants to include dynamic delay/stagger
  const customVariants: Variants = {
    hidden: variants.hidden,
    visible: {
      ...(variants.visible as TargetAndTransition),
      transition: {
        ...(variants.visible as TargetAndTransition)?.transition,
        delay: delay,
        duration: duration,
        staggerChildren: staggerChildren,
      },
    },
  };

  return (
    <div ref={ref} className={cn(width === "100%" ? "w-full" : "", className)}>
      <motion.div
        variants={customVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
      >
        {children}
      </motion.div>
    </div>
  );
};
