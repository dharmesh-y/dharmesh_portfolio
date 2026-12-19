import { GraduationCap } from 'lucide-react';
import { Section, SectionHeading } from './Section';
import Reveal from './Reveal';
import type { EducationItem } from '../lib/types';

export default function Education({ items }: { items: EducationItem[] }) {
  return (
    <Section id="education">
      <SectionHeading eyebrow="05 · Learning" title="Education" />
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={`${item.degree}-${item.institution}`} delay={i * 100} className="h-full">
            <article className="glass glass-hover glass-pad h-full">
              <span className="icon-box mb-4" aria-hidden="true">
                <GraduationCap size={20} />
              </span>
              <h3 className="text-lg font-bold text-white leading-snug">{item.degree}</h3>
              <p className="dim mt-1">{item.institution}</p>
              <span className="glass-chip chip-date mt-4">{item.period}</span>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
