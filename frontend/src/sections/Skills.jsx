import { motion } from 'framer-motion';
import { Server, Cpu, Layout, Box } from 'lucide-react';
import { SectionHeading, TerminalWindow } from '../components/shared';

const skillGroups = [
  {
    dir: 'languages/',
    title: 'Languages & Core',
    icon: <Cpu size={15} />,
    skills: ['Python', 'C', 'C++', 'JavaScript', 'SQL', 'DSA / OOP', 'DBMS / OS / CN'],
  },
  {
    dir: 'backend/',
    title: 'Backend & Databases',
    icon: <Server size={15} />,
    skills: ['FastAPI', 'Django', 'Node.js', 'REST APIs', 'Auth & AuthZ', 'Celery', 'PostgreSQL', 'MongoDB', 'Redis', 'Neo4j'],
  },
  {
    dir: 'frontend/',
    title: 'Frontend & UI',
    icon: <Layout size={15} />,
    skills: ['React.js', 'Next.js', 'JavaScript', 'Tailwind CSS', 'HTML / CSS'],
  },
  {
    dir: 'cloud-devops/',
    title: 'Cloud, DevOps & Tools',
    icon: <Box size={15} />,
    skills: ['AWS (EC2, S3)', 'Docker', 'Nginx', 'Git / GitHub', 'Linux', 'Software Eng.'],
  },
];

const Skills = () => {
  const totalSkills = skillGroups.reduce((acc, g) => acc + g.skills.length, 0);

  return (
    <section id="skills" className="py-24 px-4 bg-brand-secondary/35 border-y border-brand-border">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          index="03"
          command="tree -L 2 ./stack/"
          title="Skills Directory"
          subtitle="Core runtime languages, frameworks, AI pipelines, and infrastructure tooling."
          className="mb-12"
        />

        <TerminalWindow
          title="./stack -- directory listing"
          meta="TREE"
          footerLeft={`${skillGroups.length} directories, ${totalSkills} modules indexed`}
          footerRight="MODE: 0755  |  rwxr-xr-x"
        >
          <div className="p-6 md:p-8">
            <div className="text-xs font-mono text-brand-accent font-bold mb-6 flex items-center gap-2">
              <span className="text-brand-ok">.</span>
              <span>/home/anirudha/stack/</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {skillGroups.map((group, groupIndex) => (
                <motion.div
                  key={group.dir}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: groupIndex * 0.08 }}
                  className="font-mono"
                >
                  <div className="flex items-center gap-2 pb-2.5 mb-2.5 border-b border-brand-border-strong">
                    <span className="text-brand-accent">{group.icon}</span>
                    <span className="text-sm font-bold text-white">{group.dir}</span>
                  </div>
                  <p className="text-[10px] text-brand-dim uppercase tracking-widest mb-3">
                    # {group.title}
                  </p>

                  <ul className="space-y-1.5 text-xs">
                    {group.skills.map((skill, idx) => {
                      const isLast = idx === group.skills.length - 1;
                      return (
                        <li
                          key={skill}
                          className="flex items-center gap-2 group cursor-default py-0.5 px-1 -mx-1 hover:bg-brand-accent/10 transition-colors"
                        >
                          <span className="text-brand-dim select-none">
                            {isLast ? '└──' : '├──'}
                          </span>
                          <span className="w-1.5 h-1.5 bg-brand-border-strong group-hover:bg-brand-accent transition-colors shrink-0" />
                          <span className="text-brand-muted group-hover:text-white transition-colors">
                            {skill}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </TerminalWindow>
      </div>
    </section>
  );
};

export default Skills;
