"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

// Register ScrollTrigger immediately if window is defined (for safety, though useEffect handles it mostly)
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function GsapProvider({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    // Configure GSAP
    gsap.config({
      nullTargetWarn: false,
    });
    setIsReady(true);
  }, []);

  return <>{children}</>;
}

// Hook to safely use GSAP timelines
export function useGsapTimeline(
  callback: (tl: gsap.core.Timeline) => void,
  deps: any[] = []
) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    // If reduced motion is enabled, do NOT run GSAP scroll animations
    if (shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          // Default scroll trigger config if needed
        },
      });
      callback(tl);
    });

    return () => ctx.revert();
  }, [shouldReduceMotion, ...deps]);
}
