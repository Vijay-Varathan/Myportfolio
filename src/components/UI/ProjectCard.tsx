import { Github, ExternalLink } from 'lucide-react';
import type { Project } from '../../types';

interface ProjectCardProps {
  project: Project;
  index: number;
  inView: boolean;
}

export default function ProjectCard({ project, index, inView }: ProjectCardProps) {
  return (
    <article
      className={`card-glass p-6 flex flex-col gap-4 hover:border-accent/40 hover:-translate-y-1 hover:glow transition-all duration-300 ${
        inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      } ${project.featured ? 'ring-1 ring-accent/30' : ''}`}
      style={{
        transitionDelay: inView ? `${index * 120}ms` : '0ms',
        transitionProperty: 'opacity, transform, border-color, box-shadow',
      }}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          {project.featured && (
            <span className="inline-block text-[10px] font-body font-semibold tracking-widest uppercase text-accent bg-accent/10 px-2 py-0.5 rounded-full mb-2">
              Featured
            </span>
          )}
          <h3 className="font-display font-bold text-main text-lg leading-tight">
            {project.title}
          </h3>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-main/40 hover:text-main hover:bg-surface-secondary transition-all"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github size={16} />
          </a>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-main/40 hover:text-accent hover:bg-accent/10 transition-all"
              aria-label={`View ${project.title} live`}
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="font-body text-main/50 text-sm leading-relaxed flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="px-2.5 py-1 rounded-md bg-surface-secondary border border-surface-border text-main/50 text-xs font-body font-medium hover:border-accent/30 hover:text-accent transition-all duration-200"
          >
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}
