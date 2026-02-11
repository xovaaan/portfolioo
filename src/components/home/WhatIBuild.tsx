"use client";

import { motion } from "framer-motion";
import { Bot, LayoutDashboard, Search, Workflow } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionBackground } from "@/components/backgrounds/SectionBackground";
import { hoverVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

const areas = [
  {
    title: "AI SaaS Platforms",
    description: "Full-stack AI applications with subscription models and multi-tenant architecture.",
    icon: <Bot className="w-8 h-8 text-cyan-400" />,
    gradient: "from-cyan-500/20 via-blue-500/20 to-purple-500/20"
  },
  {
    title: "Internal Dashboards",
    description: "Data-heavy admin panels for operations, analytics, and team management.",
    icon: <LayoutDashboard className="w-8 h-8 text-purple-400" />,
    gradient: "from-purple-500/20 via-pink-500/20 to-rose-500/20"
  },
  {
    title: "RAG & Search Systems",
    description: "Intelligent document search and retrieval systems using vector databases.",
    icon: <Search className="w-8 h-8 text-yellow-400" />,
    gradient: "from-yellow-500/20 via-orange-500/20 to-red-500/20"
  },
  {
    title: "Workflow Automation",
    description: "Custom automation tools that connect APIs and streamline business processes.",
    icon: <Workflow className="w-8 h-8 text-green-400" />,
    gradient: "from-green-500/20 via-emerald-500/20 to-teal-500/20"
  }
];

export function WhatIBuild() {
  return (
    <section className="py-32 container mx-auto px-4 relative overflow-hidden">
      
      <Reveal>
        <h2 className="text-4xl md:text-5xl font-bold font-display mb-16 text-center">
          What I Build
        </h2>
      </Reveal>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {areas.map((area, index) => (
          <Reveal key={index} delay={index * 0.1} variant="fadeUp" className="h-full">
            <motion.div
              variants={hoverVariants.card}
              whileHover="hover"
              className="group relative h-full p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 overflow-hidden transition-colors duration-500"
            >
              <div className={cn(
                "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br",
                area.gradient
              )} />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="mb-6 p-4 rounded-2xl bg-white/5 w-fit border border-white/5 group-hover:scale-110 transition-transform duration-300">
                  {area.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 font-display text-white group-hover:text-white/90 transition-colors">
                  {area.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed text-sm group-hover:text-zinc-300 transition-colors">
                  {area.description}
                </p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
