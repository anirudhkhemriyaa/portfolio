import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Briefcase, Mail, CheckCircle, AlertTriangle, Terminal, Code2, Copy, Check, ExternalLink } from 'lucide-react';
import { SectionHeading, TerminalWindow } from '../components/shared';

const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:8000').replace(/\/+$/, '');
const CONTACT_EMAIL = 'anirudhakhemriya06@gmail.com';

const channels = [
  {
    label: 'EMAIL',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    icon: <Mail size={16} />,
    external: false,
  },
  {
    label: 'LINKEDIN',
    value: 'linkedin.com/in/anirudha-khemriya',
    href: 'https://www.linkedin.com/in/anirudha-khemriya/',
    icon: <Briefcase size={16} />,
    external: true,
  },
  {
    label: 'GITHUB',
    value: 'github.com/anirudhkhemriyaa',
    href: 'https://github.com/anirudhkhemriyaa',
    icon: <Terminal size={16} />,
    external: true,
  },
  {
    label: 'LEETCODE',
    value: 'leetcode.com/u/Anirudha-khemriya',
    href: 'https://leetcode.com/u/Anirudha-khemriya/',
    icon: <Code2 size={16} />,
    external: true,
  },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [responseMsg, setResponseMsg] = useState('');
  const [logs, setLogs] = useState([]);
  const [copied, setCopied] = useState(false);
  const [health, setHealth] = useState('checking'); // checking, online, unconfigured, offline

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_BASE_URL}/health`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        if (data?.mail_configured) {
          setHealth('online');
        } else {
          setHealth('unconfigured');
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setHealth('offline');
      });

    return () => controller.abort();
  }, []);

  const pushLog = (level, text) => {
    const time = new Date().toLocaleTimeString('en-US', { hour12: false });
    setLogs((prev) => [...prev.slice(-4), { time, level, text }]);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setResponseMsg('');
    setLogs([]);

    pushLog('INFO', `opening POST ${API_BASE_URL}/contact`);

    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      let data = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (response.ok) {
        pushLog('OK', `HTTP ${response.status} — message delivered`);
        setStatus('success');
        setResponseMsg(data.message || 'Transmission delivered successfully.');
        setFormData({ name: '', email: '', message: '' });
      } else {
        const detail = data.detail || data.message || `Server returned HTTP ${response.status}.`;
        pushLog('ERR', `HTTP ${response.status} — ${detail}`);
        setStatus('error');
        setResponseMsg(detail);
      }
    } catch {
      pushLog('ERR', 'network unreachable — mail server offline or VITE_API_URL unset');
      setStatus('error');
      setResponseMsg('Could not reach mail server. Use the direct email link below.');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const mailtoFallbackHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    formData.name ? `Portfolio Message from ${formData.name}` : 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(formData.message)}`;

  return (
    <section id="contact" className="py-24 px-4 max-w-7xl mx-auto">
      <SectionHeading
        index="05"
        command="nc -zv contact.sh 443"
        title="Open Channel"
        subtitle="Direct engineering line for backend roles, AI systems, collaborations, or technical discussions."
        className="mb-12"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Channels panel */}
        <div className="lg:col-span-5 space-y-5">
          <TerminalWindow
            title="channels.conf"
            meta="4 ACTIVE"
            footerLeft="PROTOCOL: HTTPS / SMTP"
            footerRight="REPLY: <24H"
          >
            <div className="p-5 space-y-3">
              {channels.map((ch) => (
                <a
                  key={ch.label}
                  href={ch.href}
                  target={ch.external ? '_blank' : undefined}
                  rel={ch.external ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-3.5 p-3 bg-brand-bg border border-brand-border hover:border-brand-accent/60 hover:bg-brand-elevated transition-all group"
                >
                  <div className="w-9 h-9 border border-brand-border-strong bg-brand-secondary flex items-center justify-center text-brand-accent group-hover:border-brand-accent group-hover:bg-brand-accent group-hover:text-brand-bg transition-colors shrink-0">
                    {ch.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] text-brand-dim uppercase tracking-widest">
                      {ch.label}
                    </div>
                    <div className="text-xs font-mono text-white group-hover:text-brand-accent truncate transition-colors">
                      {ch.value}
                    </div>
                  </div>
                  {ch.external && (
                    <ExternalLink size={12} className="text-brand-dim group-hover:text-brand-accent shrink-0" />
                  )}
                </a>
              ))}

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full py-2.5 px-3 border border-brand-border-strong bg-brand-bg hover:border-brand-accent hover:text-brand-accent text-xs uppercase tracking-widest flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check size={13} className="text-brand-ok" />
                    <span className="text-brand-ok">Copied to clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} />
                    <span>[ Copy Email Address ]</span>
                  </>
                )}
              </button>
            </div>
          </TerminalWindow>

          <div className="p-4 border-l-2 border-brand-accent bg-brand-secondary/70 border-y border-r border-brand-border text-xs text-brand-muted leading-relaxed">
            <span className="text-brand-accent font-bold mr-1.5">&gt;</span>
            &ldquo;Building systems that optimize real-world operations — especially repetitive tasks that quietly waste time.&rdquo;
          </div>
        </div>

        {/* Transmission form */}
        <div className="lg:col-span-7">
          <TerminalWindow
            title="transmit_mail.py --interactive"
            meta={status === 'sending' ? 'TX...' : status === 'success' ? 'SENT' : status === 'error' ? 'ERR' : 'READY'}
            footerLeft={`ENDPOINT: ${API_BASE_URL}/contact`}
            footerRight="ENC: JSON / UTF-8"
          >
            <div className="px-6 md:px-8 pt-5 pb-0 flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-widest">
              <span className="text-brand-dim">mail_daemon_status</span>
              {health === 'checking' && (
                <span className="status-chip border-brand-border-strong text-brand-muted">
                  <span className="w-1.5 h-1.5 bg-brand-muted animate-pulse" />
                  SMTP: PROBING...
                </span>
              )}
              {health === 'online' && (
                <span className="status-chip border-brand-ok/40 bg-brand-ok/10 text-brand-ok">
                  <span className="w-1.5 h-1.5 bg-brand-ok animate-pulse" />
                  SMTP: ONLINE
                </span>
              )}
              {health === 'unconfigured' && (
                <span className="status-chip border-brand-warn/40 bg-brand-warn/10 text-brand-warn">
                  <span className="w-1.5 h-1.5 bg-brand-warn" />
                  SMTP: UNCONFIGURED
                </span>
              )}
              {health === 'offline' && (
                <span className="status-chip border-brand-err/40 bg-brand-err/10 text-brand-err">
                  <span className="w-1.5 h-1.5 bg-brand-err" />
                  API: OFFLINE
                </span>
              )}
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-8 pt-4 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-[10px] text-brand-accent uppercase tracking-widest font-semibold">
                    &gt; sender_name
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full bg-brand-bg border border-brand-border-strong px-3.5 py-2.5 text-sm text-white placeholder:text-brand-dim focus:outline-none focus:border-brand-accent focus:shadow-[0_0_0_1px_rgba(125,211,252,0.3)] transition-all font-mono"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-[10px] text-brand-accent uppercase tracking-widest font-semibold">
                    &gt; return_address
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@domain.com"
                    className="w-full bg-brand-bg border border-brand-border-strong px-3.5 py-2.5 text-sm text-white placeholder:text-brand-dim focus:outline-none focus:border-brand-accent focus:shadow-[0_0_0_1px_rgba(125,211,252,0.3)] transition-all font-mono"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="block text-[10px] text-brand-accent uppercase tracking-widest font-semibold">
                  &gt; payload_body
                </label>
                <textarea
                  id="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="What operational challenge or role should we discuss?"
                  className="w-full bg-brand-bg border border-brand-border-strong px-3.5 py-2.5 text-sm text-white placeholder:text-brand-dim focus:outline-none focus:border-brand-accent focus:shadow-[0_0_0_1px_rgba(125,211,252,0.3)] transition-all font-mono resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full terminal-button terminal-button-primary py-3.5 disabled:opacity-50"
              >
                {status === 'sending' ? (
                  <span className="inline-flex items-center gap-2.5">
                    <span className="w-3.5 h-3.5 border-2 border-brand-bg border-t-transparent rounded-full animate-spin" />
                    <span>[ Transmitting Payload... ]</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2">
                    <Send size={14} />
                    <span>[ Execute Transmission ]</span>
                  </span>
                )}
              </button>

              {/* Console output */}
              {(logs.length > 0 || status === 'success' || status === 'error') && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-brand-bg border border-brand-border-strong p-3.5 font-mono text-[11px] space-y-1.5"
                >
                  {logs.map((entry, idx) => (
                    <div key={`${entry.time}-${idx}`} className="flex items-start gap-2">
                      <span className="text-brand-dim shrink-0">{entry.time}</span>
                      <span
                        className={`shrink-0 font-bold ${
                          entry.level === 'OK'
                            ? 'text-brand-ok'
                            : entry.level === 'ERR'
                              ? 'text-brand-err'
                              : 'text-brand-accent'
                        }`}
                      >
                        [{entry.level}]
                      </span>
                      <span className="text-brand-muted break-words">{entry.text}</span>
                    </div>
                  ))}

                  {status === 'success' && (
                    <div className="pt-1.5 mt-1.5 border-t border-brand-border flex items-center gap-2 text-brand-ok">
                      <CheckCircle size={13} />
                      <span>{responseMsg}</span>
                    </div>
                  )}

                  {status === 'error' && (
                    <div className="pt-1.5 mt-1.5 border-t border-brand-border space-y-2">
                      <div className="flex items-start gap-2 text-brand-err">
                        <AlertTriangle size={13} className="shrink-0 mt-0.5" />
                        <span>{responseMsg}</span>
                      </div>
                      <a
                        href={mailtoFallbackHref}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 border border-brand-accent/50 bg-brand-accent/10 text-brand-accent hover:bg-brand-accent hover:text-brand-bg transition-colors uppercase tracking-wider text-[10px]"
                      >
                        <Mail size={11} />
                        Open Direct Mailto Fallback
                      </a>
                    </div>
                  )}
                </motion.div>
              )}
            </form>
          </TerminalWindow>
        </div>
      </div>
    </section>
  );
};

export default Contact;
