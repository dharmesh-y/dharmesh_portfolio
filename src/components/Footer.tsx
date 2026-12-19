import { Github, Linkedin, Mail } from 'lucide-react';
import type { Profile } from '../lib/types';

export default function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © 2026 <span className="text-white font-semibold">{profile.name}</span>. All rights reserved.
        </p>
        <div className="socials mt-0">
          <a
            className="glass icon-btn icon-btn-sm"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile (opens in a new tab)"
          >
            <Github size={17} aria-hidden="true" />
          </a>
          <a
            className="glass icon-btn icon-btn-sm"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile (opens in a new tab)"
          >
            <Linkedin size={17} aria-hidden="true" />
          </a>
          <a
            className="glass icon-btn icon-btn-sm"
            href={`mailto:${profile.email}`}
            aria-label={`Email ${profile.name}`}
          >
            <Mail size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
