import { Github } from 'lucide-react';
import { PROJECTS } from '../../data';
import { useInView } from '../../hooks/useInView';
import ProjectCard from '../UI/ProjectCard';

export default function Projects() {
  const [ref, inView] = useInView<HTMLDivElement>();

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
          <div>
            <p className="section-label mb-4">Projects</p>
            <h2 className="section-heading">
              Things I've <span className="text-gradient">Built</span>
            </h2>
          </div>
          <a
            href="https://github.com/Vijay-Varathan"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline shrink-0"
          >
            <Github size={16} />
            View All on GitHub
          </a>
        </div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              inView={inView}
            />
          ))}
        </div>

        <p className="text-center mt-12 text-sm font-body text-main/30">
          More projects coming soon — actively building in public 🚀
        </p>
      </div>
    </section>
  );
}
