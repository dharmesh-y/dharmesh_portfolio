import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, Github, Star } from 'lucide-react';
import { ProjectImage, isValidLink } from './ProjectImage';
import type { Portfolio, Project } from '../lib/types';

const HOME_TITLE =
  'Dharmesh Yadav | Full Stack Developer — Node.js, Express.js, React.js, Next.js, TypeScript';
const HOME_DESC =
  'Portfolio of Dharmesh Yadav, a Full Stack Developer in Mumbai, Maharashtra with 4+ years of experience building production web applications, from database and API design to responsive UI.';

/** Shared display order: featured first, then the data's own order. */
export function orderProjects(projects: Project[]): Project[] {
  return [...projects].sort(
    (a, b) => Number(b.featured) - Number(a.featured) || a.order - b.order
  );
}

function DetailBlock({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="detail-block">
      <h2 className="detail-block-title">{label}</h2>
      {children}
    </div>
  );
}

export default function ProjectDetail({ portfolio }: { portfolio: Portfolio }) {
  const { slug } = useParams<{ slug: string }>();
  const ordered = useMemo(() => orderProjects(portfolio.projects), [portfolio.projects]);
  const index = ordered.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? ordered[index] : null;
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Per-project SEO metadata (SPA-friendly).
  useEffect(() => {
    if (!project) return;
    document.title = `${project.title} — Projects | Dharmesh Yadav`;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    meta?.setAttribute('content', project.description);
    titleRef.current?.focus();
    return () => {
      document.title = HOME_TITLE;
      meta?.setAttribute('content', HOME_DESC);
    };
  }, [project]);

  if (!project) {
    return (
      <section className="section">
        <div className="container detail-container">
          <p className="mb-6">This project could not be found.</p>
          <Link to="/" className="back-link">
            <ArrowLeft size={16} aria-hidden="true" /> Back to projects
          </Link>
        </div>
      </section>
    );
  }

  const prev = index > 0 ? ordered[index - 1] : null;
  const next = index < ordered.length - 1 ? ordered[index + 1] : null;
  const details = project.details ?? {};
  const features = details.features ?? [];

  return (
    <section className="section" aria-labelledby="detail-title">
      <div className="container detail-container">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" /> Back to projects
        </Link>

        <header className="detail-header">
          <div className="flex flex-wrap items-center gap-2">
            {project.featured ? (
              <span className="glass-chip project-featured project-featured-static">
                <Star size={12} aria-hidden="true" /> Featured
              </span>
            ) : null}
            {project.context ? <span className="glass-chip chip-date">{project.context}</span> : null}
          </div>
          <h1 id="detail-title" ref={titleRef} tabIndex={-1} className="detail-title">
            {project.title}
          </h1>
          <div className="flex flex-wrap gap-3">
            {isValidLink(project.live) ? (
              <a
                className="glass btn btn-primary btn-sm"
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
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
              >
                <Github size={15} aria-hidden="true" /> GitHub
              </a>
            ) : null}
          </div>
        </header>

        <div className="detail-media">
          <ProjectImage project={project} />
        </div>

        {details.role ? (
          <div className="glass glass-tint glass-pad-lg role-card">
            <h2 className="detail-block-title">My Role</h2>
            <p>{details.role}</p>
          </div>
        ) : null}

        {details.overview ? (
          <DetailBlock label="Overview">
            <p>{details.overview}</p>
          </DetailBlock>
        ) : null}

        {features.length ? (
          <DetailBlock label="What I Did">
            <ol className="check-list">
              {features.map((f, i) => (
                <li key={i}>
                  <span className="check-mark" aria-hidden="true">
                    {i + 1}
                  </span>
                  {f}
                </li>
              ))}
            </ol>
          </DetailBlock>
        ) : null}

        {details.infrastructure ? (
          <DetailBlock label="Infrastructure">
            <p>{details.infrastructure}</p>
          </DetailBlock>
        ) : null}

        {details.challenges ? (
          <DetailBlock label="Challenge">
            <p>{details.challenges}</p>
          </DetailBlock>
        ) : null}

        {details.outcome ? (
          <DetailBlock label="Outcome">
            <p>{details.outcome}</p>
          </DetailBlock>
        ) : null}

        {project.tech.length ? (
          <DetailBlock label="Tech stack">
            <ul className="flex flex-wrap gap-2" aria-label={`${project.title} tech stack`}>
              {project.tech.map((t) => (
                <li key={t} className="glass-tag">
                  {t}
                </li>
              ))}
            </ul>
          </DetailBlock>
        ) : null}

        <nav className="detail-pager" aria-label="Project navigation">
          {prev ? (
            <Link to={`/projects/${prev.slug}`} className="glass glass-hover pager-link">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>
                <span className="pager-label">Previous</span>
                <span className="pager-title">{prev.title}</span>
              </span>
            </Link>
          ) : (
            <span className="pager-spacer" aria-hidden="true" />
          )}
          {next ? (
            <Link to={`/projects/${next.slug}`} className="glass glass-hover pager-link pager-link-next">
              <span>
                <span className="pager-label">Next</span>
                <span className="pager-title">{next.title}</span>
              </span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : (
            <span className="pager-spacer" aria-hidden="true" />
          )}
        </nav>
      </div>
    </section>
  );
}
