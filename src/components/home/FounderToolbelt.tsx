"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionBackground } from "@/components/backgrounds/SectionBackground";
import { hoverVariants } from "@/lib/motion";
import { Logo, LogoCategory } from "@/components/Logo";

const tools = [
  { name: "Gusto", logo: "gusto", logoCategory: "business", label: "Payroll & HR" },
  { name: "BambooHR", logo: "bamboohr", logoCategory: "business", label: "People Ops" },
  { name: "Google Workspace", logo: "google-workspace", logoCategory: "business", label: "Collaboration" },
  { name: "Microsoft Office", logo: "microsoft-office", logoCategory: "business", label: "Documentation" }
];

export function FounderToolbelt() {
  return (
    <section className="py-20 container mx-auto px-4 relative overflow-hidden">
      
      <Reveal width="100%">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-2xl font-bold font-display mb-2 text-center">Founder Toolbelt</h2>
          <p className="text-zinc-400 text-center">Business systems for scalable operations</p>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {tools.map((tool, index) => (
          <Reveal key={tool.name} delay={index * 0.1} variant="fadeUp">
            <motion.div
              variants={hoverVariants.card}
              whileHover="hover"
              className="group flex flex-col items-center justify-center p-8 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 h-full"
            >
              <div className="mb-4 text-zinc-400 group-hover:text-white transition-colors duration-300">
                <Logo 
                  name={tool.logo} 
                  category={tool.logoCategory as LogoCategory} 
                  size="lg"
                  withFloat
                  withGlow
                  className="text-zinc-400 group-hover:text-white"
                />
              </div>
              <h3 className="font-bold text-white mb-1">{tool.name}</h3>
              <span className="text-xs text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {tool.label}
              </span>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
