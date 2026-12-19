import { MapPin, Github, Linkedin, Mail, ArrowDown, FileDown, Send } from 'lucide-react';
import Reveal from './Reveal';
import type { Profile } from '../lib/types';

export default function Hero({ profile }: { profile: Profile }) {
  const titleParts = profile.title.split('|').map((p) => p.trim());

  return (
    <header id="home" className="hero">
      <div className="container hero-inner">
        <Reveal>
          <span className="glass-chip hero-loc">
            <MapPin size={15} aria-hidden="true" className="text-cyan-300" />
            {profile.location}
          </span>
        </Reveal>

        <Reveal delay={90}>
          <h1 className="hero-name">
            Hi, I'm <span className="gradient-text">{profile.name}</span>
          </h1>
        </Reveal>

        <Reveal delay={180}>
          <p className="hero-title">
            {titleParts.map((part, i) => (
              <span key={part}>
                <span className={i === 0 ? 'hero-role' : 'hero-tech'}>{part}</span>
                {i < titleParts.length - 1 && (
                  <span className="hero-sep" aria-hidden="true">
                    |
                  </span>
                )}
              </span>
            ))}
          </p>
        </Reveal>

        <Reveal delay={260}>
          <p className="hero-tagline glass-prose">{profile.tagline}</p>
        </Reveal>

        <Reveal delay={340}>
          <div className="hero-cta">
            <a href="#projects" className="glass btn btn-primary">
              View Projects <ArrowDown size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="glass btn">
              Contact Me <Send size={16} aria-hidden="true" />
            </a>
            <a href={profile.cv} download className="glass btn">
              Download CV <FileDown size={17} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={420}>
          <div className="socials">
            <a
              className="glass icon-btn"
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <Github size={19} aria-hidden="true" />
            </a>
            <a
              className="glass icon-btn"
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <Linkedin size={19} aria-hidden="true" />
            </a>
            <a className="glass icon-btn" href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`}>
              <Mail size={19} aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={500}>
          <ul className="stats" aria-label="Career highlights">
            {profile.stats.map((s) => (
              <li key={s.label} className="glass glass-hover stat">
                <span className="stat-value gradient-text">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </header>
  );
}
