"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/motion/Reveal";

export default function SkillsPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 container mx-auto px-4">
      <Reveal>
        <h1 className="text-4xl md:text-7xl font-bold font-display mb-16 text-center">Skill Map</h1>
      </Reveal>

      <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
        <Reveal width="100%">
           <div className="bg-white/5 rounded-3xl p-8 border border-white/10 relative overflow-hidden flex items-center justify-center h-[500px]">
             {/* Radar Chart Visual (SVG) */}
             <svg viewBox="0 0 100 100" className="w-full h-full max-w-[400px] text-cyan-500">
               {/* Background Grid */}
               <polygon points="50,10 90,30 90,70 50,90 10,70 10,30" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.2" />
               <polygon points="50,25 75,37.5 75,62.5 50,75 25,62.5 25,37.5" fill="none" stroke="currentColor" strokeWidth="0.5" strokeOpacity="0.2" />
               
               {/* Data Polygon (Animated) */}
               <motion.polygon 
                 points="50,15 85,35 80,65 50,85 15,65 20,35" 
                 fill="currentColor" 
                 fillOpacity="0.2" 
                 stroke="currentColor" 
                 strokeWidth="1"
                 initial={{ scale: 0, opacity: 0, transformOrigin: "center" }}
                 animate={{ scale: 1, opacity: 1 }}
                 transition={{ duration: 1, delay: 0.5 }}
               />
               
               {/* Labels */}
               <text x="50" y="5" textAnchor="middle" fill="#fff" fontSize="4">Full Stack</text>
               <text x="95" y="28" textAnchor="start" fill="#fff" fontSize="4">AI/ML</text>
               <text x="95" y="75" textAnchor="start" fill="#fff" fontSize="4">Product</text>
               <text x="50" y="98" textAnchor="middle" fill="#fff" fontSize="4">Ops</text>
               <text x="5" y="75" textAnchor="end" fill="#fff" fontSize="4">Design</text>
               <text x="5" y="28" textAnchor="end" fill="#fff" fontSize="4">Growth</text>
             </svg>
           </div>
        </Reveal>

        <div className="space-y-8">
          <SkillCategory 
             title="Core Development" 
             skills={[
               { name: "Next.js / React", level: 95 },
               { name: "TypeScript", level: 90 },
               { name: "Node.js", level: 85 },
               { name: "PostgreSQL / Supabase", level: 88 }
             ]} 
          />
          <SkillCategory 
             title="AI Engineering" 
             skills={[
               { name: "OpenAI API / LLMs", level: 92 },
               { name: "RAG Architectures", level: 85 },
               { name: "LangChain / Vercel AI SDK", level: 80 }
             ]} 
          />
        </div>
      </div>

      <div className="mb-20">
        <Reveal>
          <h2 className="text-3xl font-bold font-display mb-12 text-center">The Tool Belt</h2>
        </Reveal>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
           {tools.map((tool, index) => (
             <motion.div
               key={index}
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: index * 0.05 }}
               className="aspect-square rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all flex flex-col items-center justify-center gap-3 group"
             >
               <span className="text-2xl group-hover:scale-110 transition-transform">{tool.icon}</span>
               <span className="text-sm font-medium text-zinc-400 group-hover:text-white">{tool.name}</span>
             </motion.div>
           ))}
        </div>
      </div>
    </main>
  );
}

function SkillCategory({ title, skills }: { title: string, skills: { name: string, level: number }[] }) {
  return (
    <Reveal width="100%">
      <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
        <h3 className="text-xl font-bold mb-6">{title}</h3>
        <div className="space-y-4">
          {skills.map(skill => (
            <div key={skill.name}>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-300">{skill.name}</span>
                <span className="text-zinc-500">{skill.level}%</span>
              </div>
              <div className="h-2 rounded-full bg-black/20 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

const tools = [
  { name: "VS Code", icon: "💻" },
  { name: "Figma", icon: "🎨" },
  { name: "Github", icon: "🐙" },
  { name: "Vercel", icon: "▲" },
  { name: "Cursor", icon: "🖱️" },
  { name: "Linear", icon: "✅" },
  { name: "Notion", icon: "📝" },
  { name: "Slack", icon: "💬" },
  { name: "ChatGPT", icon: "🤖" },
  { name: "Claude", icon: "🧠" },
  { name: "Supabase", icon: "⚡" },
  { name: "Stripe", icon: "💳" },
];
