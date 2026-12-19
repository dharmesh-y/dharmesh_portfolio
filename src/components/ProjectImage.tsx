import { useState } from 'react';
import { FolderGit2 } from 'lucide-react';
import type { Project } from '../lib/types';

/** Missing, empty and '#' links are never rendered. */
export const isValidLink = (url: string | null | undefined): url is string =>
  typeof url === 'string' && url.trim().length > 0 && url.trim() !== '#';

/** Screenshot with gradient/title fallback when the image is missing or fails to load. */
export function ProjectImage({ project, label }: { project: Project; label?: string }) {
  const [failed, setFailed] = useState(false);
  if (!isValidLink(project.image) || failed) {
    return (
      <div
        className="project-img project-img-fallback"
        role="img"
        aria-label={label ?? `${project.title} — screenshot placeholder`}
      >
        <FolderGit2 size={34} aria-hidden="true" />
        <span>{project.title}</span>
      </div>
    );
  }
  return (
    <img
      className="project-img"
      src={project.image}
      alt={label ?? `${project.title} screenshot`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
