import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import About from './sections/About';
import Contact from './sections/Contact';
import TerminalInterface from './components/TerminalInterface';
import { Atmosphere, ResumeModal } from './components/shared';

function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-brand-bg text-brand-text">
      <Atmosphere className="fixed" />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero onOpenResume={() => setResumeOpen(true)} />
          <About />
          <Projects />
          <Skills />
          <Experience />
          <Contact />
        </main>

        <TerminalInterface onOpenResume={() => setResumeOpen(true)} />
        <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

        <footer className="border-t border-brand-border-strong bg-brand-secondary/80 px-4 py-8 font-mono text-xs">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-brand-muted">
              <span className="w-2 h-2 bg-brand-ok inline-block animate-pulse" />
              <span>&copy; {new Date().getFullYear()} ANIRUDHA KHEMRIYA</span>
              <span className="text-brand-dim">//</span>
              <span className="text-brand-accent">EXIT CODE 0</span>
            </div>
            <div className="text-[11px] text-brand-dim uppercase tracking-widest">
              BUILD: v2.2.0-terminal-hardened
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
