import type { ReactNode } from 'react';
import Reveal from './Reveal';

export function SectionHeading({
  eyebrow,
  title,
  accent,
  lead,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lead?: string;
}) {
  return (
    <Reveal className="section-head">
      <span className="glass-chip eyebrow">
        <span className="eyebrow-line" aria-hidden="true" />
        {eyebrow}
      </span>
      <h2 className="section-title">
        {title}
        {accent ? (
          <>
            {' '}
            <span className="gradient-text">{accent}</span>
          </>
        ) : null}
      </h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </Reveal>
  );
}

export function Section({
  id,
  children,
  className = '',
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`section ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}
