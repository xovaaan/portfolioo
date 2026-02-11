"use client";

import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { SectionBackground } from "@/components/backgrounds/SectionBackground";

export function CallToAction() {
  return (
    <section className="py-32 container mx-auto px-4 text-center relative overflow-hidden">
      <SectionBackground theme="aurora" />
      
      <div className="relative z-10">
        <Reveal width="100%">
          <h2 className="text-4xl md:text-6xl font-bold font-display mb-8 max-w-4xl mx-auto leading-tight">
            Building the next generation of <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">AI-native products.</span>
          </h2>
        </Reveal>
        
        <Reveal width="100%" delay={0.2}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
            <Link href="/work">
              <MagneticButton className="px-10 py-5 rounded-full bg-white text-black font-bold text-lg hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all flex items-center gap-2">
                View Products <ArrowRight size={20} />
              </MagneticButton>
            </Link>
            <Link href="mailto:xovan089@gmail.com">
               <MagneticButton className="px-10 py-5 rounded-full bg-white/5 border border-white/10 text-white font-bold text-lg backdrop-blur-md hover:bg-white/10 transition-colors flex items-center gap-2">
                 Contact <Mail size={20} />
               </MagneticButton>
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
