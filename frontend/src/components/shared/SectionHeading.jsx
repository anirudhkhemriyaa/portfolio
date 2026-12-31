import BlinkingCursor from './BlinkingCursor';

const SectionHeading = ({ index, command, title, subtitle, className = '' }) => (
  <div className={`section-heading-wrap ${className}`}>
    <div className="flex flex-wrap items-center gap-3">
      {index && <span className="section-index">{index}</span>}
      <div className="section-heading">
        <span className="text-brand-ok">anirudha@sys</span>
        <span className="text-brand-dim">:</span>
        <span className="text-brand-accent">~</span>
        <span className="text-brand-dim">$</span>
        <span className="text-brand-text">{command}</span>
        <BlinkingCursor />
      </div>
    </div>
    {title && (
      <div className="section-title-rule">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight uppercase text-white shrink-0">
          {title}
        </h2>
      </div>
    )}
    {subtitle && (
      <p className="text-xs md:text-sm text-brand-muted max-w-2xl">
        <span className="text-brand-dim mr-2">//</span>
        {subtitle}
      </p>
    )}
  </div>
);

export default SectionHeading;
