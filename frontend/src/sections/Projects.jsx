import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronDown, ChevronUp, Code2, Server, Cpu, Lightbulb, Share2 } from 'lucide-react';
import { SectionHeading, TerminalButton } from '../components/shared';

const projectsData = [
  {
    id: 'geoimpact',
    code: 'PRJ-01',
    status: '2026',
    statusClass: 'border-brand-ok/40 bg-brand-ok/10 text-brand-ok',
    name: 'GeoImpact Intelligence',
    summary: 'Graph-based platform analyzing cascading global impacts across 25+ geopolitical, cyber, economic, and disaster categories.',
    problem: 'High complexity in tracing how a single event (cyberattack, disaster, shock) ripples across connected domains.',
    solution: 'Built a Neo4j + NetworkX graph platform with a FastAPI backend, Next.js frontend, and confidence-based scoring engine.',
    tech_stack: ['FastAPI', 'Neo4j', 'NetworkX', 'Next.js', 'Docker'],
    architecture: 'Connected impact graph in Neo4j & NetworkX with confidence scoring to filter weak event chains and graceful API fallbacks.',
    challenges: 'Handling missing graph relationships and external API failures without degrading cascade analysis reliability.',
    results: 'Models cascading event chains across 25+ categories with confidence-filtered reliability.',
    github_link: 'https://github.com/anirudhkhemriyaa/Geo-impact-Intelligence',
    live_demo: null,
    featured: true,
  },
  {
    id: 'awm',
    code: 'PRJ-02',
    status: '2025',
    statusClass: 'border-brand-accent/40 bg-brand-accent/10 text-brand-accent',
    name: 'Workflow Automation Platform',
    summary: 'Asynchronous task execution platform with retry handling, JWT/RBAC APIs, and per-user usage tracking.',
    problem: 'Manual workflows lacked reliable async execution, retries, access control, and subscription-level API metering.',
    solution: 'Built a DRF platform with JWT auth, RBAC, Celery + Redis background workers, and Dockerized Nginx/Gunicorn deployment.',
    tech_stack: ['Django', 'PostgreSQL', 'Redis', 'Celery', 'Docker'],
    architecture: 'Containerized Django + Gunicorn behind Nginx with Celery/Redis workers using exponential backoff retries.',
    challenges: 'Tracking per-user API consumption reliably alongside asynchronous retry state management.',
    results: 'Production-ready async pipeline with exponential backoff retries, RBAC, and API usage metering.',
    github_link: 'https://github.com/anirudhkhemriyaa/AWD',
    live_demo: null,
    featured: false,
  },
  {
    id: 'clinic-queue',
    code: 'PRJ-03',
    status: '2025',
    statusClass: 'border-brand-accent/40 bg-brand-accent/10 text-brand-accent',
    name: 'Clinic Queue Management System',
    summary: 'Real-time token-based clinic booking, live queue tracking, doctor dashboard, and wait-time estimation.',
    problem: 'Inefficient patient flow management and long waits without real-time token visibility or wait-time estimates.',
    solution: 'Developed a FastAPI backend backed by Redis token management, WebSocket live broadcasting, and dynamic wait-time estimation.',
    tech_stack: ['FastAPI', 'Redis', 'WebSockets'],
    architecture: 'Event-driven WebSocket updates pushing instant queue state changes with zero page refreshes.',
    challenges: 'Maintaining accurate real-time queue ordering and wait-time estimation across concurrent clients.',
    results: 'Live zero-refresh queue tracking with doctor call dashboard and dynamic wait-time estimates.',
    github_link: 'https://github.com/anirudhkhemriyaa/Cliny',
    live_demo: 'https://cliny.onrender.com/',
    featured: false,
  },
  {
    id: 'ai-nav',
    code: 'PRJ-04',
    status: '1ST PLACE',
    statusClass: 'border-brand-warn/40 bg-brand-warn/10 text-brand-warn',
    name: 'AI Assistive Navigation System',
    summary: 'Real-time computer-vision navigation assistant for visually impaired users — 1st Place, AI Innovation Hackathon 2026.',
    problem: 'Limited affordable real-time accessibility tools for navigating dynamic environments safely.',
    solution: 'Integrated YOLOv8 object detection with OpenCV position estimation and real-time voice guidance.',
    tech_stack: ['Python', 'YOLOv8', 'OpenCV', 'Pyttsx3'],
    architecture: 'Low-latency CV inference loop with spatial sector estimation and prioritized speech output.',
    challenges: 'Balancing detection accuracy against frame processing latency for live audio alerts.',
    results: '1st Place – AI Innovation Hackathon (March 2026) with real-time directional obstacle alerts.',
    github_link: 'https://github.com/anirudhkhemriyaa/Visual',
    live_demo: null,
    featured: false,
  },
];

