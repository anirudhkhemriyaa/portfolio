import { motion } from 'framer-motion';
import { ArrowRight, Download, Terminal as TerminalIcon, Activity, Cpu, ShieldCheck } from 'lucide-react';
import TypingEffect from '../components/TypingEffect';
import { BlinkingCursor, TerminalButton, TerminalWindow } from '../components/shared';

const bootLines = [
  { tag: 'OK', color: 'text-brand-ok', text: 'loading runtime :: python / fastapi / redis / react' },
  { tag: 'OK', color: 'text-brand-ok', text: 'mounting modules :: awm, clinic-queue, ai-nav, geoimpact' },
  { tag: 'SYS', color: 'text-brand-accent', text: 'profile ready :: open for engineering roles & collaborations' },
];

const telemetry = [
  { label: 'ROLE', value: 'Backend Intern @ Hummcare' },
  { label: 'WORK', value: 'Payments · Notify · Admin' },
  { label: 'STACK', value: 'FastAPI · Django · Docker' },
  { label: 'DSA', value: '400+ LeetCode Solved' },
];

const Hero = () => {
  return (
    <section id="home" className="pt-28 pb-20 px-4 min-h-screen flex flex-col justify-center max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="w-full max-w-5xl mx-auto"
      >
        <TerminalWindow
          title="session://anirudha-khemriya/portfolio -- zsh 5.9"
          meta="SYS:ONLINE"
          ambientGlow
          footerLeft="HOST: IN-GWALIOR // ARCH: X86_64 // KERNEL: SYSTEM-ENG-V2.2"
          footerRight="UTF-8  |  LF  |  EXIT 0"
        >
          <div className="p-6 md:p-10 font-mono space-y-7">
            {/* Boot sequence */}
            <div className="space-y-1.5 text-xs md:text-sm border-b border-brand-border pb-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-brand-ok font-semibold">anirudha@sys</span>
                <span className="text-brand-dim">:~$</span>
                <span className="text-brand-accent">
                  <TypingEffect text="./init_portfolio.sh --profile=engineer" delay={35} />
                </span>
                <BlinkingCursor />
              </div>

              <div className="pt-2 space-y-1">
                {bootLines.map((line, i) => (
                  <motion.div
                    key={line.text}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.0 + i * 0.25 }}
                    className="flex items-start gap-2 text-[11px] md:text-xs"
                  >
                    <span className={`${line.color} shrink-0 font-bold`}>[{line.tag}]</span>
                    <span className="text-brand-muted">{line.text}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Identity grid */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.35, duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
            >
              {/* Portrait frame */}
              <div className="md:col-span-3 flex flex-col items-start gap-3">
                <div className="relative p-1.5 border border-brand-accent/60 bg-brand-bg terminal-corners w-36 h-36 md:w-full md:h-auto md:aspect-square">
                  <img
                    src="/profile.jpeg"
                    alt="Anirudha Khemriya"
                    className="w-full h-full object-cover grayscale contrast-125 hover:grayscale-0 transition-all duration-300"
                    onError={(e) => {
                      e.target.src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anirudha';
                    }}
                  />
                  <div className="absolute top-2.5 right-2.5 px-1.5 py-0.5 bg-brand-bg/90 border border-brand-ok/50 text-[9px] text-brand-ok uppercase tracking-widest flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-brand-ok animate-pulse" />
                    live
                  </div>
                </div>
                <div className="text-[10px] text-brand-dim uppercase tracking-widest flex items-center gap-1.5">
                  <ShieldCheck size={12} className="text-brand-ok" />
                  <span>id: anirudha_khemriya</span>
                </div>
              </div>

              {/* Primary statement */}
              <div className="md:col-span-9 space-y-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="status-chip border-brand-accent/40 bg-brand-accent/10 text-brand-accent">
                      <TerminalIcon size={10} />
                      whoami
                    </span>
                    <span className="status-chip border-brand-border-strong text-brand-muted">
                      ITM Gwalior &apos;28 :: CSE
                    </span>
                    <span className="status-chip border-brand-ok/40 bg-brand-ok/10 text-brand-ok">
                      <Activity size={10} />
                      available
                    </span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white uppercase leading-[1.05]">
                    Anirudha<br className="hidden sm:block" />{' '}
                    <span className="text-brand-accent">Khemriya</span>
                  </h1>

                  <p className="mt-3 text-sm sm:text-base text-brand-text/90 border-l-2 border-brand-accent pl-3.5 py-0.5">
                    Backend-focused intern &amp; systems builder — working across payments, notifications, and admin workflows to ship reliable software that solves real problems.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <TerminalButton href="#projects" variant="primary">
                    View Projects <ArrowRight size={14} />
                  </TerminalButton>
                  <TerminalButton href="/Anirudha-Khemriya-Resume.pdf" download="Anirudha-Khemriya-Resume.pdf">
                    Resume.pdf <Download size={14} />
                  </TerminalButton>
                  <TerminalButton href="#contact">
                    Transmit Mail
                  </TerminalButton>
                </div>
              </div>
            </motion.div>

            {/* Telemetry strip */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.65 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-brand-border bg-brand-bg/90 divide-y sm:divide-y-0 sm:divide-x divide-brand-border"
            >
              {telemetry.map((item) => (
                <div key={item.label} className="p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-[10px] text-brand-accent uppercase tracking-widest">
                    <Cpu size={11} />
                    <span>{item.label}</span>
                  </div>
                  <div className="text-xs font-semibold text-white">{item.value}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </TerminalWindow>
      </motion.div>
    </section>
  );
};

export default Hero;
