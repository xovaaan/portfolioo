"use client";

import { motion } from "framer-motion";
import { Lightbulb, Hammer, Rocket, TrendingUp } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionBackground } from "@/components/backgrounds/SectionBackground";
import { cn } from "@/lib/utils";
import { hoverVariants } from "@/lib/motion";

const steps = [
  {
    title: "Ideation → Prototype",
    description: "From raw ideas to working AI products using AI-assisted workflows.",
    icon: <Lightbulb className="w-6 h-6 text-yellow-400" />,
    gradient: "from-yellow-500/20 to-orange-500/20",
    border: "group-hover:border-yellow-500/50",
    delay: 0.1
  },
  {
    title: "Build → Iterate",
    description: "Fast iteration cycles with clean architecture and scalable UI.",
    icon: <Hammer className="w-6 h-6 text-cyan-400" />,
    gradient: "from-cyan-500/20 to-blue-500/20",
    border: "group-hover:border-cyan-500/50",
    delay: 0.2
  },
  {
    title: "Ship → Learn",
    description: "Preview deployments, fast feedback loops, real usage data.",
    icon: <Rocket className="w-6 h-6 text-purple-400" />,
    gradient: "from-purple-500/20 to-pink-500/20",
    border: "group-hover:border-purple-500/50",
    delay: 0.3
  },
  {
    title: "Scale → Optimize",
    description: "Designing systems that don’t break when usage grows.",
    icon: <TrendingUp className="w-6 h-6 text-green-400" />,
    gradient: "from-green-500/20 to-emerald-500/20",
    border: "group-hover:border-green-500/50",
    delay: 0.4
  }
];

export function HowIBuild() {
  return (
    <section id="how-i-build" className="relative py-32 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/nature1.jpg" 
          alt="Nature Background" 
          className="w-full h-full object-cover" 
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <Reveal>
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
              How I Build & Ship
            </h2>
            <p className="text-xl text-white-400 max-w-2xl">
              Leveraging modern systems and AI to move from concept to scale faster than traditional workflows.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <Reveal key={index} delay={step.delay} variant="fadeUp" className="h-full">
              <motion.div
                variants={hoverVariants.card}
                whileHover="hover"
                className={cn(
                  "group relative h-[320px] rounded-3xl p-8 border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden transition-colors duration-500",
                  step.border
                )}
              >
                <div className={cn(
                  "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br",
                  step.gradient
                )} />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/5">
                    {step.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold font-display mb-4 group-hover:text-white transition-colors">
                    {step.title}
                  </h3>
                  
                  <p className="text-zinc-400 leading-relaxed group-hover:text-zinc-200 transition-colors">
                    {step.description}
                  </p>

                  <div className="mt-auto pt-6 flex items-center gap-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-x-4 group-hover:translate-x-0">
                    <span className="w-8 h-[1px] bg-white/50" />
                    Phase 0{index + 1}
                  </div>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
