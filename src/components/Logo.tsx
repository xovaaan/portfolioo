"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type LogoCategory = "ai-coding" | "deployment" | "vibe" | "business" | "dev" | "execution";
export type LogoSize = "sm" | "md" | "lg";

interface LogoProps {
  name: string;
  category: LogoCategory;
  size?: LogoSize;
  className?: string;
  withGlow?: boolean;
  withFloat?: boolean;
  delay?: number;
}

const sizeClasses: Record<LogoSize, string> = {
  sm: "w-6 h-6",
  md: "w-8 h-8",
  lg: "w-12 h-12",
};

const PNG_LOGOS = ["google-workspace", "bamboohr", "gusto", "microsoft-office", "jira", "linear", "antigravity"];
const JPG_LOGOS = ["emergent", "bloom"];
const FULL_COLOR_SVGS = ["lovable", "trae"];

export function Logo({
  name,
  category,
  size = "md",
  className,
  withGlow = false,
  withFloat = false,
  delay = 0,
}: LogoProps) {
  // Random rotation direction for organic feel
  const rotateDir = React.useMemo(() => (Math.random() > 0.5 ? 1 : -1), []);
  
  let extension = "svg";
  if (PNG_LOGOS.includes(name)) extension = "png";
  if (JPG_LOGOS.includes(name)) extension = "jpg";
  
  const isImage = ["png", "jpg"].includes(extension) || FULL_COLOR_SVGS.includes(name);

  return (
    <motion.div
      className={cn("relative flex items-center justify-center group", className)}
      initial={{ opacity: 0, scale: 0.92 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay, duration: 0.5, ease: "easeOut" }}
    >
      {/* Glow Effect */}
      {withGlow && (
        <motion.div
          className="absolute inset-0 rounded-full bg-current opacity-0 blur-md"
          whileHover={{ opacity: 0.4 }}
          transition={{ duration: 0.3 }}
        />
      )}

      {/* Logo Container with Float & Hover */}
      <motion.div
        className={cn("relative z-10", !isImage && "bg-current", sizeClasses[size])}
        style={isImage ? {
            backgroundImage: `url(/logos/${category}/${name}.${extension})`,
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
            backgroundPosition: "center",
        } : {
          maskImage: `url(/logos/${category}/${name}.${extension})`,
          maskSize: "contain",
          maskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskImage: `url(/logos/${category}/${name}.${extension})`,
          WebkitMaskSize: "contain",
          WebkitMaskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
        }}
        animate={
          withFloat
            ? {
                y: [-2, 2, -2],
              }
            : undefined
        }
        transition={
          withFloat
            ? {
                duration: 6,
                ease: "easeInOut",
                repeat: Infinity,
                delay: Math.random() * 2, // Randomize start time
              }
            : undefined
        }
        whileHover={{
          scale: 1.04,
          rotate: 1.5 * rotateDir,
          transition: { duration: 0.2 },
        }}
      />
    </motion.div>
  );
}
