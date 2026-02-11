"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionBackground } from "@/components/backgrounds/SectionBackground";
import { cn } from "@/lib/utils";
import { hoverVariants } from "@/lib/motion";
import { Logo, LogoCategory } from "@/components/Logo";

const workflows = [
  {
    title: "AI-Native Coding Workflow",
    description: "AI-first development workflow that turns ideas into production code at speed.",
    tools: [
      { name: "Cursor", category: "ai-coding", logo: "cursor" },
      { name: "Antigravity", category: "ai-coding", logo: "antigravity" },
      { name: "Windsurf", category: "ai-coding", logo: "windsurf" },
      { name: "Claude Code", category: "ai-coding", logo: "claude" },
      { name: "Trae", category: "ai-coding", logo: "trae" }
    ] as const,
    gradient: "from-blue-500/20 via-cyan-500/20 to-teal-500/20",
    border: "group-hover:border-cyan-500/50",
    align: "left"
  },
  {
    title: "Shipping & Deployment Workflow",
    description: "Shipping continuously with preview environments and clean deployment pipelines.",
    tools: [
      { name: "Vercel", category: "deployment", logo: "vercel" },
      { name: "GitHub", category: "deployment", logo: "github" }
    ] as const,
    gradient: "from-zinc-500/20 via-white/10 to-zinc-500/20",
    border: "group-hover:border-white/50",
    align: "right"
  },
  {
    title: "Vibe Coding & Rapid Ideation",
    description: "Exploring ideas fast before committing engineering time.",
    tools: [
      { name: "Lovable", category: "vibe", logo: "lovable" },
      { name: "Emergent", category: "vibe", logo: "emergent" },
      { name: "Bloom", category: "vibe", logo: "bloom" },
      { name: "Bolt", category: "vibe", logo: "bolt" }
    ] as const,
    gradient: "from-pink-500/20 via-purple-500/20 to-indigo-500/20",
    border: "group-hover:border-pink-500/50",
    align: "left"
  }
];

export function CodingWorkflows() {
  return (
    <section className="py-32 container mx-auto px-4 relative overflow-hidden">
      <SectionBackground theme="mesh" />
      
      <Reveal>
        <h2 className="text-4xl md:text-5xl font-bold font-display mb-16 text-center">
          My Coding Workflows
        </h2>
      </Reveal>

      <div className="flex flex-col gap-8">
        {workflows.map((workflow, index) => (
          <Reveal 
            key={index} 
            variant={index % 2 === 0 ? "fadeRight" : "fadeLeft"}
            delay={index * 0.1}
            className="w-full"
          >
            <motion.div
              variants={hoverVariants.card}
              whileHover="hover"
              className={cn(
                "group relative min-h-[400px] rounded-[32px] overflow-hidden border border-white/10 bg-black/40 backdrop-blur-xl hover:border-white/20 transition-all duration-500 perspective-1000",
                workflow.border
              )}
            >
              {/* Background Gradient */}
              <div className={cn(
                "absolute inset-0 opacity-20 transition-opacity duration-700 group-hover:opacity-40 bg-gradient-to-br",
                workflow.gradient
              )} />
              
              {/* Content Container */}
              <div className="relative z-10 p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center h-full">
                {/* Text Side */}
                <div className={cn(
                  "flex flex-col gap-6",
                  workflow.align === "right" ? "md:order-2" : "md:order-1"
                )}>
                  <h3 className="text-3xl md:text-4xl font-bold font-display text-white">
                    {workflow.title}
                  </h3>
                  <p className="text-xl text-zinc-400 leading-relaxed max-w-lg">
                    {workflow.description}
                  </p>
                </div>

                {/* Tools Side */}
                <div className={cn(
                  "relative",
                  workflow.align === "right" ? "md:order-1" : "md:order-2"
                )}>
                  <div className="grid grid-cols-2 gap-4">
                    {workflow.tools.map((tool, i) => (
                      <motion.div
                        key={tool.name}
                        variants={hoverVariants.logo}
                        whileHover="hover"
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 + (i * 0.1) }}
                        className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-colors cursor-default"
                      >
                        <div className="text-white/80">
                          <Logo 
                            name={tool.logo} 
                            category={tool.category as LogoCategory}
                            size="sm"
                            withGlow
                            className="text-white"
                          />
                        </div>
                        <span className="font-semibold text-white">{tool.name}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
