import { Section, SectionHeading } from './Section';
import Reveal from './Reveal';
import type { ExperienceItem } from '../lib/types';

export default function Experience({ items }: { items: ExperienceItem[] }) {
  return (
    <Section id="experience">
      <SectionHeading eyebrow="03 · Career" title="Work" accent="Experience" />
      <ol className="timeline timeline-max">
        {items.map((item, i) => (
          <li key={`${item.role}-${item.company}`} className="timeline-item">
            <span className="timeline-dot" aria-hidden="true" />
            <Reveal delay={i * 100}>
              <article className="glass glass-hover glass-pad">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-xl font-bold text-white">{item.role}</h3>
                  <span className="glass-chip chip-date">{item.period}</span>
                </div>
                <p className="company-line mt-1">
                  {item.company} · {item.location}
                </p>
                <ul className="bullet-list">
                  {item.bullets.map((bullet, j) => (
                    <li key={j} className="bullet-item">
                      <span className="bullet-mark" aria-hidden="true" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
