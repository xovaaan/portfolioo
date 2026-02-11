"use client";

import { Reveal } from "@/components/motion/Reveal";

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 container mx-auto px-4">
      <Reveal>
        <h1 className="text-4xl md:text-7xl font-bold font-display mb-12">
          Builder <span className="text-zinc-600">→</span> Founder <span className="text-zinc-600">→</span> <span className="text-gradient">CEO</span>
        </h1>
      </Reveal>
      
      <div className="grid md:grid-cols-2 gap-16 mb-32">
        <div className="space-y-6 text-lg text-zinc-400 leading-relaxed">
          <Reveal delay={0.2}>
            <p>
              I am <span className="text-white font-semibold">Samiul Basir</span>, the CEO of Formzed and a passionate product builder.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <p>
              My journey is defined by a simple goal: <span className="text-cyan-400">Build AI-native products fast.</span>
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <p>
              I specialize in taking complex ideas and turning them into deployed, scalable SaaS applications. 
              With a background in full-stack development and a keen eye for design, I bridge the gap between engineering and user experience.
            </p>
          </Reveal>
          <Reveal delay={0.5}>
            <p>
              Currently, I am focused on scaling Formzed, an AI-powered form builder that changes how we collect and analyze data.
            </p>
          </Reveal>
        </div>
        
        <Reveal delay={0.4}>
          <div className="relative group">
             <div className="aspect-square rounded-2xl bg-zinc-800 border border-white/10 overflow-hidden relative">
               <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 to-purple-900/20 group-hover:opacity-75 transition-opacity duration-500" />
               <div className="absolute inset-0 flex items-center justify-center text-zinc-600">
                 [About Image Placeholder]
               </div>
             </div>
             <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 flex items-center justify-center animate-bounce duration-[3000ms]">
                <span className="text-4xl">🚀</span>
             </div>
          </div>
        </Reveal>
      </div>

      <div className="mb-32">
        <Reveal>
          <h2 className="text-3xl font-bold font-display mb-16">The Journey</h2>
        </Reveal>
        <div className="space-y-12 border-l-2 border-white/10 pl-8 ml-4 md:ml-0 md:pl-0 md:border-l-0 relative">
           <div className="md:ml-8 md:pl-8 md:border-l md:border-white/10 space-y-12">
             <TimelineItem 
               year="2024 - Present" 
               title="CEO of Formzed" 
               description="Launched Formzed to revolutionize data collection with AI. Scaling the product and team." 
             />
             <TimelineItem 
               year="2023 - 2024" 
               title="Building & Shipping SaaS" 
               description="Shipped multiple AI products including HumanDesk and DataHire. Learned the art of rapid iteration." 
             />
             <TimelineItem 
               year="2022 - 2023" 
               title="Exploring AI Products" 
               description="Deep dived into LLMs and modern web stack. Mastered Next.js and TypeScript." 
             />
           </div>
        </div>
      </div>

      <Reveal width="100%">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-12 text-center">
          <h2 className="text-3xl font-bold font-display mb-12">Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <ValueCard title="Speed with Quality" desc="Shipping fast does not mean breaking things. It means cutting scope, not corners." />
            <ValueCard title="Simple UX for AI" desc="Complex technology should feel like magic, not a manual." />
            <ValueCard title="Practical Outcomes" desc="I build tools that solve real business problems, not just cool demos." />
          </div>
        </div>
      </Reveal>
    </main>
  );
}

function TimelineItem({ year, title, description }: { year: string, title: string, description: string }) {
  return (
    <Reveal width="100%">
      <div className="relative">
        <span className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-zinc-900 border-4 border-cyan-500/50" />
        <span className="text-cyan-400 font-mono text-sm mb-2 block">{year}</span>
        <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
        <p className="text-zinc-400 text-lg">{description}</p>
      </div>
    </Reveal>
  );
}

function ValueCard({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="p-6 rounded-2xl bg-black/20 hover:bg-white/5 transition-colors">
      <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
      <p className="text-zinc-400">{desc}</p>
    </div>
  );
}
