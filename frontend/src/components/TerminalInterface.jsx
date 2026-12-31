import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, ChevronRight } from 'lucide-react';

const AVAILABLE_COMMANDS = [
  'help',
  'whoami',
  'neofetch',
  'ls',
  'about',
  'projects',
  'skills',
  'experience',
  'contact',
  'resume',
  'github',
  'linkedin',
  'leetcode',
  'email',
  'status',
  'clear',
  'exit',
];

const TerminalInterface = ({ onOpenResume }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [history, setHistory] = useState([
    { type: 'system', content: 'ANIRUDHA-OS v2.2.0-terminal (tty0)' },
    { type: 'output', content: "Type 'help' to list commands. Use Tab to autocomplete." },
  ]);
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    const handleGlobalKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === '`') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawInput) => {
    const cmd = rawInput.trim().toLowerCase();
    const next = [...history, { type: 'input', content: rawInput }];

    if (rawInput.trim()) {
      setCmdHistory((prev) => [rawInput.trim(), ...prev].slice(0, 30));
    }
    setHistoryIdx(-1);

    switch (cmd) {
      case 'help':
        next.push({
          type: 'output',
          content: [
            'COMMANDS:',
            '  whoami       identity summary',
            '  neofetch     system specs & stack',
            '  ls           list portfolio sections',
            '  about        jump to #about',
            '  projects     jump to #projects',
            '  skills       jump to #skills',
            '  experience   jump to #experience',
            '  contact      jump to #contact',
            '  resume       preview Anirudha-Khemriya-Resume.pdf',
            '  github       open GitHub profile',
            '  linkedin     open LinkedIn profile',
            '  leetcode     open LeetCode profile',
            '  email        copy/show contact email',
            '  status       check API connectivity',
            '  clear        clear terminal output',
            '  exit         close shell window',
          ].join('\n'),
        });
        break;
      case 'whoami':
        next.push({
          type: 'output',
          content: "Anirudha Khemriya :: Backend Intern @ Hummcare | ITM Gwalior CSE '28",
        });
        break;
      case 'neofetch':
        next.push({
          type: 'output',
          content: [
            'anirudha@sys',
            '------------',
            'OS:       Portfolio-OS v2.2 (Terminal Hardened)',
            'Role:     Backend Intern @ Hummcare',
            'Worked:   Payments System / Notification System / Admin Portal',
            'Wins:     1st Place AI Hackathon 2026 | Top 10 TechRythm 2025',
            'Stack:    FastAPI / Django / Celery / Redis / Neo4j / Docker / AWS',
            'DSA:      400+ LeetCode solved',
            'Edu:      ITM Gwalior (CSE \'28)',
            'Status:   OPEN TO WORK',
          ].join('\n'),
        });
        break;
      case 'ls':
        next.push({
          type: 'output',
          content: 'about.md   projects/   stack/   experience.log   contact.sh   Anirudha-Khemriya-Resume.pdf',
        });
        break;
      case 'about':
        next.push({ type: 'ok', content: '[OK] navigating to #about' });
        window.location.hash = '#about';
        break;
      case 'projects':
        next.push({ type: 'ok', content: '[OK] mounting #projects (4 systems)' });
        window.location.hash = '#projects';
        break;
      case 'skills':
        next.push({ type: 'ok', content: '[OK] navigating to #skills' });
        window.location.hash = '#skills';
        break;
      case 'experience':
        next.push({ type: 'ok', content: '[OK] reading git log (#experience)' });
        window.location.hash = '#experience';
        break;
      case 'contact':
        next.push({ type: 'ok', content: '[OK] opening transmission console (#contact)' });
        window.location.hash = '#contact';
        break;
      case 'resume': {
        next.push({ type: 'ok', content: '[OK] opening preview: Anirudha-Khemriya-Resume.pdf' });
        if (onOpenResume) {
          onOpenResume();
        } else {
          window.open('/Anirudha-Khemriya-Resume.pdf', '_blank', 'noopener,noreferrer');
        }
        break;
      }
      case 'github':
        next.push({ type: 'ok', content: '[OK] opening github.com/anirudhkhemriyaa' });
        window.open('https://github.com/anirudhkhemriyaa', '_blank', 'noopener,noreferrer');
        break;
      case 'linkedin':
        next.push({ type: 'ok', content: '[OK] opening linkedin.com/in/anirudha-khemriya' });
        window.open('https://www.linkedin.com/in/anirudha-khemriya/', '_blank', 'noopener,noreferrer');
        break;
      case 'leetcode':
        next.push({ type: 'ok', content: '[OK] opening leetcode.com/u/Anirudha-khemriya' });
        window.open('https://leetcode.com/u/Anirudha-khemriya/', '_blank', 'noopener,noreferrer');
        break;
      case 'email':
        next.push({ type: 'ok', content: 'MAIL: anirudhakhemriya06@gmail.com' });
        break;
      case 'status': {
        const apiBase = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/+$/, '');
        next.push({ type: 'output', content: `probing ${apiBase}/health ...` });
        setHistory(next);
        setInput('');
        fetch(`${apiBase}/health`)
          .then((r) => r.json())
          .then((d) => {
            setHistory((prev) => [
              ...prev,
              {
                type: d.mail_configured ? 'ok' : 'err',
                content: d.mail_configured
                  ? `[200 OK] API online | SMTP configured (${d.mail_server}:${d.mail_port})`
                  : `[WARN] API online | SMTP NOT configured: ${d.config_issue || 'missing env vars'}`,
              },
            ]);
          })
          .catch(() => {
            setHistory((prev) => [
              ...prev,
              { type: 'err', content: `[ERR] cannot reach backend at ${apiBase}` },
            ]);
          });
        return;
      }
      case 'clear':
        setHistory([{ type: 'system', content: 'console cleared.' }]);
        setInput('');
        return;
      case 'exit':
        setIsOpen(false);
        setInput('');
        return;
      case '':
        break;
      default:
        next.push({
          type: 'err',
          content: `command not found: ${cmd}. Type 'help' for valid commands.`,
        });
    }

    setHistory(next);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
        return;
      }
      const nextIdx = historyIdx - 1;
      setHistoryIdx(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const partial = input.trim().toLowerCase();
      if (!partial) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(partial));
      if (match) setInput(match);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="w-[92vw] sm:w-[580px] h-[390px] bg-brand-bg border border-brand-accent/60 shadow-[0_24px_64px_rgba(0,0,0,0.85),0_0_24px_rgba(125,211,252,0.12)] flex flex-col overflow-hidden mb-3"
          >
            <div className="bg-brand-elevated px-3.5 py-2 border-b border-brand-border-strong flex items-center justify-between">
              <div className="flex items-center gap-2 text-[11px] text-brand-accent font-mono uppercase tracking-widest">
                <TerminalIcon size={13} />
                <span>anirudha-shell :: tty0</span>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-brand-muted hover:text-white transition-colors p-0.5 cursor-pointer"
                aria-label="Close terminal"
              >
                <X size={15} />
              </button>
            </div>

            <div
              ref={scrollRef}
              onClick={() => inputRef.current && inputRef.current.focus()}
              className="flex-1 p-4 font-mono text-xs overflow-y-auto space-y-1.5 cursor-text"
            >
              {history.map((entry, idx) => (
                <div key={idx} className="whitespace-pre-wrap break-words leading-relaxed">
                  {entry.type === 'input' ? (
                    <div className="flex items-center gap-1.5">
                      <span className="text-brand-ok shrink-0">guest@sys:~$</span>
                      <span className="text-white">{entry.content}</span>
                    </div>
                  ) : entry.type === 'system' ? (
                    <span className="text-brand-accent font-semibold">{entry.content}</span>
                  ) : entry.type === 'ok' ? (
                    <span className="text-brand-ok">{entry.content}</span>
                  ) : entry.type === 'err' ? (
                    <span className="text-brand-err">{entry.content}</span>
                  ) : (
                    <span className="text-brand-muted">{entry.content}</span>
                  )}
                </div>
              ))}

              <div className="flex items-center gap-1.5 pt-1">
                <span className="text-brand-ok shrink-0">guest@sys:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="bg-transparent border-none outline-none text-white w-full caret-brand-accent"
                  spellCheck="false"
                  autoComplete="off"
                  aria-label="Terminal command input"
                />
              </div>
            </div>

            <div className="bg-brand-secondary px-3.5 py-1.5 border-t border-brand-border flex items-center justify-between text-[10px] text-brand-dim font-mono uppercase tracking-widest">
              <span>TAB: complete · ↑↓: history · Ctrl+`: toggle</span>
              <span className="text-brand-ok">● online</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`h-11 px-4 font-mono text-xs font-bold uppercase tracking-widest border flex items-center gap-2 shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-colors cursor-pointer ${
          isOpen
            ? 'bg-brand-accent text-brand-bg border-brand-accent'
            : 'bg-brand-elevated text-brand-accent border-brand-accent/60 hover:bg-brand-accent hover:text-brand-bg'
        }`}
        aria-label="Toggle interactive terminal"
        title="Toggle shell (Ctrl+`)"
      >
        <ChevronRight size={14} />
        <span>{isOpen ? '[ CLOSE ]' : '>_ SHELL'}</span>
        {!isOpen && (
          <kbd className="hidden sm:inline-block ml-1 px-1 py-0.5 border border-brand-border-strong bg-brand-bg text-[9px] text-brand-muted font-normal tracking-normal">
            Ctrl+`
          </kbd>
        )}
      </motion.button>
    </div>
  );
};

export default TerminalInterface;
