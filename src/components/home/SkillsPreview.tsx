"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionBackground } from "@/components/backgrounds/SectionBackground";
import { hoverVariants } from "@/lib/motion";
import { Logo } from "@/components/Logo";

const techStack = [
  {
    category: "Languages",
    items: [
      { name: "HTML", logo: "html" },
      { name: "CSS", logo: "css" },
      { name: "JavaScript", logo: "javascript" },
      { name: "TypeScript", logo: "typescript" }
    ]
  },
  {
    category: "Frameworks",
    items: [
      { name: "React", logo: "react" },
      { name: "Next.js", logo: "nextjs" }
    ]
  },
  {
    category: "Styling",
    items: [
      { name: "Tailwind CSS", logo: "tailwind" }
    ]
  },
  {
    category: "Databases",
    items: [
      { name: "Supabase", logo: "supabase" },
      { name: "MongoDB", logo: "mongodb" }
    ]
  }
];

export function SkillsPreview() {
  return (
    <section className="py-20 container mx-auto px-4 relative overflow-hidden">
      <SectionBackground theme="radar" />
      
      <Reveal>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-6">Technical Stack</h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
             Production-grade technologies I use to build scalable applications.
          </p>
        </div>
      </Reveal>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {techStack.map((group, groupIndex) => (
          <div key={group.category} className="space-y-6">
            <Reveal delay={groupIndex * 0.1}>
              <h3 className="text-xl font-bold text-zinc-500 border-b border-white/10 pb-2 mb-6">
                {group.category}
              </h3>
            </Reveal>
            
            <div className="flex flex-wrap gap-3">
              {group.items.map((item, itemIndex) => (
                <Reveal 
                  key={item.name} 
                  delay={(groupIndex * 0.1) + (itemIndex * 0.05)} 
                  variant="scaleIn"
                  className="inline-block"
                >
                  <motion.div
                    variants={hoverVariants.logo}
                    whileHover="hover"
                    animate={{ 
                      y: [0, -4, 0],
                    }}
                    transition={{
                      y: {
                        duration: 2 + Math.random(),
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: Math.random() * 2
                      }
                    }}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-zinc-200 cursor-default backdrop-blur-sm"
                  >
                    <Logo name={item.logo} category="dev" size="sm" className="w-4 h-4 text-zinc-400" />
                    {item.name}
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
