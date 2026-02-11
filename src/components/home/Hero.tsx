"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Zap, Layers, Code } from "lucide-react";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/motion/Reveal";
import { SectionBackground } from "@/components/backgrounds/SectionBackground";
import { hoverVariants } from "@/lib/motion";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0">
        <Image 
          src="/nature.jpg" 
          alt="Nature Background" 
          fill 
          className="object-cover opacity-60" 
          priority 
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-black/90" />
      </div>

      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="flex flex-col gap-8">
          <Reveal staggerChildren={0.1}>
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight font-display leading-[1.1]">
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="block text-white"
              >
                CEO of Formzed.
              </motion.span>
              <motion.span 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400"
              >
                I build AI-native products.
              </motion.span>
            </h1>
          </Reveal>

          <Reveal delay={0.3}>
            <p className="text-xl text-zinc-400 max-w-xl leading-relaxed">
              Shipping AI SaaS products with modern UX, fast iteration, and production-ready systems.
            </p>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="flex flex-wrap gap-4">
              <Link href="/work">
                <MagneticButton className="px-8 py-4 rounded-full bg-white text-black font-semibold flex items-center gap-2 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-shadow">
                  View Work <ArrowRight size={18} />
                </MagneticButton>
              </Link>
              <Link href="#how-i-build">
                <MagneticButton className="px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors font-medium backdrop-blur-sm text-white flex items-center gap-2">
                  Explore How I Build
                </MagneticButton>
              </Link>
            </div>
          </Reveal>
        </div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative block perspective-1000 mt-12 lg:mt-0"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <TiltCard className="mx-auto lg:ml-auto">
              <div className="glass-card rounded-3xl p-8 max-w-md w-full border border-white/10 bg-black/40 backdrop-blur-xl">
                <div className="flex items-center gap-5 mb-8">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-400 to-purple-600 p-[2px]">
                    <div className="w-full h-full rounded-full bg-zinc-900 overflow-hidden relative">
                       <Image 
                         src="/dp.png" 
                         alt="Samiul Basir" 
                         fill 
                         className="object-cover"
                       />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Samiul Basir</h3>
                    <p className="text-base text-zinc-400 font-medium">Founder & Coder</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <StatRow icon={<Zap className="text-yellow-400" />} label="Focus" value="AI-Native SaaS" />
                  <StatRow icon={<Layers className="text-cyan-400" />} label="Stack" value="Next.js, TS, AI" />
                  <StatRow icon={<Code className="text-purple-400" />} label="Role" value="CEO" />
                </div>
              </div>
            </TiltCard>
          </motion.div>
          
          {/* Decorative elements */}
          <motion.div 
             animate={{ y: [0, -20, 0], opacity: [0.5, 1, 0.5] }}
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             className="absolute -top-8 -right-8 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none"
          />
          <motion.div 
             animate={{ y: [0, 20, 0], opacity: [0.5, 1, 0.5] }}
             transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
             className="absolute -bottom-8 -left-8 w-64 h-64 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none"
          />
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-zinc-500 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}

function StatRow({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-sm text-zinc-300">{label}</span>
      </div>
      <span className="text-sm font-semibold text-white">{value}</span>
    </div>
  );
}
