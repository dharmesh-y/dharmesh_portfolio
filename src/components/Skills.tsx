import { Server, Database, MonitorSmartphone, Palette, Gauge, Wrench } from 'lucide-react';
import { Section, SectionHeading } from './Section';
import Reveal from './Reveal';
import type { SkillGroup } from '../lib/types';

const ICONS = [Server, Database, MonitorSmartphone, Palette, Gauge, Wrench];

export default function Skills({ groups }: { groups: SkillGroup[] }) {
  return (
    <Section id="skills">
      <SectionHeading eyebrow="02 · Skills" title="Skills &" accent="Technologies" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((group, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <Reveal key={group.name} delay={i * 90} className="h-full">
              <article className="glass glass-hover glass-pad h-full">
                <div className="flex items-center gap-3 mb-4">
                  <span className="icon-box" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3 className="text-lg font-bold text-white">{group.name}</h3>
                </div>
                <ul className="flex flex-wrap gap-2" aria-label={`${group.name} skills`}>
                  {group.skills.map((skill) => (
                    <li key={skill} className="glass-tag">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
