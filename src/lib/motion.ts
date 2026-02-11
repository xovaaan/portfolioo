import { Variants } from "framer-motion";

// Reduced motion check should be done in components using useReducedMotion() hook
// But we can provide fallback variants here

export const pageTransitions: Variants = {
  initial: { 
    opacity: 0, 
    y: 12,
    filter: "blur(4px)"
  },
  animate: { 
    opacity: 1, 
    y: 0,
    filter: "blur(0px)",
    transition: { 
      duration: 0.45, 
      ease: [0.22, 1, 0.36, 1], // Custom cubic-bezier
      staggerChildren: 0.1
    }
  },
  exit: { 
    opacity: 0, 
    y: -12, 
    filter: "blur(4px)",
    transition: { 
      duration: 0.35, 
      ease: [0.22, 1, 0.36, 1] 
    }
  }
};

export const revealVariants: Record<string, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 24 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  },
  fadeLeft: {
    hidden: { opacity: 0, x: 24 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  },
  fadeRight: {
    hidden: { opacity: 0, x: -24 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  }
};

export const hoverVariants: Record<string, Variants> = {
  card: {
    hover: { 
      y: -6,
      transition: { duration: 0.3, ease: "easeOut" }
    }
  },
  button: {
    hover: { 
      scale: 1.05,
      transition: { type: "spring", stiffness: 400, damping: 10 }
    }
  },
  logo: {
    hover: { 
      scale: 1.05, 
      y: -2,
      transition: { type: "spring", stiffness: 300, damping: 20 }
    }
  }
};

// Reduced motion variants (simplistic fallbacks)
export const reducedMotionVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.5 }
  }
};
