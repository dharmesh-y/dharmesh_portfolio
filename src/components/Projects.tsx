import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Github, ExternalLink, Star } from 'lucide-react';
import { Section, SectionHeading } from './Section';
import Reveal from './Reveal';
import { ProjectImage, isValidLink } from './ProjectImage';
import { orderProjects } from './ProjectDetail';
import { useTilt } from '../hooks/useTilt';
import type { Project } from '../lib/types';

// Fixed, case-insensitive filter groups.
const FILTERS: Array<{ label: string; test: (p: Project) => boolean }> = [
  { label: 'All', test: () => true },
  {
    label: 'Next.js/React',
    test: (p) => p.tech.some((t) => /^(next\.js|react(\.js)?)$/i.test(t.trim())),
  },
  { label: 'Angular', test: (p) => p.tech.some((t) => /angular/i.test(t.trim())) },
  { label: 'TypeScript', test: (p) => p.tech.some((t) => /typescript/i.test(t.trim())) },
  { label: 'Tailwind/SCSS', test: (p) => p.tech.some((t) => /tailwind|sass|scss/i.test(t.trim())) },
];

function ProjectCard({
  project,
  delay,
  onOpen,
}: {
  project: Project;
  delay: number;
  onOpen: () => void;
}) {
  const tiltRef = useTilt<HTMLDivElement>();
  const role = project.details?.role ?? null;
  const features = project.details?.features ?? [];
  const visibleFeatures = features.slice(0, 3);
  const extraFeatures = features.length - visibleFeatures.length;
  const visibleTech = project.tech.slice(0, 5);
  const extraTech = project.tech.length - visibleTech.length;

  return (
    <Reveal delay={delay} className={`h-full ${project.featured ? 'project-cell-featured' : ''}`}>
      <div ref={tiltRef} className="tilt h-full">
        <article
          className="glass glass-hover project-card h-full"
          aria-labelledby={`project-${project.slug}`}
        >
          <div className="project-media">
            <ProjectImage project={project} />
            {project.featured ? (
              <span className="glass-chip project-featured">
                <Star size={12} aria-hidden="true" /> Featured
              </span>
            ) : null}
          </div>

          <div className="project-body">
            {project.context ? <p className="project-context">{project.context}</p> : null}
            <h3 id={`project-${project.slug}`} className="text-xl font-bold text-white">
              {project.title}
            </h3>
            <p className="project-desc">{project.description}</p>

            {role ? (
              <p className="project-role role-clamp" title={role}>
                <span className="project-role-label">Role: </span>
                {role}
              </p>
            ) : null}

            {visibleFeatures.length ? (
              <ul className="project-features" aria-label="What I worked on">
                {visibleFeatures.map((f, i) => (
                  <li key={i} className="bullet-item">
                    <span className="bullet-mark" aria-hidden="true" />
                    {f}
                  </li>
                ))}
                {extraFeatures > 0 ? (
                  <li>
                    <button
                      type="button"
                      className="features-more"
                      onClick={onOpen}
                      aria-label={`View ${extraFeatures} more ${extraFeatures === 1 ? 'thing' : 'things'} I worked on in ${project.title}`}
                    >
                      +{extraFeatures} more
                    </button>
                  </li>
                ) : null}
              </ul>
            ) : null}

            <ul className="flex flex-wrap gap-2 mt-auto" aria-label={`${project.title} tech stack`}>
              {visibleTech.map((t) => (
                <li key={t} className="glass-tag">
                  {t}
                </li>
              ))}
              {extraTech > 0 ? (
                <li className="glass-tag tag-more" title={project.tech.slice(5).join(', ')}>
                  +{extraTech}
                </li>
              ) : null}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <button type="button" className="glass btn btn-sm" onClick={onOpen}>
                View Details
              </button>
              {isValidLink(project.live) ? (
                <a
                  className="glass btn btn-sm"
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo (opens in a new tab)`}
                >
                  <ExternalLink size={15} aria-hidden="true" /> Live Demo
                </a>
              ) : null}
              {isValidLink(project.github) ? (
                <a
                  className="glass btn btn-sm"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} on GitHub (opens in a new tab)`}
                >
                  <Github size={15} aria-hidden="true" /> GitHub
                </a>
              ) : null}
            </div>
          </div>
        </article>
      </div>
    </Reveal>
  );
}

export default function Projects({ items }: { items: Project[] }) {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('All');

  const sorted = useMemo(() => orderProjects(items), [items]);

  // Stats computed from the data itself.
  const stats = useMemo(() => {
    const live = items.filter((p) => isValidLink(p.live)).length;
    const techs = new Set(items.flatMap((p) => p.tech.map((t) => t.trim().toLowerCase()))).size;
    return { total: items.length, live, techs };
  }, [items]);

  const active = FILTERS.find((f) => f.label === filter) ?? FILTERS[0];
  const visible = sorted.filter(active.test);
  const open = (slug: string) => navigate(`/projects/${slug}`);

  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="04 · Work"
        title="Projects"
        lead="Real products I've built and shipped. Each card shows exactly what I worked on."
      />

      <Reveal>
        <ul className="project-stats" aria-label="Project statistics">
          <li className="glass glass-hover stat">
            <span className="stat-value gradient-text">{stats.total}</span>
            <span className="stat-label">Total projects</span>
          </li>
          <li className="glass glass-hover stat">
            <span className="stat-value gradient-text">{stats.live}</span>
            <span className="stat-label">Projects with live links</span>
          </li>
          <li className="glass glass-hover stat">
            <span className="stat-value gradient-text">{stats.techs}</span>
            <span className="stat-label">Unique technologies</span>
          </li>
        </ul>
      </Reveal>

      <Reveal delay={100}>
        <div className="project-filters" role="group" aria-label="Filter projects by technology group">
          {FILTERS.map((f) => (
            <button
              key={f.label}
              type="button"
              className={`glass-chip filter-chip ${filter === f.label ? 'filter-chip-active' : ''}`}
              aria-pressed={filter === f.label}
              onClick={() => setFilter(f.label)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <p className="filter-count" aria-live="polite">
          Showing {visible.length} of {sorted.length} projects
        </p>
      </Reveal>

      {/* key={filter} replays the staggered reveal when the filter changes */}
      <div key={filter} className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((p, i) => (
          <ProjectCard
            key={p.slug}
            project={p}
            delay={Math.min(i, 5) * 90}
            onOpen={() => open(p.slug)}
          />
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="filter-count mt-6">No projects match this filter yet.</p>
      ) : null}
    </Section>
  );
}
