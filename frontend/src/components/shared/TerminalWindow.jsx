const TerminalWindow = ({
  title = '~/portfolio -- zsh',
  meta = 'SSH',
  footerLeft,
  footerRight,
  children,
  className = '',
  ambientGlow = false,
}) => (
  <div className={`terminal-window ${ambientGlow ? 'terminal-window-glow' : ''} ${className}`}>
    <div className="terminal-window-bar">
      <div className="terminal-window-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <span className="terminal-window-title">{title}</span>
      <span className="terminal-window-meta">
        <span className="w-1.5 h-1.5 bg-brand-ok inline-block animate-pulse" />
        <span>{meta}</span>
      </span>
    </div>
    <div className="terminal-window-content">{children}</div>
    {(footerLeft || footerRight) && (
      <div className="terminal-window-footer">
        <span>{footerLeft}</span>
        <span>{footerRight}</span>
      </div>
    )}
  </div>
);

export default TerminalWindow;
