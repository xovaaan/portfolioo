"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { projects } from "@/lib/projects";
import { Reveal } from "@/components/motion/Reveal";

const filters = ["All", "AI", "SaaS", "Analytics", "Tools", "Platform"];

export default function WorkPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProjects = useMemo(() => {
    return projects.filter(project => {
      const matchesFilter = activeFilter === "All" || project.tags.includes(activeFilter);
      const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            project.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    }).sort((a, b) => a.order - b.order);
  }, [activeFilter, searchQuery]);

  return (
    <main className="min-h-screen pt-32 pb-20 container mx-auto px-4">
      <Reveal>
        <h1 className="text-4xl md:text-7xl font-bold font-display mb-8">Work</h1>
        <p className="text-xl text-zinc-400 max-w-2xl mb-12">
          A selection of projects where I have turned problems into products.
        </p>
      </Reveal>

      <Reveal width="100%" delay={0.2}>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 sticky top-24 z-30 bg-background/80 backdrop-blur-md py-4 rounded-2xl border border-white/5 px-6">
          <div className="flex flex-wrap gap-2">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-medium transition-colors border",
                  activeFilter === filter 
                    ? "bg-white text-black border-white" 
                    : "bg-white/5 text-zinc-400 border-white/5 hover:bg-white/10 hover:text-white"
                )}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/20 border border-white/10 rounded-full py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-white/30 transition-colors"
            />
          </div>
        </div>
      </Reveal>

      <motion.div layout className="grid md:grid-cols-2 gap-8">
        <AnimatePresence>
          {filteredProjects.map((project) => (
            <motion.div
              layout
              key={project.slug}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
            >
              <Link href={`/work/${project.slug}`}>
                <div className="group relative h-[400px] rounded-3xl overflow-hidden border border-white/10 bg-white/5 hover:border-white/20 transition-all">
                  <div className={cn(
                      "absolute inset-0 opacity-20 group-hover:opacity-30 transition-opacity bg-gradient-to-br",
                      project.gradient
                    )} />
                    <div className="relative z-10 p-8 flex flex-col h-full justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-4">
                          <h2 className="text-3xl font-bold font-display">{project.title}</h2>
                          <span className="px-2 py-1 bg-white/10 rounded text-xs font-mono uppercase tracking-wider">{project.status}</span>
                        </div>
                        <p className="text-white/80 font-medium mb-2">{project.tagline}</p>
                        <p className="text-zinc-300 text-lg leading-relaxed">{project.description}</p>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map(tag => (
                            <span key={tag} className="px-2 py-1 bg-black/20 rounded-md text-xs border border-white/5 text-zinc-400">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex gap-4 pt-2">
                          <Link 
                            href={project.liveUrl} 
                            target="_blank"
                            className="px-4 py-2 rounded-full bg-white text-black text-sm font-semibold hover:scale-105 transition-transform"
                          >
                            Live
                          </Link>
                          <Link 
                            href={`/work/${project.slug}`}
                            className="px-4 py-2 rounded-full bg-white/10 border border-white/10 text-sm font-medium hover:bg-white/20 transition-colors flex items-center gap-2"
                          >
                            Case Study <ArrowRight size={14} />
                          </Link>
                        </div>
                      </div>
                    </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredProjects.length === 0 && (
        <div className="text-center py-20 text-zinc-500">
          No projects found matching your criteria.
        </div>
      )}
    </main>
  );
}
