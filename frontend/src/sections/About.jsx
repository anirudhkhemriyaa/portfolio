import { motion } from 'framer-motion';
import { Code2, Brain, Zap, Target } from 'lucide-react';
import { SectionHeading, TerminalWindow } from '../components/shared';

const AboutFeature = ({ code, icon, title, description, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="terminal-card terminal-corners p-5 space-y-3"
  >
    <div className="flex items-center justify-between">
      <div className="w-9 h-9 border border-brand-accent/40 bg-brand-accent/10 flex items-center justify-center text-brand-accent">
        {icon}
      </div>
      <span className="text-[10px] text-brand-dim uppercase tracking-widest">{code}</span>
    </div>
    <h4 className="text-white font-bold uppercase tracking-wide text-sm">{title}</h4>
    <p className="text-xs text-brand-muted leading-relaxed">
      {description}
    </p>
  </motion.div>
);

const About = () => {
  return (
    <section id="about" className="py-24 px-4 max-w-7xl mx-auto">
      <SectionHeading
        index="01"
        command="cat about.md"
        title="System Engineering Mindset"
        subtitle="Building useful, efficient, production-minded software — honest about what it optimizes for."
        className="mb-12"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6">
          <TerminalWindow
            title="about.md -- read-only"
            meta="MARKDOWN"
            footerLeft="LINES: 18  |  WORDS: 138"
            footerRight="FORMAT: UTF-8"
          >
            <div className="p-6 space-y-5 text-xs md:text-sm leading-relaxed text-brand-muted">
              <div className="flex gap-3">
                <span className="text-brand-dim select-none">01</span>
                <p>
                  Computer Science undergraduate at <span className="text-white font-semibold">RGPV Gwalior</span> focused on{' '}
                  <span className="text-brand-accent">AI integration</span> and{' '}
                  <span className="text-brand-accent">system engineering</span>. I build tools that eliminate real operational friction — especially repetitive workflows that quietly drain hours.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-brand-dim select-none">02</span>
                <p>
                  My architecture prioritizes reliability, asynchronous execution, and clean boundaries. I&apos;ve solved{' '}
                  <span className="text-brand-ok font-semibold">200+ LeetCode problems</span>, sharpening algorithmic rigor, data-structure intuition, and runtime optimization.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-brand-dim select-none">03</span>
                <p>
                  As a <span className="text-brand-ok font-semibold">backend-focused intern</span>, I&apos;ve worked on the{' '}
                  <span className="text-white font-semibold">payments system</span>,{' '}
                  <span className="text-white font-semibold">notification system</span>, and{' '}
                  <span className="text-white font-semibold">admin portal</span> — strengthening my understanding of APIs, workflows, and building reliable software that solves real problems.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-brand-dim select-none">04</span>
                <p>
                  Core delivery stack centers on <span className="text-brand-accent">Python</span>,{' '}
                  <span className="text-brand-accent">FastAPI</span>, <span className="text-brand-accent">Redis</span>,{' '}
                  <span className="text-brand-accent">PostgreSQL</span>, and distributed task queues to ship responsive AI-backed backends into production.
                </p>
              </div>

              <div className="pt-4 border-t border-brand-border grid grid-cols-3 gap-3 text-center">
                <div className="p-2.5 bg-brand-bg border border-brand-border">
                  <div className="text-lg font-bold text-brand-accent">200+</div>
                  <div className="text-[10px] text-brand-dim uppercase tracking-widest">DSA Solved</div>
                </div>
                <div className="p-2.5 bg-brand-bg border border-brand-border">
                  <div className="text-lg font-bold text-brand-ok">4+</div>
                  <div className="text-[10px] text-brand-dim uppercase tracking-widest">Core Systems</div>
                </div>
                <div className="p-2.5 bg-brand-bg border border-brand-border">
                  <div className="text-lg font-bold text-white">60%</div>
                  <div className="text-[10px] text-brand-dim uppercase tracking-widest">Ops Time Saved</div>
                </div>
              </div>
            </div>
          </TerminalWindow>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AboutFeature
            code="MOD_01"
            icon={<Code2 size={18} />}
            title="Problem Solving"
            description="200+ LeetCode problems solved across arrays, DP, and graphs. Disciplined DSA & complexity analysis."
            delay={0.05}
          />
          <AboutFeature
            code="MOD_02"
            icon={<Brain size={18} />}
            title="AI Integration"
            description="Connecting LLMs, NLP, and computer vision models into reliable production backend pipelines."
            delay={0.1}
          />
          <AboutFeature
            code="MOD_03"
            icon={<Zap size={18} />}
            title="Async Architecture"
            description="Optimizing throughput and fault tolerance via Redis, Celery task queues, and async I/O."
            delay={0.15}
          />
          <AboutFeature
            code="MOD_04"
            icon={<Target size={18} />}
            title="Operational Focus"
            description="Shipping systems built around measurable real-world impact like queue flow and workflow automation."
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
};

export default About;
