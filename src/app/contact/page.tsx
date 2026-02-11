"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Linkedin, Twitter, Copy, Check, Send } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";

export default function ContactPage() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("xovan089@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen pt-32 pb-20 container mx-auto px-4">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <Reveal>
            <h1 className="text-4xl md:text-7xl font-bold font-display mb-8">Get in Touch</h1>
            <p className="text-xl text-zinc-400 mb-12">
              Have a project in mind or just want to say hi? I am always open to discussing new opportunities and ideas.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="p-4 rounded-full bg-white/5 border border-white/10">
                  <span className="text-2xl">📧</span>
                </div>
                <div>
                  <p className="text-sm text-zinc-500 mb-1">Email me at</p>
                  <button 
                    onClick={copyEmail}
                    className="text-xl font-bold text-white hover:text-cyan-400 transition-colors flex items-center gap-2"
                  >
                    xovan089@gmail.com
                    {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex gap-4">
                <SocialLink href="https://github.com/xovaaan" icon={<Github size={24} />} />
                <SocialLink href="https://www.linkedin.com/in/samiul-basir-a29352243/" icon={<Linkedin size={24} />} />
                <SocialLink href="https://twitter.com" icon={<Twitter size={24} />} />
              </div>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 blur-3xl rounded-full" />
          
          <Reveal delay={0.3} width="100%">
            <form onSubmit={handleSubmit} className="relative p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-zinc-400 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formState.name}
                  onChange={e => setFormState({ ...formState, name: e.target.value })}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-zinc-400 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formState.email}
                  onChange={e => setFormState({ ...formState, email: e.target.value })}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-zinc-400 mb-2">Message</label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={e => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500/50 transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <MagneticButton className="w-full py-4 rounded-xl bg-white text-black font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed">
                {isSubmitting ? (
                  <span className="animate-pulse">Sending...</span>
                ) : (
                  <>Send Message <Send size={18} /></>
                )}
              </MagneticButton>
            </form>
          </Reveal>

          <AnimatePresence>
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute -bottom-20 left-0 right-0 p-4 rounded-xl bg-green-500/20 border border-green-500/50 text-green-200 text-center backdrop-blur-md"
              >
                Message sent successfully! I will get back to you soon.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </main>
  );
}

function SocialLink({ href, icon }: { href: string, icon: React.ReactNode }) {
  return (
    <Link href={href} target="_blank" className="p-4 rounded-full bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors">
      {icon}
    </Link>
  );
}
