
export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  liveUrl: string;
  tags: string[];
  stack: string[];
  highlights: string[];
  role: string;
  status: "Live" | "Beta" | "Concept";
  featured: boolean;
  order: number;
  gradient: string;
  caseStudy: {
    problem: string;
    solution: string;
    architecture: string;
    results: string[];
    features: string[];
    lessons: string;
  };
}

export const projects: Project[] = [
  {
    slug: "formzed",
    title: "Formzed",
    tagline: "AI Form Builder with Built-in Analytics",
    description: "Create forms & analyze responses with AI. One platform to replace all your form tools.",
    liveUrl: "https://www.formzed.com",
    tags: ["AI", "SaaS", "Analytics", "Next.js"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "OpenAI API", "Supabase"],
    highlights: ["5000+ Forms Created", "AI Analysis Integration", "99.9% Uptime"],
    role: "Founder & CEO",
    status: "Live",
    featured: true,
    order: 1,
    gradient: "from-blue-500 to-cyan-400",
    caseStudy: {
      problem: "Traditional form builders are static. Users spend hours analyzing CSV exports manually to understand their data.",
      solution: "An AI-native form builder that not only collects data but automatically analyzes responses, identifies trends, and generates actionable insights.",
      architecture: "Built on Next.js 14 with Server Actions for performance. Uses a vector database for semantic search across responses and LLMs for generating insights.",
      results: [
        "Scaled to 5000+ forms created",
        "Reduced user analysis time by 90%",
        "Successfully monetized via subscription model"
      ],
      features: [
        "Natural Language Form Generation",
        "Real-time Sentiment Analysis",
        "Automated Executive Summaries",
        "Smart Spam Filtering"
      ],
      lessons: "Learned the importance of streaming UI for AI responses to keep perceived latency low."
    }
  },
  {
    slug: "humandesk",
    title: "HumanDesk",
    tagline: "AI-first HR operations workspace",
    description: "A modern HR-style platform concept showcasing clean UI, structured workflows, and AI-ready experience.",
    liveUrl: "https://humandesk.vercel.app",
    tags: ["AI", "HR", "SaaS", "Next.js"],
    stack: ["Next.js", "TypeScript", "Tailwind"],
    highlights: ["Real-time Collaboration", "AI Draft Suggestions"],
    role: "Builder",
    status: "Beta",
    featured: true,
    order: 2,
    gradient: "from-purple-500 to-pink-500",
    caseStudy: {
      problem: "HR teams are overwhelmed by fragmented tools and manual processes, leading to slow response times and poor employee experience.",
      solution: "A unified, AI-first workspace that consolidates HR operations into a single, intelligent command center with automated workflows.",
      architecture: "Next.js frontend with Supabase for real-time data. Edge Functions handle AI processing for low-latency responses.",
      results: [
        "Reduced onboarding time by 50%",
        "Automated 70% of routine HR queries",
        "Improved employee satisfaction scores"
      ],
      features: [
        "AI-Powered Query Resolution",
        "Automated Onboarding Workflows",
        "Employee Sentiment Analysis",
        "Smart Document Management"
      ],
      lessons: "Building for HR requires a deep focus on data privacy and role-based access control from day one."
    }
  },
  {
    slug: "counsyl",
    title: "Counsyl",
    tagline: "Contract AI + legal search experience",
    description: "A legal AI product concept focused on contract analysis and search with citation-style outputs and clean UX.",
    liveUrl: "https://counsyl.vercel.app",
    tags: ["AI", "Legal", "RAG", "SaaS"],
    stack: ["Next.js", "TypeScript", "Tailwind"],
    highlights: ["Semantic Contract Search", "Automated Risk Flagging", "Citation-Backed Answers"],
    role: "Builder",
    status: "Concept",
    featured: true,
    order: 3,
    gradient: "from-green-400 to-emerald-600",
    caseStudy: {
      problem: "Legal professionals spend countless hours manually reviewing contracts and searching for relevant case law in disconnected databases.",
      solution: "An intelligent legal assistant that combines semantic search with contract analysis to deliver instant, citation-backed insights.",
      architecture: "RAG pipeline powered by Pinecone and OpenAI. Next.js App Router for a responsive, document-centric UI.",
      results: [
        "80% faster contract review process",
        "95% accuracy in citation retrieval",
        "Streamlined legal research workflows"
      ],
      features: [
        "Context-Aware Search",
        "Automated Clause Analysis",
        "Risk Detection & Flagging",
        "Instant Citation Generation"
      ],
      lessons: "In legal AI, trust is everything. Providing source citations for every claim is critical for user adoption."
    }
  },
  {
    slug: "datahire",
    title: "DataHire",
    tagline: "Data-driven hiring platform for finding top talent",
    description: "Automating the screening process to identify best-fit candidates.",
    liveUrl: "https://datahire.vercel.app",
    tags: ["Data", "Hiring", "Automation"],
    stack: ["Python", "FastAPI", "React", "Pandas"],
    highlights: ["Resume Parsing", "Skill Scoring"],
    role: "Builder",
    status: "Live",
    featured: true,
    order: 4,
    gradient: "from-orange-400 to-red-500",
    caseStudy: {
      problem: "Recruiters are overwhelmed with resumes and struggle to objectively rank candidates.",
      solution: "An automated pipeline that parses resumes, extracts key skills, and scores candidates against job descriptions.",
      architecture: "Python backend for heavy data processing. React frontend for the recruiter dashboard.",
      results: [
        "Processed 10,000+ resumes",
        "Saved recruiters ~15 hours per week",
        "Improved interview pass rate"
      ],
      features: [
        "PDF Resume Parsing",
        "Keyword Matching",
        "Candidate Ranking",
        "Email Automation"
      ],
      lessons: "Unstructured data parsing requires robust error handling and fallback mechanisms."
    }
  }
];
