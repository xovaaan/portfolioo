"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionBackground } from "@/components/backgrounds/SectionBackground";
import { Logo } from "@/components/Logo";
import { cn } from "@/lib/utils";

const executionSystems = [
  {
    name: "Linear",
    logo: "linear",
    title: "Product Execution Engine",
    description: "Streamlined issue tracking for high-velocity product cycles.",
    chips: [
      "Product cycles",
      "Roadmaps",
      "Issue triage",
      "Sprint planning",
      "Fast feedback loops"
    ],
    gradient: "from-blue-500/10 via-purple-500/5 to-transparent",
    border: "group-hover:border-purple-500/30",
    pathColor: "stroke-purple-500"
  },
  {
    name: "Jira",
    logo: "jira",
    title: "Enterprise Scale Management",
    description: "Robust workflow management for cross-team coordination.",
    chips: [
      "Backlog grooming",
      "Epics & stories",
      "Release planning",
      "Cross-team execution",
      "Process visibility"
    ],
    gradient: "from-blue-500/10 via-cyan-500/5 to-transparent",
    border: "group-hover:border-blue-500/30",
    pathColor: "stroke-blue-500"
  }
];

const principles = [
  "Clarity beats complexity",
  "Small PRs, fast cycles",
  "Visibility creates momentum"
];

export function ProductExecutionSystems() {
  return (
    <section className="py-32 container mx-auto px-4 relative overflow-hidden">
      
      <Reveal>
        <div className="text-center mb-16 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Product Execution Systems
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            I run product execution using industry-standard tools for maximum velocity and clarity.
          </p>
        </div>
      </Reveal>

      <div className="grid lg:grid-cols-2 gap-8 mb-8 relative z-10">
        {executionSystems.map((system, index) => (
          <Reveal 
            key={system.name} 
            delay={index * 0.1}
            className="h-full"
          >
            <motion.div
              className={cn(
                "group relative h-full min-h-[400px] rounded-[24px] overflow-hidden border border-white/10 bg-black/40 backdrop-blur-xl transition-all duration-500",
                system.border
              )}
              whileHover={{ 
                y: -6,
                transition: { duration: 0.3, ease: "easeOut" }
              }}
            >
              {/* Background Gradient */}
              <div className={cn(
                "absolute inset-0 opacity-20 transition-opacity duration-700 group-hover:opacity-40 bg-gradient-to-br",
                system.gradient
              )} />

              <div className="relative z-10 p-8 md:p-10 flex flex-col h-full">
                {/* Header */}
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-white/20 transition-colors">
                      <Logo 
                        name={system.logo} 
                        category="execution" 
                        size="lg" 
                        withGlow 
                        className="text-white"
                      />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{system.name}</h3>
                      <span className="text-zinc-500 text-sm font-medium tracking-wide uppercase">
                        {system.title}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Workflow Path SVG Animation */}
                <div className="absolute top-10 right-10 w-32 h-32 opacity-20 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none hidden md:block">
                   <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                     <motion.path
                       d="M10 50 C 30 50, 30 20, 50 20 C 70 20, 70 80, 90 80"
                       stroke="currentColor"
                       strokeWidth="2"
                       strokeLinecap="round"
                       className={cn("text-white", system.pathColor)}
                       initial={{ pathLength: 0, opacity: 0 }}
                       whileInView={{ pathLength: 1, opacity: 1 }}
                       transition={{ duration: 1.5, ease: "easeInOut" }}
                     />
                     <motion.circle 
                        cx="10" cy="50" r="3" 
                        className="fill-current text-white"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: 0, duration: 0.3 }}
                     />
                     <motion.circle 
                        cx="50" cy="20" r="3" 
                        className="fill-current text-white"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: 0.5, duration: 0.3 }}
                     />
                     <motion.circle 
                        cx="90" cy="80" r="3" 
                        className="fill-current text-white"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        transition={{ delay: 1.2, duration: 0.3 }}
                     />
                   </svg>
                </div>

                {/* Chips */}
                <div className="flex flex-wrap gap-2 mb-auto">
                  {system.chips.map((chip, i) => (
                    <Reveal key={chip} delay={0.2 + (i * 0.05)} variant="scaleIn">
                      <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-zinc-300 group-hover:text-white group-hover:border-white/20 transition-colors">
                        {chip}
                      </span>
                    </Reveal>
                  ))}
                </div>

                {/* Founder Line */}
                <div className="mt-8 pt-6 border-t border-white/5">
                  <p className="text-zinc-400 italic text-sm leading-relaxed">
                    &ldquo;{system.description}&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>

      {/* Execution Principles */}
      <Reveal delay={0.4}>
        <div className="relative z-10 rounded-[24px] bg-zinc-900/80 border border-white/5 p-8 md:p-10 backdrop-blur-md">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <h3 className="text-xl font-bold font-display text-white min-w-fit">
              Execution Principles
            </h3>
            <div className="flex flex-wrap justify-center md:justify-end gap-4 md:gap-8">
              {principles.map((principle, i) => (
                <Reveal key={principle} delay={0.5 + (i * 0.1)} variant="fadeLeft">
                  <div className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
                    <span className="text-zinc-300 font-medium">{principle}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
