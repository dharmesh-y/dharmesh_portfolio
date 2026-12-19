import { Section, SectionHeading } from './Section';
import Reveal from './Reveal';
import type { Profile } from '../lib/types';

export default function About({ profile }: { profile: Profile }) {
  return (
    <Section id="about">
      <SectionHeading eyebrow="01 · About" title="About" accent="Me" />
      <Reveal delay={120}>
        <div className="glass glass-tint glass-pad-lg about-card">
          {profile.about.map((paragraph, i) => (
            <p key={i} className="about-text">
              {paragraph}
            </p>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