const ProjectCard = ({ project, isFeatured = false }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`terminal-card terminal-corners flex flex-col h-full ${
        isFeatured ? 'lg:col-span-2 border-brand-accent/40' : ''
      }`}
    >
      {/* Card top telemetry bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-brand-border">
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold text-brand-accent tracking-widest">
            [{project.code}]
          </span>
          <span className={`status-chip ${project.statusClass}`}>
            {project.status}
          </span>
          {isFeatured && (
            <span className="status-chip border-brand-accent/40 bg-brand-accent text-brand-bg font-bold">
              FEATURED
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <a
            href={project.github_link}
            target="_blank"
            rel="noopener noreferrer"
            className="px-2 py-1 border border-brand-border text-[10px] text-brand-muted hover:border-brand-accent hover:text-brand-accent uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
          >
            <Code2 size={12} />
            src
          </a>
          {project.live_demo && (
            <a
              href={project.live_demo}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 py-1 border border-brand-border text-[10px] text-brand-muted hover:border-brand-accent hover:text-brand-accent uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
            >
              <ExternalLink size={12} />
              live
            </a>
          )}
        </div>
      </div>

      {/* Main info */}
      <div className="space-y-2 mb-5">
        <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight">
          {project.name}
        </h3>
        <p className="text-brand-muted text-xs md:text-sm leading-relaxed">
          {project.summary}
        </p>
      </div>

      {/* Impact bar */}
      <div className="mb-5 px-3 py-2 bg-brand-bg border-l-2 border-brand-ok text-xs">
        <span className="text-brand-ok font-bold uppercase tracking-wider mr-2">Impact:</span>
        <span className="text-white">{project.results}</span>
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {project.tech_stack.map((tech) => (
          <span
            key={tech}
            className="text-[10px] font-mono bg-brand-bg text-brand-accent/90 border border-brand-border-strong px-2 py-1 uppercase tracking-wider"
          >
            {tech}
          </span>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className="mt-auto w-full py-2.5 px-3 border border-brand-border bg-brand-bg hover:border-brand-accent hover:text-brand-accent text-xs uppercase tracking-widest flex items-center justify-between transition-colors cursor-pointer"
      >
        <span>{isExpanded ? '[-] collapse_spec.sh' : '[+] inspect_architecture.sh'}</span>
        {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-5 mt-5 border-t border-brand-border space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-brand-accent text-[11px] font-bold uppercase tracking-widest">
                    <Lightbulb size={13} /> Problem
                  </div>
                  <p className="text-xs text-brand-muted leading-relaxed">{project.problem}</p>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-brand-accent text-[11px] font-bold uppercase tracking-widest">
                    <Code2 size={13} /> Solution
                  </div>
                  <p className="text-xs text-brand-muted leading-relaxed">{project.solution}</p>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-brand-accent text-[11px] font-bold uppercase tracking-widest">
                  <Server size={13} /> Architecture
                </div>
                <div className="bg-brand-bg p-3 border border-brand-border-strong text-xs text-white font-mono">
                  <span className="text-brand-ok mr-2">&gt;</span>
                  {project.architecture}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-brand-warn text-[11px] font-bold uppercase tracking-widest">
                    <Cpu size={13} /> Challenges
                  </div>
                  <p className="text-xs text-brand-muted leading-relaxed">{project.challenges}</p>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-brand-ok text-[11px] font-bold uppercase tracking-widest">
                    <Share2 size={13} /> Verified Outcome
                  </div>
                  <p className="text-xs font-semibold text-white leading-relaxed">{project.results}</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 max-w-7xl mx-auto">
      <SectionHeading
        index="02"
        command="ls -la ./projects/"
        title="Deployed Systems"
        subtitle="Production-focused builds emphasizing async processing, real-time state, and applied AI."
        className="mb-12"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} isFeatured={project.featured} />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <TerminalButton
          href="https://github.com/anirudhkhemriyaa"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Code2 size={14} /> Explore All Repositories
        </TerminalButton>
      </div>
    </section>
  );
};

export default Projects;
