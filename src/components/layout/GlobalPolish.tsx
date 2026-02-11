"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Search, Home, User, Briefcase, Zap, FileText, Mail } from "lucide-react";
import { useRouter } from "next/navigation";

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = totalScroll / windowHeight;
      setProgress(scroll);
      setIsVisible(totalScroll > 500);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 z-50 origin-left"
        style={{ scaleX: progress }}
      />
      
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-8 right-8 z-40"
          >
            <button
              onClick={scrollToTop}
              className="p-3 rounded-full bg-white text-black shadow-lg hover:scale-110 transition-transform"
            >
              <ArrowUp size={24} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const links = [
    { name: "Home", href: "/", icon: <Home size={18} /> },
    { name: "About", href: "/about", icon: <User size={18} /> },
    { name: "Work", href: "/work", icon: <Briefcase size={18} /> },
    { name: "Skills", href: "/skills", icon: <Zap size={18} /> },
    { name: "Resume", href: "/resume", icon: <FileText size={18} /> },
    { name: "Contact", href: "/contact", icon: <Mail size={18} /> },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-[20vh]"
          onClick={() => setIsOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-zinc-900 border border-white/10 rounded-xl overflow-hidden shadow-2xl"
          >
            <div className="p-4 border-b border-white/10 flex items-center gap-3">
              <Search className="text-zinc-500" size={20} />
              <input 
                type="text" 
                placeholder="Type a command or search..." 
                className="bg-transparent border-none outline-none text-white w-full placeholder:text-zinc-600"
                autoFocus
              />
              <span className="text-xs bg-white/10 px-2 py-1 rounded text-zinc-400">ESC</span>
            </div>
            
            <div className="p-2">
              <div className="text-xs font-semibold text-zinc-500 px-2 py-2 uppercase tracking-wider">Pages</div>
              {links.map((link) => (
                <button
                  key={link.href}
                  onClick={() => {
                    router.push(link.href);
                    setIsOpen(false);
                  }}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-white/10 text-zinc-300 hover:text-white transition-colors text-left"
                >
                  {link.icon}
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
