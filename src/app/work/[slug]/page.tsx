import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { projects } from "@/lib/projects";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectDetail({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const project = projects.find(p => p.slug === slug);

  if (!project) {
    return <div className="min-h-screen pt-32 text-center">Project not found</div>;
  }

  return (
    <main className="min-h-screen pt-32 pb-20 container mx-auto px-4">
      <Reveal>
        <Link href="/work" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft size={16} /> Back to Work
        </Link>
      </Reveal>

      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <Reveal>
            <h1 className="text-4xl md:text-6xl font-bold font-display mb-4">{project.title}</h1>
            <p className="text-xl md:text-2xl text-zinc-400">{project.tagline}</p>
          </Reveal>

          <Reveal delay={0.2} width="100%">
             <div className="aspect-video rounded-3xl bg-zinc-900 border border-white/10 overflow-hidden relative group">
                {/* Placeholder for project hero image */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20`} />
                <div className="absolute inset-0 flex items-center justify-center text-zinc-600">
                   [Project Hero Screenshot]
                </div>
             </div>
          </Reveal>

          <div className="space-y-12">
             <Section title="The Problem">
               <p className="text-lg text-zinc-300 leading-relaxed">{project.caseStudy.problem}</p>
             </Section>
             
             <Section title="The Solution">
               <p className="text-lg text-zinc-300 leading-relaxed">{project.caseStudy.solution}</p>
             </Section>

             <Section title="Key Features">
               <ul className="grid sm:grid-cols-2 gap-4">
                 {project.caseStudy.features.map((feature, i) => (
                   <li key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                     <span className="w-2 h-2 rounded-full bg-cyan-400" />
                     {feature}
                   </li>
                 ))}
               </ul>
             </Section>

             <Section title="Architecture">
               <p className="text-lg text-zinc-300 leading-relaxed">{project.caseStudy.architecture}</p>
             </Section>

             <Section title="Results">
               <div className="grid sm:grid-cols-3 gap-6">
                 {project.caseStudy.results.map((result, i) => (
                   <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 text-center">
                     <span className="text-3xl font-bold text-white block mb-2">{i + 1}</span>
                     <span className="text-sm text-zinc-400">{result}</span>
                   </div>
                 ))}
               </div>
             </Section>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-8">
           <Reveal delay={0.3} width="100%">
             <div className="p-8 rounded-3xl bg-white/5 border border-white/10 sticky top-32">
               <div className="space-y-6">
                 <div>
                   <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-2">Role</h3>
                   <p className="text-white font-medium">{project.role}</p>
                 </div>
                 
                 <div>
                   <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-2">Timeline</h3>
                   <p className="text-white font-medium">3 Months (Concept to Launch)</p>
                 </div>

                 <div>
                   <h3 className="text-sm font-medium text-zinc-500 uppercase tracking-wider mb-2">Tech Stack</h3>
                   <div className="flex flex-wrap gap-2">
                     {project.stack.map(tech => (
                       <span key={tech} className="px-2 py-1 bg-black/20 rounded border border-white/5 text-sm text-zinc-300">
                         {tech}
                       </span>
                     ))}
                   </div>
                 </div>

                 <div className="pt-6 border-t border-white/10">
                   <Link href={project.liveUrl} target="_blank">
                     <MagneticButton className="w-full py-4 rounded-xl bg-white text-black font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform">
                       Visit Live Site <ExternalLink size={18} />
                     </MagneticButton>
                   </Link>
                 </div>
               </div>
             </div>
           </Reveal>
        </div>
      </div>

      <div className="mt-32 pt-20 border-t border-white/10 text-center">
        <h2 className="text-2xl font-bold mb-8">What I Learned</h2>
        <p className="max-w-2xl mx-auto text-lg text-zinc-400 italic">&ldquo;{project.caseStudy.lessons}&rdquo;</p>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <Reveal width="100%">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold font-display text-white">{title}</h2>
        {children}
      </div>
    </Reveal>
  );
}
