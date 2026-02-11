"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/projects";
import type { Project } from "@/lib/projects";
import { Reveal } from "@/components/motion/Reveal";
import { SectionBackground } from "@/components/backgrounds/SectionBackground";
import { hoverVariants } from "@/lib/motion";

export function FeaturedWork() {
  const featuredProjects = projects
    .filter(p => p.featured)
    .sort((a, b) => a.order - b.order);

  return (
    <section className="py-32 container mx-auto px-4 relative">
      
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">Selected Work</h2>
          <p className="text-zinc-400 max-w-md">
            A collection of AI-native products and SaaS applications built from scratch.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <Link href="/work" className="text-zinc-300 hover:text-white flex items-center gap-2 group">
            View all projects <ArrowUpRight className="group-hover:-translate-y-1 group-hover:translate-x-1 transition-transform" />
          </Link>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {featuredProjects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.1} variant="fadeUp">
            <ProjectCard project={project} index={index} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: Project, index: number }) {
  return (
    <motion.div
      variants={hoverVariants.card}
      whileHover="hover"
      className={cn(
        "group relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 hover:border-white/20 transition-colors h-[500px] flex flex-col perspective-1000"
      )}
    >
      <div className={cn(
        "absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity bg-gradient-to-br",
        project.gradient
      )} />
      
      <div className="relative z-10 p-8 flex flex-col h-full">
        <div className="flex justify-between items-start mb-auto">
          <div className="flex gap-2 flex-wrap">
            {project.tags.map((tag: string) => (
              <span key={tag} className="px-3 py-1 rounded-full bg-black/20 text-xs font-medium border border-white/5 backdrop-blur-md">
                {tag}
              </span>
            ))}
          </div>
          <span className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium flex items-center gap-1">
            <span className={cn("w-1.5 h-1.5 rounded-full animate-pulse", 
              project.status === "Live" ? "bg-green-500" : 
              project.status === "Beta" ? "bg-yellow-500" : "bg-blue-500"
            )} />
            {project.status}
          </span>
        </div>

        <div className="mt-8 transform transition-transform duration-500 group-hover:translate-z-10">
          <h3 className="text-3xl font-bold font-display mb-2">{project.title}</h3>
          <p className="text-white/80 font-medium mb-2">{project.tagline}</p>
          <p className="text-zinc-400 text-sm leading-relaxed mb-6 line-clamp-2">{project.description}</p>
          
          <div className="flex gap-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            <Link 
              href={project.liveUrl} 
              target="_blank"
              className="px-6 py-3 rounded-full bg-white text-black font-semibold hover:scale-105 transition-transform text-sm"
            >
              Live
            </Link>
            <Link 
              href={`/work/${project.slug}`}
              className="px-6 py-3 rounded-full bg-white/10 border border-white/10 backdrop-blur-md hover:bg-white/20 transition-colors text-sm text-white"
            >
              Case Study
            </Link>
          </div>
        </div>
        <div className="absolute -bottom-20 -right-20 w-3/4 h-3/4 rounded-tl-3xl bg-gradient-to-br from-white/10 to-transparent border-l border-t border-white/10 opacity-50 group-hover:scale-105 transition-transform duration-500 rotate-3 group-hover:rotate-0" />
      </div>
    </motion.div>
  );
}
