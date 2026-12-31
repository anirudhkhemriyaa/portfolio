import { useState, useEffect } from 'react';
import { Briefcase, Mail, Terminal as TerminalIcon, Code2, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { name: 'home', href: '#home', label: '~/home' },
  { name: 'about', href: '#about', label: './about' },
  { name: 'projects', href: '#projects', label: './projects' },
  { name: 'skills', href: '#skills', label: './skills' },
  { name: 'experience', href: '#experience', label: './log' },
  { name: 'contact', href: '#contact', label: './contact' },
];

const socialItems = [
  { icon: <TerminalIcon size={15} />, href: 'https://github.com/anirudhkhemriyaa', label: 'GitHub' },
  { icon: <Briefcase size={15} />, href: 'https://www.linkedin.com/in/anirudha-khemriya/', label: 'LinkedIn' },
  { icon: <Code2 size={15} />, href: 'https://leetcode.com/u/Anirudha-khemriya/', label: 'LeetCode' },
  { icon: <Mail size={15} />, href: 'mailto:anirudhakhemriya06@gmail.com', label: 'Email' },
];

const Navbar = () => {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = navItems.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(navItems[i].name);
        if (el && el.offsetTop <= scrollPos) {
          setActive(navItems[i].name);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-brand-border-strong"
    >
      <div className="max-w-7xl mx-auto h-14 px-4 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="w-7 h-7 border border-brand-accent/60 bg-brand-accent/10 flex items-center justify-center text-brand-accent rounded-[1px] group-hover:bg-brand-accent group-hover:text-brand-bg transition-colors">
            <TerminalIcon size={15} />
          </div>
          <span className="font-bold tracking-wider text-sm uppercase text-white">
            anirudha<span className="text-brand-accent">.sh</span>
          </span>
          <span className="hidden lg:inline-flex items-center gap-1.5 ml-2 px-1.5 py-0.5 border border-brand-ok/40 bg-brand-ok/10 text-[9px] text-brand-ok uppercase tracking-widest">
            <span className="w-1.5 h-1.5 bg-brand-ok animate-pulse" />
            online
          </span>
          <span className="hidden xl:inline-flex items-center gap-1 px-1.5 py-0.5 border border-brand-border text-[9px] text-brand-dim font-mono">
            shell: Ctrl+`
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = active === item.name;
            return (
              <li key={item.name}>
                <a
                  href={item.href}
                  className={`px-2.5 py-1.5 text-xs font-mono tracking-wide border transition-all duration-150 ${
                    isActive
                      ? 'border-brand-accent/60 bg-brand-accent/10 text-brand-accent'
                      : 'border-transparent text-brand-muted hover:text-white hover:border-brand-border-strong'
                  }`}
                >
                  {isActive ? `[${item.label}]` : item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <div className="hidden sm:flex items-center gap-1">
            {socialItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="w-8 h-8 flex items-center justify-center border border-brand-border text-brand-muted hover:border-brand-accent hover:text-brand-accent hover:bg-brand-accent/10 transition-colors"
                title={item.label}
                aria-label={item.label}
              >
                {item.icon}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden w-8 h-8 flex items-center justify-center border border-brand-border-strong text-brand-accent hover:bg-brand-accent/10"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden border-t border-brand-border bg-brand-bg/98"
          >
            <ul className="p-3 space-y-1">
              {navItems.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block px-3 py-2 text-xs font-mono border ${
                      active === item.name
                        ? 'border-brand-accent/60 bg-brand-accent/10 text-brand-accent'
                        : 'border-brand-border text-brand-muted hover:text-white'
                    }`}
                  >
                    <span className="text-brand-dim mr-2">$</span>cd {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="px-3 pb-3 flex items-center gap-2 sm:hidden">
              {socialItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex-1 py-2 flex items-center justify-center gap-1.5 border border-brand-border text-brand-muted hover:border-brand-accent hover:text-brand-accent text-[10px] uppercase"
                >
                  {item.icon}
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
