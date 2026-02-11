"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";

type BackgroundTheme = 
  | "grid" 
  | "noise" 
  | "aurora" 
  | "stars" 
  | "mesh" 
  | "radar" 
  | "codeRain"
  | "blueprint"
  | "sparkles";

interface SectionBackgroundProps {
  theme: BackgroundTheme;
  className?: string;
}

export function SectionBackground({ theme, className }: SectionBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      // Theme-specific GSAP animations
      switch (theme) {
        case "aurora":
          gsap.to(".aurora-blob", {
            y: "random(-50, 50)",
            x: "random(-50, 50)",
            duration: "random(10, 20)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: {
              amount: 5,
              from: "random"
            }
          });
          break;

        case "grid":
          // Parallax grid movement handled via ScrollTrigger in parent or just continuous loop here
          gsap.to(".grid-line", {
            y: "100%",
            duration: 10,
            ease: "none",
            repeat: -1,
            modifiers: {
              y: gsap.utils.unitize((y) => parseFloat(y) % 100) // Loop
            }
          });
          break;

        case "stars":
          gsap.utils.toArray<HTMLElement>(".star").forEach((star) => {
            gsap.to(star, {
              y: `-=${Math.random() * 100 + 50}`,
              opacity: Math.random(),
              duration: Math.random() * 10 + 10,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
            });
          });
          break;
          
        case "mesh":
          gsap.to(".mesh-beam", {
            x: "100%",
            y: "100%",
            duration: 15,
            repeat: -1,
            ease: "none",
            stagger: 5
          });
          break;
          
        case "radar":
          gsap.to(".radar-circle", {
            scale: 2,
            opacity: 0,
            duration: 4,
            repeat: -1,
            ease: "power1.out",
            stagger: 1
          });
          break;
          
        case "codeRain":
          gsap.to(".code-line", {
            y: "100vh",
            duration: "random(5, 10)",
            repeat: -1,
            ease: "none",
            stagger: 0.5
          });
          break;

        case "blueprint":
          // Dashed lines moving slowly
          gsap.to(".dashed-line", {
            x: "100%",
            duration: 20,
            repeat: -1,
            ease: "none",
            modifiers: {
              x: gsap.utils.unitize((x) => parseFloat(x) % 100)
            }
          });
          
          // Node dots drifting
          gsap.to(".node-dot", {
            y: "random(-20, 20)",
            x: "random(-20, 20)",
            duration: "random(3, 6)",
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            stagger: 0.5
          });
          break;

        case "sparkles":
          // Twinkle effect
          gsap.utils.toArray<HTMLElement>(".sparkle").forEach((sparkle) => {
             gsap.to(sparkle, {
                opacity: "random(0.2, 1)",
                scale: "random(0.5, 1.2)",
                duration: "random(1, 3)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: Math.random() * 2
             });
             
             // Gentle floating
             gsap.to(sparkle, {
               y: `random(-20, 20)`,
               x: `random(-20, 20)`,
               duration: "random(5, 10)",
               repeat: -1,
               yoyo: true,
               ease: "sine.inOut",
               delay: Math.random() * 5
             });
          });
          break;
      }
    }, containerRef);

    return () => ctx.revert();
  }, [theme, shouldReduceMotion]);

  // Render different structures based on theme
  const renderThemeContent = () => {
    switch (theme) {
      case "aurora":
        return (
          <>
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-purple-900/20 blur-[100px] aurora-blob" />
            <div className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-900/20 blur-[100px] aurora-blob" />
            <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[100px] aurora-blob" />
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] mix-blend-overlay" />
          </>
        );

      case "grid":
        return (
          <>
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:80px_80px] grid-move" />
            {/* Glow lines could be added here */}
          </>
        );

      case "stars":
        return (
          <div className="absolute inset-0 overflow-hidden">
            {/* 
              Fixed seed generation to prevent hydration mismatches.
              These values are static so server and client render the same output.
            */}
            {Array.from({ length: 20 }).map((_, i) => {
              // Deterministic pseudo-random positions based on index
              const top = ((i * 13 + 7) % 100); 
              const left = ((i * 29 + 11) % 100);
              const scale = 0.5 + ((i * 3) % 5) / 10;
              
              return (
                <div
                  key={i}
                  className="star absolute w-1 h-1 bg-white rounded-full opacity-20"
                  style={{
                    top: `${top}%`,
                    left: `${left}%`,
                    transform: `scale(${scale})`
                  }}
                />
              );
            })}
          </div>
        );

      case "mesh":
        return (
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-black via-zinc-950 to-black" />
            <div className="mesh-beam absolute top-[-50%] left-[-50%] w-[200%] h-[20px] bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent -rotate-45 blur-xl" />
            <div className="mesh-beam absolute top-[-50%] left-[-30%] w-[200%] h-[10px] bg-gradient-to-r from-transparent via-purple-500/10 to-transparent -rotate-45 blur-lg" />
          </div>
        );

      case "noise":
        return (
          <>
            <div className="absolute inset-0 bg-zinc-950" />
            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.05]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
          </>
        );

      case "radar":
        return (
          <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
             {Array.from({ length: 3 }).map((_, i) => (
               <div 
                 key={i}
                 className="radar-circle absolute w-[300px] h-[300px] border border-cyan-500/10 rounded-full opacity-0"
               />
             ))}
          </div>
        );

      case "codeRain":
        return (
          <div className="absolute inset-0 overflow-hidden opacity-20">
             {Array.from({ length: 10 }).map((_, i) => (
               <div 
                 key={i}
                 className="code-line absolute w-[1px] h-[100px] bg-gradient-to-b from-transparent via-green-500/50 to-transparent"
                 style={{
                   left: `${i * 10 + 5}%`,
                   top: -150
                 }}
               />
             ))}
          </div>
        );

      case "blueprint":
        return (
          <>
            <div className="absolute inset-0 bg-slate-950" />
            {/* Blueprint Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
            
            {/* Moving Dashed Lines */}
            <div className="absolute inset-0 overflow-hidden opacity-10">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={`h-${i}`}
                  className="dashed-line absolute h-[1px] w-full bg-gradient-to-r from-transparent via-blue-400 to-transparent border-t border-dashed border-blue-400/50"
                  style={{ top: `${20 + i * 15}%` }}
                />
              ))}
            </div>

            {/* Node Dots */}
            <div className="absolute inset-0 overflow-hidden">
              {Array.from({ length: 8 }).map((_, i) => {
                 // Deterministic positions
                 const top = ((i * 17 + 5) % 80) + 10;
                 const left = ((i * 23 + 3) % 90) + 5;
                 return (
                   <div
                     key={i}
                     className="node-dot absolute w-2 h-2 rounded-full bg-blue-500/20 border border-blue-400/40"
                     style={{ top: `${top}%`, left: `${left}%` }}
                   />
                 );
              })}
            </div>
            
            {/* Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black opacity-80" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50" />
          </>
        );

      case "sparkles":
        return (
          <div className="absolute inset-0 overflow-hidden">
             {/* Base subtle grid */}
             <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:60px_60px]" />
             
             {/* Sparkles */}
             {Array.from({ length: 30 }).map((_, i) => {
               // Deterministic positions
               const top = ((i * 19 + 7) % 90) + 5;
               const left = ((i * 31 + 11) % 90) + 5;
               
               return (
                 <div
                   key={i}
                   className="sparkle absolute"
                   style={{ top: `${top}%`, left: `${left}%` }}
                 >
                   {/* Star shape using CSS */}
                   <div className="w-1 h-4 bg-white/40 blur-[1px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                   <div className="w-4 h-1 bg-white/40 blur-[1px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                   <div className="w-1 h-1 bg-white rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 shadow-[0_0_8px_2px_rgba(255,255,255,0.4)]" />
                 </div>
               );
             })}
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div ref={containerRef} className={cn("absolute inset-0 -z-10 overflow-hidden pointer-events-none select-none", className)}>
      {renderThemeContent()}
    </div>
  );
}
