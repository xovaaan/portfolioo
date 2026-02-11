"use client";

import { Printer } from "lucide-react";

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="min-h-screen pt-32 pb-20 container mx-auto px-4">
      <div className="flex justify-between items-center mb-12 print:hidden">
        <h1 className="text-4xl md:text-6xl font-bold font-display">Resume</h1>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-semibold hover:bg-zinc-200 transition-colors"
        >
          <Printer size={18} /> Print / PDF
        </button>
      </div>

      <div className="bg-white text-black p-8 md:p-16 rounded-sm max-w-4xl mx-auto shadow-2xl print:shadow-none print:p-0 print:max-w-none">
        <header className="border-b-2 border-black pb-8 mb-8 flex justify-between items-end">
          <div>
            <h1 className="text-5xl font-bold uppercase tracking-tight mb-2">Samiul Basir</h1>
            <p className="text-xl font-medium text-zinc-600">CEO & Founder at Formzed</p>
          </div>
          <div className="text-right text-sm leading-relaxed">
            <p>San Francisco, CA</p>
            <p>hello@example.com</p>
            <p>github.com/samiulbasir</p>
          </div>
        </header>

        <section className="mb-8">
          <h2 className="text-lg font-bold uppercase tracking-wider border-b border-black/20 pb-2 mb-4">Summary</h2>
          <p className="text-zinc-800 leading-relaxed">
            Product-focused CEO and Full-Stack Engineer with a track record of building and shipping AI-native SaaS applications. 
            Expertise in Next.js, TypeScript, and AI integrations. Passionate about turning complex problems into simple, elegant software solutions.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold uppercase tracking-wider border-b border-black/20 pb-2 mb-4">Experience</h2>
          
          <div className="mb-6">
            <div className="flex justify-between items-baseline mb-2">
              <h3 className="text-xl font-bold">Formzed</h3>
              <span className="text-sm font-medium">2024 - Present</span>
            </div>
            <p className="text-sm font-semibold mb-2">Founder & CEO</p>
            <ul className="list-disc list-outside ml-4 space-y-1 text-zinc-800 text-sm">
              <li>Built and launched an AI-powered form builder, scaling to 5,000+ users in 3 months.</li>
              <li>Architected the entire platform using Next.js 14, Supabase, and OpenAI API.</li>
              <li>Managed product roadmap, marketing strategy, and customer support.</li>
            </ul>
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-baseline mb-2">
              <h3 className="text-xl font-bold">Freelance / Indie Hacking</h3>
              <span className="text-sm font-medium">2022 - 2024</span>
            </div>
            <p className="text-sm font-semibold mb-2">Full Stack Developer</p>
            <ul className="list-disc list-outside ml-4 space-y-1 text-zinc-800 text-sm">
              <li>Developed and shipped multiple SaaS MVPs including HumanDesk and DataHire.</li>
              <li>Specialized in rapid prototyping and high-fidelity UI implementation.</li>
              <li>Collaborated with early-stage startups to refine product-market fit.</li>
            </ul>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-lg font-bold uppercase tracking-wider border-b border-black/20 pb-2 mb-4">Selected Projects</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold">HumanDesk</h3>
              <p className="text-xs text-zinc-600 mb-1">Modern Help Desk Software</p>
              <p className="text-sm">Real-time collaborative support platform built with React and WebSockets.</p>
            </div>
            <div>
              <h3 className="font-bold">DataHire</h3>
              <p className="text-xs text-zinc-600 mb-1">AI Hiring Platform</p>
              <p className="text-sm">Automated resume parsing and candidate scoring system using Python and NLP.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-lg font-bold uppercase tracking-wider border-b border-black/20 pb-2 mb-4">Skills</h2>
          <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
            <div className="flex justify-between">
              <span className="font-semibold">Languages</span>
              <span>TypeScript, JavaScript, Python, SQL</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Frameworks</span>
              <span>Next.js, React, Tailwind CSS, FastAPI</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">Tools</span>
              <span>Git, Vercel, Supabase, Figma, Docker</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold">AI / ML</span>
              <span>OpenAI API, LangChain, RAG, Vector DBs</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
