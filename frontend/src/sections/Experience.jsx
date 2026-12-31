import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase, GitCommitHorizontal } from 'lucide-react';
import { SectionHeading } from '../components/shared';

const experiences = [
  {
    hash: 'f4b8e2d',
    branch: 'HEAD -> main',
    branchClass: 'border-brand-ok/40 bg-brand-ok/10 text-brand-ok',
    date: 'Internship',
    title: 'Backend Intern',
    company: 'Hummcare',
    location: null,
    description:
      'Contributed to the payments system (processing & transaction workflows), notification system (timely user updates & alerts), and admin portal backend. Developed REST APIs with database integration, debugged/tested features, and collaborated via Git in a real-world codebase.',
    tags: ['Payments System', 'Notification System', 'Admin Portal', 'REST APIs', 'Databases'],
  },
  {
    hash: 'c82d4a9',
    branch: 'win/ai-hackathon',
    branchClass: 'border-brand-warn/40 bg-brand-warn/10 text-brand-warn',
    date: 'March 2026',
    title: '1st Place — AI Innovation Hackathon',
    company: 'Hackathon Winner',
    location: 'India',
    description:
      'Won 1st Place for developing a real-time assistive navigation system for visually impaired users using computer vision.',
    tags: ['1st Place', 'Computer Vision', 'Accessibility'],
  },
  {
    hash: '7e5a1b3',
    branch: 'win/techrythm',
    branchClass: 'border-brand-accent/40 bg-brand-accent/10 text-brand-accent',
    date: '2025',
    title: 'Top 10 Nationally — TechRythm Hackathon',
    company: 'National Finalist',
    location: 'India',
    description:
      'Designed a grievance redressal platform with complaint tracking, role-based workflows, and status monitoring.',
    tags: ['Top 10 National', 'RBAC', 'Workflows'],
  },
  {
    hash: 'e71b8d4',
    branch: 'milestone/dsa',
    branchClass: 'border-brand-accent/40 bg-brand-accent/10 text-brand-accent',
    date: 'Ongoing',
    title: 'Algorithmic Problem Solving',
    company: 'LeetCode (400+ Solved)',
    location: 'Online',
    description:
      'Solved 400+ Data Structures and Algorithms problems across arrays, dynamic programming, trees, and graph algorithms.',
  },
  {
    hash: 'a94f2c1',
    branch: 'edu/btech-cse',
    branchClass: 'border-brand-border-strong bg-brand-elevated text-brand-muted',
    date: '2024 - 2028',
    title: 'B.Tech in Computer Science Engineering',
    company: 'Institute of Technology and Management, Gwalior',
    location: 'CGPA: 7.58/10',
    description:
      'Core coursework in DSA, OOP, DBMS, OS, Computer Networks, and Software Engineering alongside practical backend & AI system builds.',
  },
];

const TimelineItem = ({ item, index }) => (
  <motion.article
    initial={{ opacity: 0, x: -16 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.08 }}
    className="relative pl-10 md:pl-12"
  >
    {/* Node marker */}
    <div className="absolute left-0 top-5 w-5 h-5 bg-brand-bg border-2 border-brand-accent flex items-center justify-center z-10">
      <div className="w-1.5 h-1.5 bg-brand-accent" />
    </div>
    {/* Horizontal tick */}
    <div className="absolute left-5 top-7 w-5 md:w-7 h-[1px] bg-brand-border-strong" />

    <div className="terminal-card terminal-corners p-5 md:p-6">
      <div className="flex flex-wrap items-center gap-2 mb-3 text-[11px] font-mono">
        <span className="inline-flex items-center gap-1 text-brand-warn font-semibold">
          <GitCommitHorizontal size={14} />
          {item.hash}
        </span>
        <span className={`status-chip ${item.branchClass}`}>
          {item.branch}
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-brand-accent text-[11px]">
          <Calendar size={12} />
          {item.date}
        </span>
      </div>

      <h3 className="text-lg md:text-xl font-bold text-white tracking-tight mb-1.5">
        {item.title}
      </h3>

      <div className="flex flex-wrap items-center gap-3 text-xs text-brand-muted mb-3">
        <span className="inline-flex items-center gap-1.5">
          <Briefcase size={12} className="text-brand-accent" />
          {item.company}
        </span>
        {item.location && (
          <>
            <span className="text-brand-dim">//</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={12} className="text-brand-accent" />
              {item.location}
            </span>
          </>
        )}
      </div>

      <p className="text-xs md:text-sm text-brand-muted leading-relaxed">
        {item.description}
      </p>

      {item.tags && item.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-brand-border">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-mono bg-brand-bg text-brand-accent/90 border border-brand-border-strong px-2 py-0.5 uppercase tracking-wider"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  </motion.article>
);

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-4 max-w-7xl mx-auto">
      <SectionHeading
        index="04"
        command="git log --graph --decorate --oneline"
        title="Experience & Milestones"
        subtitle="Chronological engineering log across backend internship work, academics, DSA, and shipped systems."
        className="mb-12"
      />

      <div className="relative max-w-4xl">
        {/* Vertical git rail */}
        <div className="absolute left-[9px] top-0 bottom-0 w-[2px] bg-gradient-to-b from-brand-accent via-brand-border-strong to-transparent" />

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <TimelineItem key={exp.hash} item={exp} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
