import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-black/20 backdrop-blur-sm mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col gap-2">
            <span className="text-lg font-bold font-display">Samiul Basir</span>
            <p className="text-zinc-500 text-sm">
              Building AI-native products fast.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <SocialLink href="https://github.com/xovaaan" icon={<Github size={20} />} />
            <SocialLink href="https://twitter.com" icon={<Twitter size={20} />} />
            <SocialLink href="https://www.linkedin.com/in/samiul-basir-a29352243/" icon={<Linkedin size={20} />} />
            <SocialLink href="mailto:xovan089@gmail.com" icon={<Mail size={20} />} />
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-zinc-600">
          <p>© {new Date().getFullYear()} Samiul Basir. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <span className="text-zinc-400">Next.js</span> + <span className="text-zinc-400">Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <Link 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="text-zinc-400 hover:text-cyan-400 transition-colors hover:scale-110 transform duration-200"
    >
      {icon}
    </Link>
  );
}
