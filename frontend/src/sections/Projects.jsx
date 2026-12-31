import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronDown, ChevronUp, Code2, Server, Cpu, Lightbulb, Share2 } from 'lucide-react';
import { SectionHeading, TerminalButton } from '../components/shared';

const projectsData = [
  {
    id: 'awm',
    code: 'PRJ-01',
    status: 'SHIPPED',
    statusClass: 'border-brand-ok/40 bg-brand-ok/10 text-brand-ok',
    name: 'AWM (Automated Workflow Manager)',
    summary: 'Operations-first automation engine for institutional administrative tasks.',
    problem: 'Manual handling of repetitive tasks like bulk emailing and data import/export caused severe operational delays.',
    solution: 'Built an asynchronous workflow platform with Django, Celery, and Redis to orchestrate institute jobs reliably.',
    tech_stack: ['Python', 'Django', 'Celery', 'Redis', 'PostgreSQL'],
    architecture: 'Distributed task-queue pipeline with worker pools, broker retries, and job-state tracking.',
    challenges: 'Managing state synchronization across asynchronous workers and high-volume email delivery tracking.',
    results: '60% reduction in turnaround time for administrative operations.',
    github_link: 'https://github.com/anirudhkhemriyaa/AWD',
    live_demo: null,
    featured: true,
  },
  {
    id: 'clinic-queue',
    code: 'PRJ-02',
    status: 'BUILT',
    statusClass: 'border-brand-accent/40 bg-brand-accent/10 text-brand-accent',
    name: 'Clinic Queue Management System',
    summary: 'Token-based real-time queueing engine for medical facilities.',
    problem: 'Inefficient patient flow management and long wait times without live token visibility.',
    solution: 'Engineered a real-time tracking system using FastAPI, WebSockets, and Redis for fast atomic state updates.',
    tech_stack: ['FastAPI', 'WebSockets', 'Redis', 'PostgreSQL', 'React'],
    architecture: 'Event-driven WebSocket broadcast layer backed by atomic Redis queue structures.',
    challenges: 'Ensuring atomic queue mutations in Redis and clean concurrent client broadcasting.',
    results: 'Sub-second update latency with streamlined patient queue throughput.',
    github_link: 'https://github.com/anirudhkhemriyaa/Cliny',
    live_demo: null,
    featured: false,
  },
  {
    id: 'ai-nav',
    code: 'PRJ-03',
    status: 'BUILT',
    statusClass: 'border-brand-accent/40 bg-brand-accent/10 text-brand-accent',
    name: 'AI Navigation Assistant',
    summary: 'Real-time spatial guidance assistant for visually impaired users.',
    problem: 'Limited affordable real-time accessibility tools for navigating dynamic outdoor/indoor spaces.',
    solution: 'Integrated YOLOv8 object detection with OpenCV position estimation and Pyttsx3 voice feedback.',
    tech_stack: ['Python', 'YOLOv8', 'OpenCV', 'Pyttsx3'],
    architecture: 'Low-latency CV inference loop with spatial sector estimation and prioritized speech output.',
    challenges: 'Balancing detection accuracy against frame processing latency for live audio guidance.',
    results: '15-20 FPS real-time processing with accurate directional obstacle alerts.',
    github_link: 'https://github.com/anirudhkhemriyaa/Visual',
    live_demo: null,
    featured: false,
  },
  {
    id: 'geoimpact',
    code: 'PRJ-04',
    status: 'MVP',
    statusClass: 'border-brand-warn/40 bg-brand-warn/10 text-brand-warn',
    name: 'GeoImpact Intelligence',
    summary: 'Geopolitical analysis platform powered by causal graph propagation.',
    problem: 'High complexity in algorithmically tracing global event ripple effects across supply chains.',
    solution: 'AI-driven platform modeling causal dependency chains with NetworkX graphs and NLP event structuring.',
    tech_stack: ['Python', 'FastAPI', 'NetworkX', 'Graph Algorithms', 'React'],
    architecture: 'Probabilistic impact propagation engine operating over structured knowledge graphs.',
    challenges: 'Designing an extensible event ontology for automated multi-hop impact scoring.',
    results: 'Working MVP generating multi-level dependency cascades for global events.',
    github_link: 'https://github.com/anirudhkhemriyaa',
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
